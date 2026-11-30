import type { Metadata } from "next";
import { RecruiterView } from "@/components/recruiter/RecruiterView";

export const metadata: Metadata = {
  title: "Recruiter View",
  description: "Concise 30-second one-page summary of Tukaram Gore's data engineering skills, internships, projects, education, and resume.",
};

export default function RecruiterPage() {
  return <RecruiterView />;
}
