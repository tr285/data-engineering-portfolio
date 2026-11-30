"use client";

import { useState } from "react";
import { Briefcase, Calendar, ChevronDown } from "lucide-react";
import { experience } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader, TechBadge } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export function ExperienceTimeline({ showHeader = true }: { showHeader?: boolean }) {
  const [expandedId, setExpandedId] = useState<string>(experience[0].id);

  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        {showHeader && (
          <SectionHeader
            eyebrow="Experience"
            title="Internships & hands-on data work"
            description="All roles below are internships accurately represented from the verified resume."
          />
        )}

        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-px before:bg-line-strong sm:before:left-[23px]">
          {experience.map((item, idx) => {
            const isOpen = expandedId === item.id;
            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <div className="relative pl-12 sm:pl-14">
                  <span
                    className={cn(
                      "absolute top-5 left-2.5 grid h-5 w-5 place-items-center rounded-full border sm:left-3.5",
                      item.current
                        ? "border-accent bg-accent/20 text-accent"
                        : "border-line-strong bg-bg-2 text-muted"
                    )}
                  >
                    <span className={cn("h-2 w-2 rounded-full", item.current ? "bg-accent" : "bg-muted")} />
                  </span>

                  <div className="card card-hover p-5 sm:p-6">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? "" : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 text-left"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full border border-violet/30 bg-violet/10 px-2.5 py-0.5 font-mono text-[11px] text-violet">
                            <Briefcase size={11} /> {item.type}
                          </span>
                          {item.current && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-success/30 bg-success/10 px-2.5 py-0.5 font-mono text-[11px] text-success">
                              Current
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2 text-lg font-semibold text-fg">{item.role}</h3>
                        <p className="text-sm font-medium text-accent">{item.organization}</p>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="hidden items-center gap-1.5 font-mono text-xs text-muted sm:inline-flex">
                          <Calendar size={13} /> {item.start} – {item.end}
                        </span>
                        <ChevronDown
                          size={16}
                          className={cn("text-muted transition-transform", isOpen && "rotate-180")}
                        />
                      </div>
                    </button>

                    <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-muted sm:hidden">
                      <Calendar size={12} /> {item.start} – {item.end}
                    </p>

                    {isOpen && (
                      <div className="mt-4 border-t border-line pt-4">
                        <p className="text-sm leading-relaxed text-muted">{item.description}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.technologies.map((tech) => (
                            <TechBadge key={tech} name={tech} />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
