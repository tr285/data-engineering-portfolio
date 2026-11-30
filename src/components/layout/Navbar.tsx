"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, Briefcase } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

const primary = [
  { href: "/projects", label: "Projects" },
  { href: "/playground", label: "Pipeline Lab" },
  { href: "/architecture", label: "Architecture" },
  { href: "/knowledge", label: "Knowledge" },
  { href: "/experience", label: "Experience" },
];

const more = [
  { href: "/about", label: "About", desc: "Background & education" },
  { href: "/skills", label: "Skills", desc: "Evidence-backed skill map" },
  { href: "/certifications", label: "Certifications", desc: "Verified programs" },
  { href: "/github", label: "GitHub", desc: "Live repositories" },
  { href: "/metrics", label: "Metrics", desc: "Verified project metrics" },
  { href: "/contact", label: "Contact", desc: "Get in touch" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={cn(
        "no-print sticky top-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-line bg-bg/75 backdrop-blur-xl" : "border-b border-transparent"
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-4" aria-label="Main navigation">
        <Link href="/" className="group flex items-center gap-2.5" aria-label={`${siteConfig.name} — home`}>
          <span className="relative grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-violet font-mono text-xs font-bold text-white shadow-lg shadow-accent/20">
            {siteConfig.initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight sm:block">
            {siteConfig.name}
            <span className="ml-2 font-mono text-[11px] font-normal text-muted">data.eng</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {primary.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm transition-colors",
                isActive(l.href) ? "bg-bg-3 text-fg" : "text-muted hover:text-fg"
              )}
              aria-current={isActive(l.href) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm transition-colors",
                more.some((m) => isActive(m.href)) ? "text-fg" : "text-muted hover:text-fg"
              )}
            >
              More <ChevronDown size={14} className={cn("transition-transform", moreOpen && "rotate-180")} />
            </button>
            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-64 rounded-xl border border-line-strong bg-bg-2 p-1.5 shadow-2xl shadow-black/30"
                >
                  {more.map((m) => (
                    <Link
                      key={m.href}
                      href={m.href}
                      className="block rounded-lg px-3 py-2 transition hover:bg-bg-3"
                    >
                      <span className="block text-sm text-fg">{m.label}</span>
                      <span className="block text-xs text-muted">{m.desc}</span>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/recruiter" className="btn-accent hidden !py-2 sm:inline-flex">
            <Briefcase size={15} /> Recruiter view
          </Link>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-fg lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-page grid gap-1 py-4 sm:grid-cols-2">
              {[{ href: "/", label: "Home" }, ...primary, ...more].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm",
                    pathname === l.href ? "bg-bg-3 text-fg" : "text-muted hover:bg-bg-3 hover:text-fg"
                  )}
                >
                  {l.label}
                </Link>
              ))}
              <Link href="/recruiter" className="btn-accent mt-2 sm:col-span-2">
                <Briefcase size={15} /> Recruiter view
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
