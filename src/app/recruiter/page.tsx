import type { Metadata } from "next";
import { RecruiterView } from "@/components/recruiter/RecruiterView";
import { buildMetadata, profilePageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Recruiter Summary — Tukaram Gore",
  description:
    "30-second recruiter overview of Tukaram Gore: Python, SQL, PySpark, Databricks, internships, top 3 projects, certifications, and resume download.",
  path: "/recruiter",
});

export default function RecruiterPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd("/recruiter")) }}
      />
      <RecruiterView />
    </>
  );
}
