/**
 * Skills — edit centrally. No proficiency percentages by design.
 * `evidence` lists where the skill is demonstrated (projects / experience).
 */

export interface Skill {
  name: string;
  evidence: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: "code" | "workflow" | "flame" | "database" | "server" | "layout" | "wrench";
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "data-engineering",
    title: "Data Engineering",
    description: "Moving, cleaning and shaping data so it can be trusted.",
    icon: "workflow",
    skills: [
      { name: "ETL", evidence: ["E-commerce Data Engineering Platform", "movie_ETL_pipeline repo"] },
      { name: "Data Processing", evidence: ["E-commerce Data Engineering Platform"] },
      { name: "Data Mining", evidence: ["UpToSkills internship"] },
      { name: "Data Analysis", evidence: ["ShadowFox internship", "UpToSkills internship"] },
      { name: "SQL Query Optimization", evidence: ["UpToSkills internship"] },
    ],
  },
  {
    id: "big-data",
    title: "Big Data",
    description: "Distributed processing and lakehouse storage.",
    icon: "flame",
    skills: [
      { name: "Apache Spark", evidence: ["E-commerce Data Engineering Platform"] },
      { name: "PySpark", evidence: ["E-commerce Data Engineering Platform"] },
      { name: "Databricks", evidence: ["E-commerce Data Engineering Platform", "Databricks Get Started Days"] },
      { name: "Delta Lake", evidence: ["E-commerce Data Engineering Platform"] },
      { name: "Apache Kafka", evidence: ["E-commerce Data Engineering Platform"] },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    description: "Languages used across projects and coursework.",
    icon: "code",
    skills: [
      { name: "Python", evidence: ["All data & ML projects", "3 internships"] },
      { name: "SQL", evidence: ["E-commerce Data Engineering Platform", "Internships"] },
      { name: "Java", evidence: ["Resume", "codeforces-probles repo"] },
      { name: "C", evidence: ["Resume"] },
      { name: "JavaScript", evidence: ["TR Bank", "Resume"] },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational and document stores.",
    icon: "database",
    skills: [
      { name: "PostgreSQL", evidence: ["E-commerce Data Engineering Platform", "TRIO Platform"] },
      { name: "MySQL", evidence: ["TR Bank"] },
      { name: "MongoDB", evidence: ["Resume"] },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "APIs and services that serve data.",
    icon: "server",
    skills: [
      { name: "FastAPI", evidence: ["TRIO Platform", "E-commerce platform backend"] },
      { name: "Flask", evidence: ["TR Bank"] },
      { name: "REST APIs", evidence: ["YBI Foundation internship", "TR Bank"] },
      { name: "Node.js", evidence: ["Resume"] },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Interfaces for data products.",
    icon: "layout",
    skills: [
      { name: "React.js", evidence: ["Resume", "E-commerce platform dashboard"] },
      { name: "HTML", evidence: ["TR Bank", "FarmHub"] },
      { name: "CSS", evidence: ["TR Bank", "FarmHub"] },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    description: "Version control, containers and BI.",
    icon: "wrench",
    skills: [
      { name: "Git", evidence: ["All projects"] },
      { name: "GitHub", evidence: ["github.com/tr285", "YBI Foundation internship"] },
      { name: "Docker", evidence: ["TR Bank (docker-compose)", "E-commerce platform"] },
      { name: "Power BI", evidence: ["ShadowFox internship"] },
    ],
  },
];

export const allSkillNames = skillCategories.flatMap((c) => c.skills.map((s) => s.name));
