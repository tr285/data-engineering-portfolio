import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { EducationTimeline } from "@/components/sections/EducationTimeline";

export const metadata: Metadata = {
  title: "Experience",
  description: "Internships in data mining, data science, and Python automation.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience & Education"
        title="Internships & academic timeline"
        description="Hands-on internships at UpToSkills, ShadowFox, and YBI Foundation alongside B.Tech studies at ADYPU."
      />
      <ExperienceTimeline showHeader={false} />
      <EducationTimeline />
    </>
  );
}
