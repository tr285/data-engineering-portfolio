import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { AboutSection } from "@/components/sections/About";
import { EducationTimeline } from "@/components/sections/EducationTimeline";
import { breadcrumbJsonLd, buildMetadata, profilePageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Tukaram Gore",
  description:
    "Learn about Tukaram Gore — B.Tech CS & IT student, Software Developer, and Aspiring Data Engineer specializing in Python, SQL, PySpark, and Databricks.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            profilePageJsonLd("/about"),
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ]),
          ]),
        }}
      />
      <PageHeader
        eyebrow="About"
        title="Tukaram Gore"
        description="Aspiring Data Engineer focused on reliable pipelines, Medallion lakehouses, and clean backend systems."
      />
      <AboutSection />
      <EducationTimeline />
    </>
  );
}
