import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { EducationTimeline } from "@/components/sections/EducationTimeline";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Experience & Education",
  description:
    "Internship experience of Tukaram Gore at UpToSkills, ShadowFox, and YBI Foundation in Python, SQL Query Optimization, Pandas, and Power BI.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Experience", path: "/experience" },
            ])
          ),
        }}
      />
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
