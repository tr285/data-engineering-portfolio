import Link from "next/link";
import { ArrowUpRight, ExternalLink, GitBranch } from "lucide-react";
import type { Project } from "@/data/projects";
import { TechBadge } from "@/components/ui/primitives";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { cn } from "@/lib/utils";

const accentBorder: Record<Project["accent"], string> = {
  sky: "hover:border-sky-400/50",
  violet: "hover:border-violet-400/50",
  emerald: "hover:border-emerald-400/50",
  amber: "hover:border-amber-400/50",
  rose: "hover:border-rose-400/50",
  cyan: "hover:border-cyan-400/50",
};

const accentDot: Record<Project["accent"], string> = {
  sky: "bg-sky-400",
  violet: "bg-violet-400",
  emerald: "bg-emerald-400",
  amber: "bg-amber-400",
  rose: "bg-rose-400",
  cyan: "bg-cyan-400",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={cn(
        "card card-hover group flex h-full flex-col justify-between p-6",
        accentBorder[project.accent]
      )}
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted">
            <span className={cn("h-2 w-2 rounded-full", accentDot[project.accent])} />
            {project.category}
          </span>
          {project.featured && (
            <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent">
              Featured
            </span>
          )}
        </div>

        <Link href={`/projects/${project.slug}`} className="block">
          <h3 className="text-xl font-semibold tracking-tight text-fg transition-colors group-hover:text-accent">
            {project.title}
          </h3>
        </Link>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>

        {project.flow && (
          <div className="mt-4 flex flex-wrap items-center gap-1 rounded-xl border border-line bg-bg-2/70 p-2.5 font-mono text-[11px] text-muted">
            {project.flow.slice(0, 4).map((step, i) => (
              <span key={step} className="inline-flex items-center gap-1">
                <span className="text-fg/90">{step}</span>
                {i < Math.min(project.flow!.length, 4) - 1 && <span className="text-accent">→</span>}
              </span>
            ))}
            {project.flow.length > 4 && <span className="text-accent">→ …</span>}
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <TechBadge key={tech} name={tech} />
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
          Case study <ArrowUpRight size={15} />
        </Link>

        <div className="flex items-center gap-2">
          {project.repo && (
            <a
              href={project.repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1 text-xs text-muted transition hover:border-line-strong hover:text-fg"
              title={project.repo.ownership === "fork" ? "Original repository" : "GitHub repository"}
            >
              {project.repo.ownership === "fork" ? <GitBranch size={12} /> : <GithubIcon size={12} />}
              Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-line px-2.5 py-1 text-xs text-muted transition hover:border-line-strong hover:text-fg"
            >
              Live <ExternalLink size={11} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
