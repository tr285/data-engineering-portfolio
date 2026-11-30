import { Award, Calendar, ExternalLink, ShieldCheck } from "lucide-react";
import { certifications } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader, TechBadge } from "@/components/ui/primitives";

export function CertificationGallery({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        {showHeader && (
          <SectionHeader
            eyebrow="Certifications"
            title="Verified programs & training"
            description="Completed programs in data engineering, generative AI and applied model development. Verification links are shown only when provided by the issuer."
          />
        )}

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.06}>
              <article className="card card-hover flex h-full flex-col justify-between p-6">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                      <Award size={18} />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-line bg-bg-3/80 px-2.5 py-0.5 font-mono text-[11px] text-muted">
                      <Calendar size={11} /> {cert.date}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold leading-snug text-fg">{cert.title}</h3>
                  <p className="mt-1.5 text-sm text-accent">{cert.issuer}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cert.skills.map((s) => (
                      <TechBadge key={s} name={s} />
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-line pt-4">
                  {cert.verificationUrl ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                    >
                      Verify credential <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                      <ShieldCheck size={13} /> Certificate documented on resume
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
