import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

export const metadata: Metadata = {
  title: "Projects",
  description: "Data engineering, full-stack, backend, and machine learning case studies by Tukaram Gore.",
};

export default function ProjectsPage() {
  return (
    <>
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
