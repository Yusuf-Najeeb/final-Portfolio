from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator
from openai import APIConnectionError, APIStatusError, AuthenticationError, OpenAI
import os
from dotenv import load_dotenv
from typing import Optional, List, Dict
import json
import uuid
from datetime import datetime
import re
import secrets
import urllib.error
import urllib.request
import boto3
import logging
from botocore.exceptions import ClientError
from context import prompt
from storage import (
    init_storage,
    load_conversation as load_sqlite_conversation,
    save_conversation as save_sqlite_conversation,
    save_handoff,
)

logger = logging.getLogger(__name__)

# Load environment variables
load_dotenv(override=False)

base_url = os.getenv("OPENROUTER_BASE_URL", "https://openrouter.ai/api/v1").strip().rstrip("/")
api_key = os.getenv("OPENROUTER_API_KEY")

if base_url and api_key:
    print("Keys are set")
else:
    print("keys not set!")


def configured_model() -> str:
    model = os.getenv("AI_MODEL", "openai/gpt-4o-mini").strip()
    # OpenRouter uses provider-qualified model IDs. Keep bare model names
    # names working for existing environment files.
    if "openrouter.ai" in base_url and "/" not in model:
        return f"openai/{model}"
    return model


def configured_provider_key() -> str:
    return os.getenv("OPENROUTER_API_KEY", "").strip()


def provider_key_format() -> str:
    key = configured_provider_key()
    if not key:
        return "missing"
    if key.startswith("sk-or-"):
        return "openrouter"
    return "unexpected"

app = FastAPI()

# Configure CORS
origins = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


# Memory storage configuration
USE_S3 = os.getenv("USE_S3", "false").lower() == "true"
S3_BUCKET = os.getenv("S3_BUCKET", "")
MEMORY_DIR = os.getenv("MEMORY_DIR", "../memory")

# Initialize S3 client if needed
if USE_S3:
    s3_client = boto3.client("s3")


# Request/Response models
class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=4000)
    session_id: Optional[str] = Field(default=None, max_length=80)

    @field_validator("message")
    @classmethod
    def clean_message(cls, value: str) -> str:
        return value.strip()


class ChatResponse(BaseModel):
    response: str
    session_id: str


