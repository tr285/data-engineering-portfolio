import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Data Engineering & Software Projects",
  description:
    "Explore Tukaram Gore's Data Engineering, Python, SQL, Databricks, ETL pipeline, FastAPI, and Machine Learning projects with case studies and GitHub code.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Projects", path: "/projects" },
            ])
          ),
        }}
      />
      <PageHeader
        eyebrow="Projects"
        title="Case studies & implementations"
        description="Prioritizing data engineering pipelines, with verified repository links and clear separation of implemented vs. planned work."
      />
      <section className="container-page py-14">
        <ProjectGrid />
      </section>
    </>
  );
}
