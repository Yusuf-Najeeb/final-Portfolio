"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Bot, Send, X } from "lucide-react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type HandoffStep = "project" | "name" | "email";

type DigitalTwinModalProps = {
  open: boolean;
  onClose: () => void;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://portfolio-jb3p.onrender.com";

export default function DigitalTwinModal({ open, onClose }: DigitalTwinModalProps) {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>();
  const [handoffOpen, setHandoffOpen] = useState(false);
  const [handoffStep, setHandoffStep] = useState<HandoffStep>("project");
  const [handoffDraft, setHandoffDraft] = useState({ project: "", name: "", email: "" });
  const [handoffSending, setHandoffSending] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi, I’m Najeeb’s digital twin. Ask me about his experience, technical strengths, or the kind of systems he builds.",
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    inputRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("modal-open");

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [open, onClose]);

  useEffect(() => {
    messagesRef.current?.scrollTo({
      top: messagesRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  function addMessage(role: Message["role"], content: string) {
    setMessages((current) => [...current, { id: crypto.randomUUID(), role, content }]);
  }

  function beginHandoff() {
    if (handoffOpen) return;
    setHandoffOpen(true);
    setHandoffStep("project");
    setHandoffDraft({ project: "", name: "", email: "" });
    addMessage("assistant", "What are you hoping to build?");
  }

  async function sendHandoff(draft: { project: string; name: string; email: string }) {
    setHandoffSending(true);
    try {
      const response = await fetch(`${API_URL}/handoff`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: draft.name,
          email: draft.email,
          question: "Project enquiry",
          message: draft.project,
          session_id: sessionId,
        }),
      });
      const result: { detail?: string; notified?: boolean } = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.detail || "Handoff could not be sent");
      setHandoffOpen(false);
      addMessage(
        "assistant",
        result.notified === false
          ? "I have saved the project details and your contact information. Najeeb will follow up when the notification is available."
          : "Thanks, I have the project details and your contact information. Najeeb will follow up with you.",
      );
    } catch (error) {
      addMessage(
        "assistant",
        `${error instanceof Error ? error.message : "The handoff could not be sent"}. Please try again or use the contact section below.`,
      );
    } finally {
      setHandoffSending(false);
    }
  }

  async function processHandoffAnswer(answer: string) {
    if (handoffStep === "project") {
      setHandoffDraft((current) => ({ ...current, project: answer }));
      setHandoffStep("name");
      addMessage("assistant", "What name should I use for the follow-up?");
      return;
    }

    if (handoffStep === "name") {
      setHandoffDraft((current) => ({ ...current, name: answer }));
      setHandoffStep("email");
      addMessage("assistant", "What is the best email address for Najeeb to reach you?");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(answer)) {
      addMessage("assistant", "Please enter a valid email address so Najeeb can reach you.");
      return;
    }

    const completedDraft = { ...handoffDraft, email: answer };
    setHandoffDraft(completedDraft);
    await sendHandoff(completedDraft);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = input.trim();
    if (!message || isLoading || handoffSending) return;

    setInput("");
    addMessage("user", message);

    if (handoffOpen) {
      await processHandoffAnswer(message);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, session_id: sessionId }),
      });

      if (!response.ok) {
        const errorData: { detail?: string } = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || "Assistant request failed");
      }
      const data: { response: string; session_id: string } = await response.json();
      setSessionId(data.session_id);
      addMessage("assistant", data.response);
      if (/contact form|pricing|timeline|contract terms|commitments/i.test(data.response)) {
        beginHandoff();
      }
    } catch (error) {
      addMessage(
        "assistant",
        `${error instanceof Error ? error.message : "Assistant request failed"}. You can still contact Najeeb directly through the contact form.`,
      );
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }

  if (!open) return null;

  return (
    <div className="twin-modal" role="presentation" onMouseDown={onClose}>
      <section
        className="twin-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="twin-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="twin-dialog-header">
          <div className="twin-dialog-title">
            <span className="twin-avatar" aria-hidden="true"><Bot size={18} strokeWidth={1.8} /></span>
            <div>
              <h2 id="twin-title">Ask the digital twin</h2>
              <p>Grounded in Najeeb&apos;s work and experience</p>
            </div>
          </div>
          <button className="twin-close" type="button" onClick={onClose} aria-label="Close digital twin"><X size={19} /></button>
        </header>

        <div className="twin-messages" ref={messagesRef} aria-live="polite">
          {messages.map((message) => (
            <div className={`twin-message ${message.role}`} key={message.id}>
              <span className="twin-message-label">{message.role === "assistant" ? "TWIN" : "YOU"}</span>
              <p>{message.content}</p>
            </div>
          ))}
          {isLoading && (
            <div className="twin-message assistant" aria-label="Assistant is typing">
              <span className="twin-message-label">TWIN</span>
              <p className="twin-typing"><i /><i /><i /></p>
            </div>
          )}
        </div>

        <form className="twin-composer" onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={handoffOpen ? (handoffStep === "project" ? "Describe the project briefly..." : handoffStep === "name" ? "Your name" : "you@example.com") : "Ask about skills, projects, or experience..."}
            aria-label={handoffOpen ? "Handoff response" : "Message the digital twin"}
            type={handoffOpen && handoffStep === "email" ? "email" : "text"}
            disabled={isLoading || handoffSending}
          />
          <button type="submit" aria-label={handoffOpen ? "Continue handoff" : "Send message"} disabled={!input.trim() || isLoading || handoffSending}>
            <Send size={17} />
          </button>
        </form>

        {!handoffOpen && (
          <p className="twin-disclaimer">
            The twin can be uncertain. <button type="button" onClick={beginHandoff}>Start a project handoff</button>
          </p>
        )}
      </section>
    </div>
  );
}
