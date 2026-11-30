"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Clock, Search } from "lucide-react";
import { articles, type Article } from "@/data/knowledge";
import { cn } from "@/lib/utils";

const categories: (Article["category"] | "All")[] = [
  "All",
  "Foundations",
  "Processing",
  "Streaming",
  "Storage",
  "Quality",
];

export function KnowledgeHub() {
  const [cat, setCat] = useState<Article["category"] | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (cat !== "All" && a.category !== cat) return false;
      if (!q) return true;
      return a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q);
    });
  }, [cat, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                cat === c
                  ? "border-accent bg-accent/15 text-accent"
                  : "border-line bg-bg-2/70 text-muted hover:text-fg"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search size={14} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics…"
            aria-label="Search knowledge hub"
            className="input !pl-8 !py-2 text-xs"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((a) => (
          <article key={a.slug} className="card card-hover flex h-full flex-col justify-between p-6">
            <div>
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-muted">
                <span className="inline-flex items-center gap-1.5 text-accent">
                  <BookOpen size={12} /> {a.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={11} /> {a.readMinutes} min
                </span>
              </div>
              <Link href={`/knowledge/${a.slug}`}>
                <h3 className="text-lg font-semibold text-fg transition hover:text-accent">{a.title}</h3>
              </Link>
              <p className="mt-2 text-sm leading-relaxed text-muted">{a.summary}</p>
            </div>

            <div className="mt-5 border-t border-line pt-4">
              <Link
                href={`/knowledge/${a.slug}`}
                className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
              >
                Read guide <ArrowRight size={13} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
