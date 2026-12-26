import json
import os
import sqlite3
from datetime import datetime, timezone
from typing import Any


def _database_path() -> str:
    return os.getenv("DATABASE_PATH", "data/digital_twin.db")


def _connect() -> sqlite3.Connection:
    connection = sqlite3.connect(_database_path())
    connection.row_factory = sqlite3.Row
    return connection


def init_storage() -> None:
    parent = os.path.dirname(_database_path())
    if parent:
        os.makedirs(parent, exist_ok=True)
    with _connect() as connection:
        connection.executescript(
            """
            CREATE TABLE IF NOT EXISTS conversations (
                session_id TEXT PRIMARY KEY,
                messages_json TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS handoffs (
                id TEXT PRIMARY KEY,
                session_id TEXT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                company TEXT,
                question TEXT NOT NULL,
                message TEXT,
                created_at TEXT NOT NULL,
                notified INTEGER NOT NULL DEFAULT 0
            );
            """,
        )


def load_conversation(session_id: str) -> list[dict[str, Any]]:
    with _connect() as connection:
        row = connection.execute(
            "SELECT messages_json FROM conversations WHERE session_id = ?",
            (session_id,),
        ).fetchone()
    return json.loads(row["messages_json"]) if row else []


def save_conversation(session_id: str, messages: list[dict[str, Any]]) -> None:
    now = datetime.now(timezone.utc).isoformat()
    with _connect() as connection:
        connection.execute(
            """
            INSERT INTO conversations (session_id, messages_json, updated_at)
            VALUES (?, ?, ?)
            ON CONFLICT(session_id) DO UPDATE SET
                messages_json = excluded.messages_json,
                updated_at = excluded.updated_at
            """,
            (session_id, json.dumps(messages), now),
        )


def save_handoff(
    handoff_id: str,
    *,
    session_id: str | None,
    name: str,
    email: str,
    company: str | None,
    question: str,
    message: str | None,
    notified: bool,
) -> None:
    now = datetime.now(timezone.utc).isoformat()
    with _connect() as connection:
        connection.execute(
            """
            INSERT INTO handoffs (
                id, session_id, name, email, company, question, message,
                created_at, notified
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                handoff_id,
                session_id,
                name,
                email,
                company,
                question,
                message,
                now,
                int(notified),
            ),
        )
