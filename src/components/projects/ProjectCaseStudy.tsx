import Link from "next/link";
import { AlertTriangle, ArrowLeft, ExternalLink, GitBranch, Play, ShieldAlert } from "lucide-react";
import type { Project } from "@/data/projects";
import { EvidenceBadge, NotMeasured, TechBadge } from "@/components/ui/primitives";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { ArchitectureExplorer } from "@/components/architecture/ArchitectureExplorer";
import { GithubIcon } from "@/components/icons/BrandIcons";

export function ProjectCaseStudy({ project }: { project: Project }) {
  return (
    <article className="pb-20">
      <section className="relative overflow-hidden border-b border-line">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="glow absolute inset-0" />
        <div className="container-page relative py-14 sm:py-20">
          <Link
            href="/projects"
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-fg"
          >
            <ArrowLeft size={15} /> All projects
          </Link>

          <p className="eyebrow mb-3">{project.category}</p>
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-fg sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{project.summary}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <TechBadge key={tech} name={tech} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.repo && (
              <a
                href={project.repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                {project.repo.ownership === "fork" ? <GitBranch size={15} /> : <GithubIcon size={15} />}
                {project.repo.label}
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Live deployment <ExternalLink size={14} />
              </a>
            )}
            {project.slug === "ecommerce-data-engineering-platform" && (
              <Link href="/playground" className="btn-accent">
                <Play size={14} /> Try in Pipeline Lab
              </Link>
            )}
          </div>

          {project.repoNote && (
            <p className="mt-4 max-w-2xl font-mono text-xs text-muted">{project.repoNote}</p>
          )}
        </div>
      </section>

      <div className="container-page mt-12 space-y-12">
        {project.disclaimer && (
          <div className="flex items-start gap-3 rounded-2xl border border-warn/40 bg-warn/10 p-5 text-sm">
            <AlertTriangle size={18} className="mt-0.5 shrink-0 text-warn" />
            <div>
              <p className="font-semibold text-fg">Important scope note</p>
              <p className="mt-1 text-muted">{project.disclaimer}</p>
            </div>
          </div>
        )}

        {project.ownership && (
          <div className="flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent/10 p-5 text-sm">
            <ShieldAlert size={18} className="mt-0.5 shrink-0 text-accent" />
            <div>
              <p className="font-semibold text-fg">Repository ownership &amp; attribution</p>
              <p className="mt-1 text-muted">{project.ownership}</p>
            </div>
          </div>
        )}

        {/* Highlights + Metrics */}
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-fg">Key implementation highlights</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-semibold text-fg">Verified metrics</h2>
            <dl className="mt-4 divide-y divide-line">
              {project.metrics.map((m) => (
                <div key={m.label} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <dt className="text-sm text-muted">
                    {m.label}
                    {m.note && <span className="block font-mono text-[11px] text-muted/75">{m.note}</span>}
                  </dt>
                  <dd className="font-mono text-sm font-semibold text-fg">
                    {m.value ?? <NotMeasured />}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Interactive Architecture */}
        {project.architectureId && (
          <section>
            <h2 className="mb-4 text-2xl font-semibold text-fg">Interactive architecture</h2>
            <ArchitectureExplorer initialId={project.architectureId} showTabs={false} heightClass="h-[360px]" />
          </section>
        )}

        {/* Case study sections */}
        <div className="grid gap-6 md:grid-cols-2">
          {project.sections.map((sec) => (
            <section key={sec.heading} className="card p-6">
              <h2 className="text-lg font-semibold text-fg">{sec.heading}</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted">
                {sec.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {sec.bullets && (
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Code snippets */}
        {project.snippets && project.snippets.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-fg">Verified implementation snippets</h2>
            <div className="grid gap-5 lg:grid-cols-2">
              {project.snippets.map((s) => (
                <CodeBlock
                  key={s.title}
                  code={s.code}
                  language={s.language}
                  caption={`${s.title} · ${s.source}`}
                />
              ))}
            </div>
          </section>
        )}

        {/* API Endpoints */}
        {project.endpoints && project.endpoints.length > 0 && (
          <section className="card p-6">
            <h2 className="text-lg font-semibold text-fg">FastAPI analytics endpoints</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-line font-mono text-xs text-muted">
                    <th className="py-2 pr-4">Method</th>
                    <th className="py-2 pr-4">Path</th>
                    <th className="py-2">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {project.endpoints.map((ep) => (
                    <tr key={ep.path}>
                      <td className="py-2.5 pr-4 font-mono text-xs text-accent">{ep.method}</td>
                      <td className="py-2.5 pr-4 font-mono text-xs text-fg">{ep.path}</td>
                      <td className="py-2.5 text-muted">{ep.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Evidence table */}
        <section className="card p-6">
          <h2 className="text-lg font-semibold text-fg">Verification &amp; evidence status</h2>
          <p className="mt-1 text-xs text-muted">
            Distinguishing verified repository code from resume-stated items and planned extensions.
          </p>
          <ul className="mt-4 divide-y divide-line">
            {project.evidence.map((ev) => (
              <li key={ev.item} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm text-fg">{ev.item}</p>
                  {ev.source && <p className="font-mono text-[11px] text-muted">{ev.source}</p>}
                </div>
                <EvidenceBadge level={ev.level} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