class HandoffRequest(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: str = Field(min_length=5, max_length=254)
    company: Optional[str] = Field(default=None, max_length=160)
    question: str = Field(min_length=1, max_length=4000)
    message: Optional[str] = Field(default=None, max_length=4000)
    session_id: Optional[str] = Field(default=None, max_length=80)
    website: str = Field(default="", max_length=200)

    @field_validator("name", "email", "question")
    @classmethod
    def trim_required_text(cls, value: str) -> str:
        return value.strip()

    @field_validator("company", "message", "session_id", "website")
    @classmethod
    def trim_optional_text(cls, value: Optional[str]) -> Optional[str]:
        return value.strip() if value else value

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", value):
            raise ValueError("Enter a valid email address")
        return value.lower()


# Memory management functions
def get_memory_path(session_id: str) -> str:
    return f"{session_id}.json"


def load_conversation(session_id: str) -> List[Dict]:
    """Load conversation history from storage"""
    if USE_S3:
        try:
            response = s3_client.get_object(Bucket=S3_BUCKET, Key=get_memory_path(session_id))
            return json.loads(response["Body"].read().decode("utf-8"))
        except ClientError as e:
            if e.response["Error"]["Code"] == "NoSuchKey":
                return []
            raise
    else:
        # Local file storage
        file_path = os.path.join(MEMORY_DIR, get_memory_path(session_id))
        if os.path.exists(file_path):
            with open(file_path, "r") as f:
                return json.load(f)
        return []


def save_conversation(session_id: str, messages: List[Dict]):
    """Save conversation history to storage"""
    if USE_S3:
        s3_client.put_object(
            Bucket=S3_BUCKET,
            Key=get_memory_path(session_id),
            Body=json.dumps(messages, indent=2),
            ContentType="application/json",
        )
    else:
        # Local file storage
        os.makedirs(MEMORY_DIR, exist_ok=True)
        file_path = os.path.join(MEMORY_DIR, get_memory_path(session_id))
        with open(file_path, "w") as f:
            json.dump(messages, f, indent=2)


# Render-friendly SQLite storage is the active persistence layer.
init_storage()


def load_conversation(session_id: str) -> List[Dict]:
    return load_sqlite_conversation(session_id)


def save_conversation(session_id: str, messages: List[Dict]):
    save_sqlite_conversation(session_id, messages)


def notify_handoff(handoff: HandoffRequest, handoff_id: str) -> bool:
    api_key = os.getenv("BREVO_API_KEY")
    from_email = os.getenv("HANDOFF_FROM_EMAIL")
    to_email = os.getenv("HANDOFF_TO_EMAIL")
    if not all((api_key, from_email, to_email)):
        return False

    payload = {
        "sender": {
            "name": os.getenv("HANDOFF_FROM_NAME", "Najeeb Yusuf Portfolio"),
            "email": from_email,
        },
        "to": [{"email": to_email, "name": os.getenv("HANDOFF_TO_NAME", "Najeeb Yusuf")}],
        "replyTo": {"email": handoff.email, "name": handoff.name},
        "subject": f"Digital twin handoff from {handoff.name}",
        "textContent": (
            f"Name: {handoff.name}\nEmail: {handoff.email}\n"
            f"Company: {handoff.company or 'Not provided'}\n"
            f"Question: {handoff.question}\n"
            f"Message: {handoff.message or 'Not provided'}\n"
            f"Session: {handoff.session_id or 'Not provided'}\n"
            f"Handoff ID: {handoff_id}"
        ),
    }
    request_headers = {
        "accept": "application/json",
        "api-key": api_key,
        "content-type": "application/json",
    }
    if os.getenv("BREVO_SANDBOX", "false").lower() == "true":
        request_headers["X-Sib-Sandbox"] = "drop"

    request = urllib.request.Request(
        "https://api.brevo.com/v3/smtp/email",
        data=json.dumps(payload).encode("utf-8"),
        headers=request_headers,
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=10) as response:
            return 200 <= response.status < 300
    except (urllib.error.URLError, urllib.error.HTTPError):
        return False


@app.get("/")
async def root():
    return {
        "message": "AI Digital Twin API",
        "memory_enabled": True,
        "storage": "sqlite",
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "storage": "sqlite",
        "ai_key": provider_key_format(),
        "ai_model": configured_model(),
    }


@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        provider_key = configured_provider_key()
        if not provider_key:
            raise RuntimeError("AI provider is not configured")

        # Generate session ID if not provided
        session_id = request.session_id or str(uuid.uuid4())

        # Load conversation history
        conversation = load_conversation(session_id)

        # Build messages for OpenRouter
        messages = [{"role": "system", "content": prompt()}]

        # Add conversation history (keep last 10 messages for context window)
        for msg in conversation[-10:]:
            messages.append({"role": msg["role"], "content": msg["content"]})

        # Add current user message
        messages.append({"role": "user", "content": request.message})

        # Call OpenRouter through its OpenAI-compatible SDK
        client = OpenAI(base_url=base_url, api_key=provider_key)
        response = client.chat.completions.create(
            model=configured_model(),
            messages=messages
        )

        assistant_response = response.choices[0].message.content or ""

        # Update conversation history
        conversation.append(
            {"role": "user", "content": request.message, "timestamp": datetime.now().isoformat()}
        )
        conversation.append(
            {
                "role": "assistant",
                "content": assistant_response,
                "timestamp": datetime.now().isoformat(),
            }
        )

        # Save conversation
        save_conversation(session_id, conversation)

        return ChatResponse(response=assistant_response, session_id=session_id)

    except AuthenticationError:
        logger.exception("Chat provider authentication failed")
        raise HTTPException(
            status_code=503,
            detail="The AI provider rejected its credentials",
        )
    except APIConnectionError:
        logger.exception("Chat provider connection failed")
        raise HTTPException(
            status_code=503,
            detail="The AI provider could not be reached",
        )
    except APIStatusError as error:
        logger.exception("Chat provider returned status %s", error.status_code)
        raise HTTPException(
            status_code=503,
            detail="The AI provider rejected the request",
        )
    except Exception:
        logger.exception("Chat request failed")
        raise HTTPException(
            status_code=500,
            detail="The assistant is temporarily unavailable",
        )


@app.post("/handoff")
async def handoff(request: HandoffRequest):
    if request.website:
        return {"status": "received"}

    handoff_id = str(uuid.uuid4())
    notified = notify_handoff(request, handoff_id)
    save_handoff(
        handoff_id,
        session_id=request.session_id,
        name=request.name,
        email=request.email,
        company=request.company,
        question=request.question,
        message=request.message,
        notified=notified,
    )
    return {"status": "received", "handoff_id": handoff_id, "notified": notified}


@app.get("/conversation/{session_id}")
async def get_conversation(session_id: str, x_admin_key: Optional[str] = Header(default=None)):
    """Retrieve conversation history"""
    admin_key = os.getenv("CONVERSATION_ADMIN_KEY")
    if not admin_key or not x_admin_key or not secrets.compare_digest(x_admin_key, admin_key):
        raise HTTPException(status_code=404, detail="Not found")
    try:
        conversation = load_conversation(session_id)
        return {"session_id": session_id, "messages": conversation}
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Conversation history is unavailable",
        )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
