import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { Project } from "@/data/projects";
import type { Article } from "@/data/knowledge";

export function buildMetadata({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: `${siteConfig.name} — Portfolio`,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function profilePageJsonLd(path = "/") {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    mainEntity: {
      "@type": "Person",
      name: siteConfig.name,
      alternateName: siteConfig.resumeName,
      description: `${siteConfig.headline}. ${siteConfig.objective}`,
      url: siteConfig.url,
      sameAs: [siteConfig.social.github, siteConfig.social.linkedin, siteConfig.social.leetcode],
    },
  };
}

export function projectJsonLd(project: Project) {
  const url = `${siteConfig.url}/projects/${project.slug}`;
  if (project.repo) {
    return {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: project.title,
      description: project.summary,
      url,
      codeRepository: project.repo.url,
      programmingLanguage: project.technologies,
      author: {
        "@type": "Person",
        name: siteConfig.name,
        url: siteConfig.url,
      },
    };
  }
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url,
    keywords: project.technologies.join(", "),
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function articleJsonLd(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title,
    description: article.summary,
    url: `${siteConfig.url}/knowledge/${article.slug}`,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}
