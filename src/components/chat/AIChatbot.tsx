"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ChatMessage {
  role: "assistant" | "user";
  text: string;
}

const SUGGESTIONS = [
  "Explain Tukaram's E-commerce project.",
  "What is his experience with Databricks?",
  "What is the Bronze-Silver-Gold architecture?",
  "Which programming languages does he know?",
  "How can I contact him?",
];

export function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hi! I'm Tukaram AI — Portfolio Assistant. Ask me about Tukaram's projects, Databricks & PySpark architecture, internships, skills, or contact details.",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", text: data.error ?? "Sorry, something went wrong. Please try again." },
        ]);
      } else {
        setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Network error — please check your connection and try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="no-print fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            aria-label="Tukaram AI Portfolio Assistant"
            className="mb-3 flex h-[480px] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-line-strong bg-bg-2 shadow-2xl shadow-black/40 sm:w-[390px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-line bg-bg-3/70 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-violet text-white">
                  <Bot size={16} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-fg">Tukaram AI</p>
                  <p className="font-mono text-[10px] text-muted">Portfolio Assistant · Verified Data</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="rounded-lg p-1.5 text-muted transition hover:bg-bg-2 hover:text-fg"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line",
                    m.role === "user"
                      ? "ml-auto bg-accent text-[#04121c] font-medium"
                      : "border border-line bg-bg-3/80 text-fg/90"
                  )}
                >
                  {m.text}
                </div>
              ))}
              {loading && (
                <div className="w-fit rounded-2xl border border-line bg-bg-3/80 px-3.5 py-2 font-mono text-xs text-muted">
                  Thinking…
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Suggestions */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-line px-3 py-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="shrink-0 rounded-full border border-line bg-bg-3/60 px-2.5 py-1 text-[11px] text-muted transition hover:border-accent/50 hover:text-fg"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-line p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, or contact…"
                aria-label="Ask Tukaram AI"
                className="input !py-2 text-xs"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="btn-accent !p-2.5"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Toggle Tukaram AI Portfolio Assistant"
        className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-bg-2 px-4 py-3 text-xs font-semibold text-fg shadow-xl shadow-black/30 transition hover:border-accent hover:bg-bg-3"
      >
        <Sparkles size={15} className="text-accent" />
        <span>{open ? "Close AI" : "Ask Tukaram AI"}</span>
      </button>
    </div>
  );
}
