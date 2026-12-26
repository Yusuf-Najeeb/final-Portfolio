"use client";
import { type FormEvent, useState } from "react";
import { contactOptions } from "../lib/content";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://portfolio-jb3p.onrender.com";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [projectFocus, setProjectFocus] = useState("");
  const [projectOpen, setProjectOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sentNotice, setSentNotice] = useState("");
  const [sendError, setSendError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;
    const form = event.currentTarget;
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const project = String(data.get("project") || "General enquiry");
    const message = String(data.get("message") || "");

    setStatus("Sending...");
    setSendError("");
    setIsSending(true);
    try {
      const response = await fetch(`${API_URL}/handoff`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          question: project,
          message,
        }),
      });
      const result: { detail?: string; notified?: boolean } = await response
        .json()
        .catch(() => ({}));
      if (!response.ok)
        throw new Error(result.detail || "Message could not be sent");

      form.reset();
      setProjectFocus("");
      setStatus("");
      setSentNotice(
        result.notified === false
          ? "Your message was received and saved. Email notification is currently pending."
          : "Your message has been sent to Najeeb. He’ll review the details and get back to you soon.",
      );
      setSent(true);
    } catch (error) {
      const detail =
        error instanceof Error ? error.message : "Message could not be sent";
      setSendError(`${detail}. Please try again or email Najeeb directly.`);
      setStatus("");
    } finally {
      setIsSending(false);
    }
  }
  return (
    <section className="contact ink" id="contact">
      <div className="wrap contact-inner">
        <div className="contact-copy">
          <h2>Let&apos;s build something useful.</h2>
          <p>
            Open to part-time and contract work in AI engineering and full-stack
            development. I reply within 48 hours.&nbsp;
            <a
              rel="noreferrer"
              href="https://drive.google.com/file/d/1AlxztSIWXWBXVe7SSwRYPXUVFVBVjDcs/view?usp=drivesdk"
            >
              CV (PDF) ↗
            </a>
          </p>
          <div className="contact-details">
            <a href="mailto:yusnaj21@gmail.com">yusnaj21@gmail.com ↗</a>
            <a
              href="https://www.linkedin.com/in/najeeb-yusuf-muhammad/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/Najeeb-Yusuf"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Name
              <input name="name" type="text" placeholder="Your name" required />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </label>
          </div>
          <label className="custom-select-label">
            What can I help with?
            <input type="hidden" name="project" value={projectFocus} />
            <div className="custom-select">
              <button
                className={`select-trigger ${projectFocus ? "has-value" : ""}`}
                type="button"
                aria-haspopup="listbox"
                aria-expanded={projectOpen}
                onClick={() => setProjectOpen((open) => !open)}
              >
                {projectFocus || "Select a focus"}
                <span aria-hidden="true">⌄</span>
              </button>
              {projectOpen && (
                <div
                  className="select-menu"
                  role="listbox"
                  aria-label="Project focus"
                >
                  {contactOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      role="option"
                      aria-selected={projectFocus === option}
                      className={projectFocus === option ? "selected" : ""}
                      onClick={() => {
                        setProjectFocus(option);
                        setProjectOpen(false);
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={4}
              placeholder="Tell me a little about the project..."
              required
            />
          </label>
          <div className="form-submit-row">
            <button
              className="button button-gold"
              type="submit"
              disabled={isSending}
            >
              {isSending ? "Sending..." : "Send enquiry ↗"}
            </button>
            <span role="status">{status}</span>
          </div>
          {sendError && (
            <p className="form-error" role="alert">
              {sendError}
            </p>
          )}
        </form>
      </div>
      {sent && (
        <div className="sent-modal" role="presentation">
          <section
            className="sent-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sent-title"
          >
            <span className="sent-mark" aria-hidden="true">
              ✓
            </span>
            <p className="eyebrow">Message received</p>
            <h3 id="sent-title">Thanks for reaching out.</h3>
            <p>
              {sentNotice ||
                "Your message has been received. Najeeb will review the details and follow up soon."}
            </p>
            <button
              className="button button-gold"
              type="button"
              onClick={() => setSent(false)}
            >
              Done
            </button>
          </section>
        </div>
      )}
    </section>
  );
}
