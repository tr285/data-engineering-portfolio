"use client";

import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { trackEvent } from "@/lib/analytics";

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
          onClick={() => trackEvent("outbound_social_click", { platform: label.toLowerCase() })}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition hover:border-accent/50 hover:text-fg"
        >
          <Icon size={16} />
        </a>
      ))}
      <a
        href={`mailto:${siteConfig.contact.email}`}
        aria-label={`Email ${siteConfig.name}`}
        onClick={() => trackEvent("contact_email_click")}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition hover:border-accent/50 hover:text-fg"
      >
        <Mail size={16} />
      </a>
    </div>
  );
}
