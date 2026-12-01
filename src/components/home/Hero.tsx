"use client";

import Link from "next/link";
import { ArrowRight, Briefcase, FileDown, MapPin, Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/components/layout/Footer";
import { AtomPortraitAnimation } from "@/components/hero/AtomPortraitAnimation";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div className="glow absolute inset-0" />

      <div className="container-page relative py-16 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.95fr]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                {siteConfig.shortHeadline}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-2/80 px-3 py-1 text-xs text-muted">
                <MapPin size={12} /> {siteConfig.location}
              </span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl lg:text-6xl">
              {siteConfig.name}
            </h1>
            <p className="mt-3 font-mono text-sm text-accent sm:text-base">
              Python · SQL · PySpark · Databricks · Apache Kafka · Delta Lake
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.objective}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/projects" className="btn-accent">
                Explore projects <ArrowRight size={16} />
              </Link>
              <Link href="/playground" className="btn-ghost">
                <Play size={15} /> Pipeline Lab
              </Link>
              <Link href="/recruiter" className="btn-ghost">
                <Briefcase size={15} /> Recruiter view
              </Link>
              <a href={siteConfig.resume.path} download className="btn-ghost">
                <FileDown size={15} /> Resume
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <SocialLinks />
              <span className="hidden h-5 w-px bg-line sm:inline-block" />
              <span className="font-mono text-xs text-muted">
                B.Tech CS &amp; IT · ADYPU Pune (2024–2028)
              </span>
            </div>
          </motion.div>

          {/* 3D Atom-to-Portrait Particle Animation */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <AtomPortraitAnimation />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
