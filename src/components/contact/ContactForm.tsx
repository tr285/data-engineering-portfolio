"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setStatus("error");
        setFeedback(data.error ?? "Failed to send message.");
      } else {
        setStatus("sent");
        setFeedback(data.message);
        trackEvent("contact_submit", { source: "contact_form" });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setStatus("error");
      setFeedback("Network error. You can email directly below.");
    }
  };

  return (
    <form onSubmit={submit} className="card space-y-4 p-6 sm:p-8" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-muted">
            Your name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Recruiter or hiring manager"
            className="input"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-muted">
            Email address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="input"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-muted">
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Data Engineering internship / opportunity"
          className="input"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-muted">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share role details, project questions, or interview availability…"
          className="input resize-y"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-xs text-danger">
          {feedback}
        </p>
      )}
      {status === "sent" && (
        <p role="status" className="flex items-center gap-1.5 text-xs text-success">
          <CheckCircle2 size={14} /> {feedback}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button type="submit" disabled={status === "submitting"} className="btn-accent">
          <Send size={15} /> {status === "submitting" ? "Sending…" : "Send message"}
        </button>
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-fg"
        >
          <Mail size={13} /> Or email {siteConfig.contact.email}
        </a>
      </div>
    </form>
  );
}
