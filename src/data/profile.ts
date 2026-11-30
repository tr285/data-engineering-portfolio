/** Verified resume information — single source of truth for personal details. */

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: "Internship" | "Training / Project Work";
  start: string;
  end: string;
  current?: boolean;
  technologies: string[];
  description: string;
}

export const experience: ExperienceItem[] = [
  {
    id: "uptoskills",
    role: "Data Mining and Data Analysis",
    organization: "UpToSkills",
    type: "Internship",
    start: "June 2026",
    end: "September 2026",
    technologies: ["Python", "SQL Query Optimization", "Pandas"],
    description:
      "Completed data mining and analysis internship, exploring datasets and developing meaningful insights.",
  },
  {
    id: "shadowfox",
    role: "Data Science Intern",
    organization: "ShadowFox",
    type: "Internship",
    start: "February 2026",
    end: "March 2026",
    technologies: ["Python", "SQL", "Power BI"],
    description:
      "Collaborated on end-to-end data science workflows, from data collection and analysis to insights and delivery.",
  },
  {
    id: "ybi",
    role: "Python Programming Intern",
    organization: "YBI Foundation",
    type: "Internship",
    start: "January 2025",
    end: "February 2025",
    technologies: ["Python", "REST APIs", "SQL", "GitHub"],
    description:
      "Developed Python scripts and applications to automate data workflows and improve backend data processing.",
  },
];

export interface EducationItem {
  id: string;
  institution: string;
  credential: string;
  period: string;
  result?: string;
  location?: string;
}

export const education: EducationItem[] = [
  {
    id: "adypu",
    institution: "Ajeenkya DY Patil University",
    credential: "B.Tech — Computer Science & Information Technology",
    period: "2024 – 2028",
    location: "Pune",
    result: "In progress",
  },
  {
    id: "narayana",
    institution: "Narayana Junior College",
    credential: "Class XII",
    period: "2024",
    location: "Hyderabad",
    result: "CGPA 8.4",
  },
  {
    id: "jjv",
    institution: "Jagat Jagruti Vidyamandir",
    credential: "Class X",
    period: "2022",
    location: "Chakur",
    result: "71.2%",
  },
];

export const achievements = [
  {
    id: "tech2025",
    title: "Volleyball Competition Organizer — #Tech2025, ADYPU",
    description:
      "Organized and coordinated a Volleyball Competition at the #Tech2025 event at ADYPU, demonstrating leadership and organizational skills.",
  },
];

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  skills: string[];
  /** Path under /public (e.g. /certificates/databricks.png). null = not uploaded yet. */
  image: string | null;
  /** Only add a URL that the issuer actually provides. */
  verificationUrl: string | null;
}

export const certifications: Certification[] = [
  {
    id: "databricks-get-started",
    title: "Databricks Get Started Days — Data Engineering and Generative AI",
    issuer: "Databricks Academy",
    date: "June 2026 – July 2026",
    skills: ["Databricks", "Data Engineering", "Generative AI"],
    image: null,
    verificationUrl: null,
  },
  {
    id: "qualcomm-ai-upskilling",
    title: "AI Upskilling Certificate — Hands-On Development from Model to App",
    issuer: "Qualcomm Academy in collaboration with Arduino",
    date: "July 2026",
    skills: ["AI model development", "Model-to-app workflow"],
    image: null,
    verificationUrl: null,
  },
  {
    id: "umd-ai-career",
    title: "AI and Career Empowerment Program",
    issuer: "University of Maryland, Robert H. Smith School of Business",
    date: "November 2025 – December 2025",
    skills: ["Applied AI", "Career development"],
    image: null,
    verificationUrl: null,
  },
];

export const aboutParagraphs = [
  "I'm Tukaram Gore, a B.Tech Computer Science & Information Technology student at Ajeenkya DY Patil University, Pune, focused on becoming a Data Engineer.",
  "My work centres on the path data takes from raw events to trustworthy analytics: generating and storing transactional data in PostgreSQL, streaming events through Apache Kafka, processing them with PySpark, and organising them into Bronze, Silver and Gold layers on Databricks with Delta Lake.",
  "Alongside data engineering, I build backend services with Python (Flask, FastAPI) and have explored machine learning through hands-on projects. I've completed internships in Python programming, data science, and data mining & analysis (at UpToSkills).",
];
