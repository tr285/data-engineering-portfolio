import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, Cpu, Play } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { AboutSection } from "@/components/sections/About";
import { SkillsSection } from "@/components/sections/Skills";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { EducationTimeline } from "@/components/sections/EducationTimeline";
import { CertificationGallery } from "@/components/sections/CertificationGallery";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { GithubDashboard } from "@/components/github/GithubDashboard";
import { SectionHeader } from "@/components/ui/primitives";
import { sortedProjects } from "@/data/projects";
import { siteConfig } from "@/config/site";
import { profilePageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featured = sortedProjects.filter((p) => p.featured);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd("/")) }}
      />
      <Hero />

      {/* Featured Projects */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionHeader
            eyebrow="Featured Work"
            title="Data engineering & full-stack systems"
            description="Case studies prioritized by data engineering depth, with clear verification status."
            action={
              <Link href="/projects" className="btn-ghost shrink-0">
                All 6 projects <ArrowRight size={15} />
              </Link>
            }
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Labs Banner */}
      <section className="border-y border-line bg-bg-2/40 py-14 sm:py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Interactive Engineering Labs"
            title="Explore the pipelines hands-on"
            description="Inspect every Medallion layer, run a simulated Kafka-to-Gold pipeline, or read original data engineering guides."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <Link href="/playground" className="card card-hover p-6">
              <Play size={20} className="text-accent" />
              <h3 className="mt-3 text-base font-semibold text-fg">Pipeline Playground</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Simulate Bronze → Silver → Gold transformations, null checks &amp; deduplication.
              </p>
            </Link>
            <Link href="/architecture" className="card card-hover p-6">
              <Cpu size={20} className="text-violet" />
              <h3 className="mt-3 text-base font-semibold text-fg">Architecture Explorer</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Interactive React Flow diagrams for Kafka, PySpark, Databricks &amp; PostgreSQL.
              </p>
            </Link>
            <Link href="/metrics" className="card card-hover p-6">
              <BarChart3 size={20} className="text-success" />
              <h3 className="mt-3 text-base font-semibold text-fg">Metrics Dashboard</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Verified DQ scores (35/35), 10,000 generated records &amp; tech distribution.
              </p>
            </Link>
            <Link href="/knowledge" className="card card-hover p-6">
              <BookOpen size={20} className="text-warn" />
              <h3 className="mt-3 text-base font-semibold text-fg">Knowledge Hub</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                12 technical guides on Spark, Delta Lake, Medallion &amp; SQL optimization.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <AboutSection compact />
      <SkillsSection />
      <ExperienceTimeline />
      <EducationTimeline />
      <CertificationGallery />

      {/* Live GitHub Highlights */}
      <section className="border-t border-line py-16 sm:py-20">
        <div className="container-page">
          <SectionHeader
            eyebrow="Open Source"
            title="Live GitHub activity"
            description={`Fetched from github.com/${siteConfig.social.githubUsername} via the GitHub REST API.`}
            action={
              <Link href="/github" className="btn-ghost shrink-0">
                All repositories <ArrowRight size={15} />
              </Link>
            }
          />
          <GithubDashboard compact />
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-page pb-8">
        <div className="card relative overflow-hidden p-8 sm:p-12">
          <div className="glow absolute inset-0" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="eyebrow mb-2">Hiring or collaborating?</p>
              <h2 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                Evaluate my profile in 30 seconds or send a message
              </h2>
              <p className="mt-2 text-sm text-muted">
                Open to Data Engineering internships and entry-level roles.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/recruiter" className="btn-accent">
                Recruiter view
              </Link>
              <Link href="/contact" className="btn-ghost">
                Contact me
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
