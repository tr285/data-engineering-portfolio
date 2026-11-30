"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

/** Lightweight, dependency-free syntax highlighting for Python / SQL / JSON. */
const KEYWORDS = new Set([
  "from", "import", "def", "return", "for", "in", "if", "else", "elif", "with", "as", "and", "or", "not",
  "True", "False", "None", "lambda", "class", "try", "except", "SELECT", "FROM", "WHERE", "GROUP", "BY",
  "ORDER", "JOIN", "ON", "AS", "CREATE", "TABLE", "INDEX", "IF", "NOT", "EXISTS", "INSERT", "INTO",
  "VALUES", "UPDATE", "SET", "MERGE", "USING", "WHEN", "MATCHED", "THEN", "AND", "OR", "IS", "NULL",
  "REPLACE", "CAST", "SUM", "COUNT", "CATALOG", "SCHEMA", "USE", "PRIMARY", "KEY", "INTEGER", "REAL",
  "DECIMAL", "TIMESTAMP", "OR",
]);

function highlight(code: string) {
  const tokenRe = /(#[^\n]*|--[^\n]*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+|.)/g;
  const out: React.ReactNode[] = [];
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = tokenRe.exec(code))) {
    const [t, comment, str, num, word] = m;
    if (comment) out.push(<span key={i++} className="text-muted italic">{t}</span>);
    else if (str) out.push(<span key={i++} className="text-success">{t}</span>);
    else if (num) out.push(<span key={i++} className="text-warn">{t}</span>);
    else if (word && KEYWORDS.has(word)) out.push(<span key={i++} className="text-violet">{t}</span>);
    else if (word && code[tokenRe.lastIndex] === "(") out.push(<span key={i++} className="text-accent">{t}</span>);
    else out.push(t);
  }
  return out;
}

export function CodeBlock({ code, language, caption }: { code: string; language: string; caption?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked */
    }
  };
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg-2">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-danger/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-warn/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/60" />
          </span>
          <span className="truncate font-mono text-xs text-muted">{caption ?? language}</span>
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted transition hover:bg-bg-3 hover:text-fg"
          aria-label="Copy code"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="code-block overflow-x-auto p-4 text-fg/90">
        <code>{highlight(code)}</code>
      </pre>
    </div>
  );
}
