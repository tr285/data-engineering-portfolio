import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
  homepage: string | null;
  topics?: string[];
}

export interface GitHubProfile {
  login: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
}

interface CachedPayload {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  fetchedAt: string;
}

let memoryCache: { data: CachedPayload; expiresAt: number } | null = null;

export async function GET() {
  const now = Date.now();
  if (memoryCache && memoryCache.expiresAt > now) {
    return NextResponse.json({ ...memoryCache.data, cached: true });
  }

  const username = siteConfig.social.githubUsername;
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "tukaram-gore-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 900 },
      }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
        headers,
        next: { revalidate: 900 },
      }),
    ]);

    if (profileRes.status === 403 || reposRes.status === 403 || profileRes.status === 429 || reposRes.status === 429) {
      if (memoryCache) {
        return NextResponse.json({ ...memoryCache.data, cached: true, rateLimited: true });
      }
      return NextResponse.json(
        { error: "GitHub API rate limit reached. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    if (!profileRes.ok || !reposRes.ok) {
      return NextResponse.json(
        { error: `GitHub API returned status ${profileRes.status}/${reposRes.status}.` },
        { status: 502 }
      );
    }

    const profileData = (await profileRes.json()) as GitHubProfile;
    const reposData = (await reposRes.json()) as GitHubRepo[];

    const payload: CachedPayload = {
      profile: {
        login: profileData.login,
        avatar_url: profileData.avatar_url,
        html_url: profileData.html_url,
        public_repos: profileData.public_repos,
        followers: profileData.followers,
        following: profileData.following,
        bio: profileData.bio,
      },
      repos: reposData.map((r) => ({
        id: r.id,
        name: r.name,
        html_url: r.html_url,
        description: r.description,
        language: r.language,
        stargazers_count: r.stargazers_count,
        forks_count: r.forks_count,
        fork: r.fork,
        updated_at: r.updated_at,
        homepage: r.homepage,
        topics: r.topics,
      })),
      fetchedAt: new Date().toISOString(),
    };

    memoryCache = { data: payload, expiresAt: now + 15 * 60 * 1000 };
    return NextResponse.json({ ...payload, cached: false });
  } catch {
    if (memoryCache) {
      return NextResponse.json({ ...memoryCache.data, cached: true });
    }
    return NextResponse.json(
      { error: "Unable to reach GitHub right now." },
      { status: 503 }
    );
  }
}
