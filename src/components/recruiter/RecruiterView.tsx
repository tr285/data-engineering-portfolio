"use client";

import Link from "next/link";
import { FileDown, Mail, MapPin, Printer } from "lucide-react";
import { siteConfig } from "@/config/site";
import { achievements, certifications, education, experience } from "@/data/profile";
import { sortedProjects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";

export function RecruiterView() {
  const topThree = sortedProjects.slice(0, 3);

  return (
    <div className="container-page print-tight py-10 sm:py-14">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-accent/30 bg-accent/10 px-5 py-3.5">
        <div>
          <p className="text-sm font-semibold text-fg">Recruiter 30-Second Summary</p>
          <p className="text-xs text-muted">
            Concise, print-friendly overview of Tukaram Gore&apos;s verified profile.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => window.print()} className="btn-ghost !py-2 text-xs">
            <Printer size={14} /> Print / Save PDF
          </button>
          <a href={siteConfig.resume.path} download className="btn-accent !py-2 text-xs">
            <FileDown size={14} /> Download Resume
          </a>
        </div>
      </div>

      <div className="card space-y-8 p-6 sm:p-10">
        {/* Header */}
        <header className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-fg">{siteConfig.name}</h1>
            <p className="mt-1 font-mono text-sm text-accent">{siteConfig.headline}</p>
            <p className="mt-2 max-w-2xl text-sm text-muted">{siteConfig.objective}</p>
          </div>
          <div className="space-y-1.5 text-xs text-muted sm:text-right">
            <p className="flex items-center gap-1.5 sm:justify-end">
              <MapPin size={13} /> {siteConfig.location}
            </p>
            <p className="flex items-center gap-1.5 sm:justify-end">
              <Mail size={13} />
              <a href={`mailto:${siteConfig.contact.email}`} className="text-fg hover:text-accent">
                {siteConfig.contact.email}
              </a>
            </p>
            <div className="flex items-center gap-3 pt-1 sm:justify-end">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-fg hover:text-accent"
              >
                <GithubIcon size={13} /> github.com/{siteConfig.social.githubUsername}
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-fg hover:text-accent"
              >
                <LinkedinIcon size={13} /> LinkedIn
              </a>
            </div>
          </div>
        </header>

        {/* Skills */}
        <section>
          <h2 className="font-mono text-xs tracking-wider text-accent uppercase">Technical Skills</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat) => (
              <div key={cat.id} className="rounded-xl border border-line bg-bg-2/60 p-3.5">
                <p className="text-xs font-semibold text-fg">{cat.title}</p>
                <p className="mt-1 font-mono text-[11px] text-muted">
                  {cat.skills.map((s) => s.name).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Internships */}
        <section>
          <h2 className="font-mono text-xs tracking-wider text-accent uppercase">
            Internship Experience
          </h2>
          <div className="mt-3 space-y-3">
            {experience.map((e) => (
              <div key={e.id} className="rounded-xl border border-line bg-bg-2/60 p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-fg">
                    {e.role} — <span className="text-accent">{e.organization}</span>
                  </p>
                  <span className="font-mono text-xs text-muted">
                    {e.start} – {e.end}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{e.description}</p>
                <p className="mt-1.5 font-mono text-[11px] text-fg/80">
                  Stack: {e.technologies.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Top 3 Projects */}
        <section>
          <h2 className="font-mono text-xs tracking-wider text-accent uppercase">
            Top Three Projects
          </h2>
          <div className="mt-3 grid gap-4 md:grid-cols-3">
            {topThree.map((p) => (
              <div key={p.slug} className="rounded-xl border border-line bg-bg-2/60 p-4">
                <p className="font-mono text-[10px] text-muted">{p.category}</p>
                <Link
                  href={`/projects/${p.slug}`}
                  className="mt-1 block text-sm font-semibold text-fg hover:text-accent"
                >
                  {p.title}
                </Link>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{p.tagline}</p>
                <p className="mt-2 font-mono text-[10px] text-accent">
                  {p.technologies.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <div className="grid gap-6 md:grid-cols-2">
          <section>
            <h2 className="font-mono text-xs tracking-wider text-accent uppercase">Education</h2>
            <ul className="mt-3 space-y-2.5">
              {education.map((ed) => (
                <li key={ed.id} className="rounded-xl border border-line bg-bg-2/60 p-3.5 text-xs">
                  <div className="flex justify-between gap-2 font-semibold text-fg">
                    <span>{ed.institution}</span>
                    <span className="font-mono text-muted">{ed.period}</span>
                  </div>
                  <p className="mt-0.5 text-muted">
                    {ed.credential}
                    {ed.result ? ` · ${ed.result}` : ""}
                  </p>
                </li>
              ))}
            </ul>
            {achievements.map((a) => (
              <p key={a.id} className="mt-3 text-xs text-muted">
                <strong className="text-fg">Achievement:</strong> {a.title}
              </p>
            ))}
          </section>

          <section>
            <h2 className="font-mono text-xs tracking-wider text-accent uppercase">
              Verified Certifications
            </h2>
            <ul className="mt-3 space-y-2.5">
              {certifications.map((c) => (
                <li key={c.id} className="rounded-xl border border-line bg-bg-2/60 p-3.5 text-xs">
                  <p className="font-semibold text-fg">{c.title}</p>
                  <p className="mt-0.5 text-muted">
                    {c.issuer} · <span className="font-mono">{c.date}</span>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
