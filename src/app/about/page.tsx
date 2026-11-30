import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { AboutSection } from "@/components/sections/About";
import { EducationTimeline } from "@/components/sections/EducationTimeline";

export const metadata: Metadata = {
  title: "About",
  description: "Background, career objective, education, and achievements of Tukaram Gore.",
};

export default function AboutPage() {
  return (
    <>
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
