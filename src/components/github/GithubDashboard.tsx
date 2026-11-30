"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, GitFork, RefreshCw, Search, Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PipelineLoader } from "@/components/ui/PipelineLoader";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { cn, formatDate, timeAgo } from "@/lib/utils";
import type { GitHubProfile, GitHubRepo } from "@/app/api/github/route";

export function GithubDashboard({ compact = false }: { compact?: boolean }) {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState("All");

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/github");
      const data = await res.json();
      if (!res.ok || data.error) {
        setError(data.error ?? "Failed to fetch GitHub repositories.");
      } else {
        setProfile(data.profile);
        setRepos(data.repos ?? []);
      }
    } catch {
      setError("Network error while fetching GitHub repositories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const languages = useMemo(() => {
    const set = new Set<string>();
    repos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return ["All", ...Array.from(set).sort()];
  }, [repos]);

  const featured = useMemo(
    () =>
      siteConfig.featuredRepos
        .map((name) => repos.find((r) => r.name === name))
        .filter((r): r is GitHubRepo => Boolean(r)),
    [repos]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return repos.filter((r) => {
      if (lang !== "All" && r.language !== lang) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        (r.description ?? "").toLowerCase().includes(q)
      );
    });
  }, [repos, lang, query]);

  if (loading) {
    return (
      <div className="card p-6">
        <PipelineLoader label="Fetching live repositories from GitHub (tr285)" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="card p-8 text-center">
        <p className="text-sm text-danger">{error}</p>
        <div className="mt-4 flex justify-center gap-3">
          <button type="button" onClick={load} className="btn-ghost text-xs">
            <RefreshCw size={14} /> Retry
          </button>
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs"
          >
            <GithubIcon size={14} /> Open github.com/{siteConfig.social.githubUsername}
          </a>
        </div>
      </div>
    );
  }

  const displayList = compact ? featured : filtered;

  return (
    <div className="space-y-8">
      {/* Profile bar */}
      {profile && (
        <div className="card flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.avatar_url}
              alt={`${profile.login} GitHub avatar`}
              width={48}
              height={48}
              className="h-12 w-12 rounded-full border border-line-strong"
            />
            <div>
              <p className="text-base font-semibold text-fg">@{profile.login}</p>
              <p className="font-mono text-xs text-muted">
                {profile.public_repos} public repositories · {profile.followers} followers
              </p>
            </div>
          </div>

          <a
            href={profile.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs"
          >
            <GithubIcon size={15} /> View GitHub profile
          </a>
        </div>
      )}

      {!compact && featured.length > 0 && (
        <div>
          <h3 className="mb-3 font-mono text-xs tracking-wider text-accent uppercase">
            Featured repositories
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {featured.map((r) => (
              <RepoCard key={r.id} repo={r} highlight />
            ))}
          </div>
        </div>
      )}

      {!compact && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {languages.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs transition",
                  lang === l
                    ? "border-accent bg-accent/15 text-accent"
                    : "border-line bg-bg-2/70 text-muted hover:text-fg"
                )}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search size={14} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search repositories…"
              aria-label="Search GitHub repositories"
              className="input !pl-8 !py-1.5 text-xs"
            />
          </div>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {displayList.map((r) => (
          <RepoCard key={r.id} repo={r} />
        ))}
      </div>
    </div>
  );
}

function RepoCard({ repo, highlight = false }: { repo: GitHubRepo; highlight?: boolean }) {
  return (
    <article
      className={cn(
        "card card-hover flex h-full flex-col justify-between p-5",
        highlight && "border-accent/30"
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm font-semibold text-fg hover:text-accent"
          >
            {repo.name}
          </a>
          {repo.fork && (
            <span className="rounded-md border border-line bg-bg-3 px-1.5 py-0.5 font-mono text-[10px] text-muted">
              Fork
            </span>
          )}
        </div>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
          {repo.description || "No repository description provided."}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 font-mono text-[11px] text-muted">
        <div className="flex items-center gap-3">
          {repo.language && <span className="text-accent">{repo.language}</span>}
          <span className="inline-flex items-center gap-1">
            <Star size={11} /> {repo.stargazers_count}
          </span>
          <span className="inline-flex items-center gap-1">
            <GitFork size={11} /> {repo.forks_count}
          </span>
        </div>
        <span title={formatDate(repo.updated_at)}>Updated {timeAgo(repo.updated_at)}</span>
      </div>

      {repo.homepage && (
        <a
          href={repo.homepage}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1 text-[11px] text-accent hover:underline"
        >
          Live demo <ExternalLink size={10} />
        </a>
      )}
    </article>
  );
}
