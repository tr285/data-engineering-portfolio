import Link from "next/link";
import { MapPin, FileDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/components/layout/SocialLinks";

export { SocialLinks };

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
