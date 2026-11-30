"use client";

import Link from "next/link";
import { ArrowRight, Briefcase, Database, FileDown, MapPin, Play, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/components/layout/Footer";

const pipelineNodes = [
  { label: "Generator", sub: "10k txns", color: "text-accent border-accent/40 bg-accent/10" },
  { label: "PostgreSQL", sub: "OLTP", color: "text-sky-400 border-sky-400/30 bg-sky-400/10" },
  { label: "Kafka", sub: "payments", color: "text-violet border-violet/40 bg-violet/10" },
  { label: "PySpark", sub: "Streaming", color: "text-amber-400 border-amber-400/30 bg-amber-400/10" },
  { label: "Bronze → Silver → Gold", sub: "Delta Lake", color: "text-success border-success/40 bg-success/10" },
];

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

          {/* Interactive-style Pipeline Card */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="card relative overflow-hidden p-5 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
              <div className="flex items-center gap-2">
                <Database size={16} className="text-accent" />
                <span className="font-mono text-xs font-medium text-fg">
                  medallion_pipeline.py
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-2.5 py-0.5 font-mono text-[11px] text-success">
                35/35 DQ checks
              </span>
            </div>

            <div className="space-y-3">
              {pipelineNodes.map((node, idx) => (
                <div key={node.label} className="relative">
                  <div className="flex items-center justify-between rounded-xl border border-line bg-bg-2/80 px-3.5 py-2.5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-muted">0{idx + 1}</span>
                      <span className="text-sm font-medium text-fg">{node.label}</span>
                    </div>
                    <span className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${node.color}`}>
                      {node.sub}
                    </span>
                  </div>
                  {idx < pipelineNodes.length - 1 && (
                    <div className="ml-5 h-3 w-px bg-gradient-to-b from-accent/60 to-violet/60" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Sparkles size={13} className="text-violet" /> E-commerce Lakehouse
              </span>
              <Link
                href="/architecture"
                className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
              >
                Inspect architecture <ArrowRight size={13} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
