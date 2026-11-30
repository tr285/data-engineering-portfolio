"use client";

import { useState } from "react";
import { Code2, Database, Flame, Layout, Server, Workflow, Wrench } from "lucide-react";
import { skillCategories, type SkillCategory } from "@/data/skills";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/ui/primitives";

const icons: Record<SkillCategory["icon"], typeof Code2> = {
  code: Code2,
  workflow: Workflow,
  flame: Flame,
  database: Database,
  server: Server,
  layout: Layout,
  wrench: Wrench,
};

export function SkillsSection({ showHeader = true }: { showHeader?: boolean }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedSkill, setSelectedSkill] = useState<{ name: string; evidence: string[]; category: string } | null>(
    null
  );

  const visible =
    activeCategory === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeCategory);

  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        {showHeader && (
          <SectionHeader
            eyebrow="Technical Skills"
            title="Verified stack — no inflated percentages"
            description="Every technology listed here is backed by resume experience or public project code. Click any skill to see where it is applied."
          />
        )}

        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
              activeCategory === "all"
                ? "border-accent bg-accent/15 text-accent"
                : "border-line bg-bg-2/60 text-muted hover:text-fg"
            )}
          >
            All categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                activeCategory === cat.id
                  ? "border-accent bg-accent/15 text-accent"
                  : "border-line bg-bg-2/60 text-muted hover:text-fg"
              )}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {selectedSkill && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm">
            <div>
              <span className="font-semibold text-fg">{selectedSkill.name}</span>
              <span className="mx-2 text-muted">·</span>
              <span className="font-mono text-xs text-accent">{selectedSkill.category}</span>
              <p className="mt-1 text-xs text-muted">
                Evidence: {selectedSkill.evidence.join(" · ")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="text-xs text-muted hover:text-fg"
            >
              Clear
            </button>
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((cat) => {
            const Icon = icons[cat.icon];
            return (
              <div key={cat.id} className="card card-hover flex flex-col p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-bg-3 text-accent">
                    <Icon size={17} />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-fg">{cat.title}</h3>
                    <p className="text-xs text-muted">{cat.description}</p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => {
                    const isSelected = selectedSkill?.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() =>
                          setSelectedSkill(
                            isSelected
                              ? null
                              : { name: skill.name, evidence: skill.evidence, category: cat.title }
                          )
                        }
                        title={`Evidence: ${skill.evidence.join(", ")}`}
                        className={cn(
                          "rounded-lg border px-2.5 py-1.5 font-mono text-xs transition",
                          isSelected
                            ? "border-accent bg-accent/20 text-accent"
                            : "border-line bg-bg-2/80 text-fg/90 hover:border-line-strong hover:bg-bg-3"
                        )}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
