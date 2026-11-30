import { Award, GraduationCap, MapPin } from "lucide-react";
import { achievements, education } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/primitives";

export function EducationTimeline({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        {showHeader && (
          <SectionHeader
            eyebrow="Education & Leadership"
            title="Academic foundation"
            description="Coursework in Computer Science & Information Technology alongside campus event coordination."
          />
        )}

        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <div className="relative space-y-5 before:absolute before:top-3 before:bottom-3 before:left-5 before:w-px before:bg-line-strong">
            {education.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.05} className="relative pl-14">
                <span className="absolute top-5 left-2.5 grid h-5 w-5 place-items-center rounded-full border border-accent/40 bg-bg-2 text-accent">
                  <GraduationCap size={11} />
                </span>
                <div className="card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-accent">{edu.period}</span>
                    {edu.result && (
                      <span className="rounded-full border border-line bg-bg-3 px-2.5 py-0.5 font-mono text-[11px] text-fg">
                        {edu.result}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-fg">{edu.institution}</h3>
                  <p className="mt-1 text-sm text-muted">{edu.credential}</p>
                  {edu.location && (
                    <p className="mt-2 flex items-center gap-1 text-xs text-muted">
                      <MapPin size={12} /> {edu.location}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <div className="space-y-4">
            <p className="font-mono text-xs tracking-wider text-muted uppercase">Achievements</p>
            {achievements.map((a) => (
              <Reveal key={a.id} className="card p-6">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-warn/30 bg-warn/10 text-warn">
                    <Award size={17} />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-fg">{a.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{a.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
