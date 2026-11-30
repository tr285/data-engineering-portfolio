import Link from "next/link";
import { ArrowRight, GraduationCap, MapPin, Target } from "lucide-react";
import { aboutParagraphs } from "@/data/profile";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/primitives";

export function AboutSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        <SectionHeader
          eyebrow="About"
          title="Engineering reliable data foundations"
          description="Focused on how raw transactional events become clean, validated, analytics-ready tables."
          action={
            compact ? (
              <Link href="/about" className="btn-ghost shrink-0">
                Full profile <ArrowRight size={15} />
              </Link>
            ) : undefined
          }
        />

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="card p-6 sm:p-8">
            <div className="space-y-4 text-base leading-relaxed text-muted">
              {aboutParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="grid gap-4">
            <div className="card p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-accent">
                <Target size={14} /> Career objective
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{siteConfig.objective}</p>
            </div>
            <div className="card p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-violet">
                <GraduationCap size={14} /> Education
              </div>
              <p className="mt-2 text-sm font-medium text-fg">
                B.Tech — Computer Science &amp; Information Technology
              </p>
              <p className="mt-0.5 text-xs text-muted">
                Ajeenkya DY Patil University, Pune · 2024 – 2028
              </p>
            </div>
            <div className="card p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-success">
                <MapPin size={14} /> Base
              </div>
              <p className="mt-2 text-sm font-medium text-fg">{siteConfig.location}</p>
              <p className="mt-0.5 text-xs text-muted">
                Open to Data Engineering internships &amp; entry-level roles
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
