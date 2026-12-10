"use client";
import { type FormEvent, useState } from "react";
import { contactOptions } from "../lib/content";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [projectFocus, setProjectFocus] = useState("");
  const [projectOpen, setProjectOpen] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const project = String(data.get("project") || "General enquiry");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`${project} · portfolio enquiry`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    setStatus("Opening your email client...");
    window.location.href = `mailto:yusnaj21@gmail.com?subject=${subject}&body=${body}`;
  }
  return (
    <section className="contact ink" id="contact">
      <div className="wrap contact-inner">
        <div className="contact-copy">
          <h2>Let&apos;s build something useful.</h2>
          <p>
            Available for thoughtful product work, AI engineering, and
            full-stack systems.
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
            <button className="button button-gold" type="submit">
              Send enquiry ↗
            </button>
            <span role="status">{status}</span>
          </div>
        </form>
      </div>
    </section>
  );
}
