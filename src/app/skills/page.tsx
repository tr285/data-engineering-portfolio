import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { SkillsSection } from "@/components/sections/Skills";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Technical Skills — Python, SQL, PySpark & Databricks",
  description:
    "Verified technical skills of Tukaram Gore across Python, SQL, PySpark, Databricks, Delta Lake, Apache Kafka, PostgreSQL, FastAPI, Flask, and Docker.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Skills", path: "/skills" },
            ])
          ),
        }}
      />
      <PageHeader
        eyebrow="Technical Skills"
        title="Tools & technologies"
        description="Organized by domain with direct project and internship evidence — no arbitrary percentage bars."
      />
      <SkillsSection showHeader={false} />
    </>
  );
}
