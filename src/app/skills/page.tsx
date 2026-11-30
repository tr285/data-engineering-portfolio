import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { SkillsSection } from "@/components/sections/Skills";

export const metadata: Metadata = {
  title: "Technical Skills",
  description: "Verified technical skills across Python, SQL, PySpark, Databricks, Kafka, and backend engineering.",
};

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Technical Skills"
        title="Tools & technologies"
        description="Organized by domain with direct project and internship evidence — no arbitrary percentage bars."
      />
      <SkillsSection showHeader={false} />
    </>
  );
}
