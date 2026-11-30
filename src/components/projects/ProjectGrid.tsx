"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { projectGroups, sortedProjects, type ProjectGroup } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/utils";

export function ProjectGrid() {
  const [group, setGroup] = useState<ProjectGroup | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedProjects.filter((p) => {
      if (group !== "All" && p.group !== group) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [group, query]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {(["All", ...projectGroups] as const).map((g) => (
            <button
              key={g}
              type="button"
              role="tab"
              aria-selected={group === g}
              onClick={() => setGroup(g)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                group === g
                  ? "border-accent bg-accent/15 text-accent"
                  : "border-line bg-bg-2/70 text-muted hover:text-fg"
              )}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search size={15} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by tech or title…"
            aria-label="Filter projects"
            className="input !pl-9 !py-2 text-xs"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="text-sm text-muted">No projects match &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setGroup("All");
              setQuery("");
            }}
            className="btn-ghost mt-4 text-xs"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      )}
    </div>
  );
}
