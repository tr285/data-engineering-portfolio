import Link from "next/link";
import { Mail, MapPin, FileDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from "@/components/icons/BrandIcons";

const columns = [
  {
    title: "Work",
    links: [
      { href: "/projects", label: "Projects" },
      { href: "/playground", label: "Pipeline Lab" },
      { href: "/architecture", label: "Architecture Explorer" },
      { href: "/metrics", label: "Metrics" },
    ],
  },
  {
    title: "Profile",
    links: [
      { href: "/about", label: "About" },
      { href: "/skills", label: "Skills" },
      { href: "/experience", label: "Experience" },
      { href: "/certifications", label: "Certifications" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/knowledge", label: "Knowledge Hub" },
      { href: "/github", label: "GitHub" },
      { href: "/recruiter", label: "Recruiter view" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  const items = [
    { href: siteConfig.social.github, label: "GitHub", Icon: GithubIcon },
    { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: siteConfig.social.leetcode, label: "LeetCode", Icon: LeetcodeIcon },
  ];
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${siteConfig.name} on ${label}`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition hover:border-accent/50 hover:text-fg"
        >
          <Icon size={16} />
        </a>
      ))}
      <a
        href={`mailto:${siteConfig.contact.email}`}
        aria-label={`Email ${siteConfig.name}`}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition hover:border-accent/50 hover:text-fg"
      >
        <Mail size={16} />
      </a>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="no-print mt-24 border-t border-line">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="text-base font-semibold">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-muted">{siteConfig.headline}</p>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">
            <MapPin size={14} /> {siteConfig.location}
          </p>
          <SocialLinks className="mt-5" />
          <a href={siteConfig.resume.path} download className="btn-ghost mt-5 !py-2 text-xs">
            <FileDown size={14} /> Download resume
          </a>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <p className="font-mono text-xs tracking-wider text-muted uppercase">{c.title}</p>
            <ul className="mt-4 space-y-2.5">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted transition hover:text-fg">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col items-start justify-between gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Built with Next.js, TypeScript & Tailwind CSS.</p>
          <p className="font-mono">All project data verified against public repositories.</p>
        </div>
      </div>
    </footer>
  );
}
