/**
 * ─────────────────────────────────────────────────────────────
 *  CENTRAL SITE CONFIGURATION
 *  Edit contact details, social links and feature flags here.
 *  Every page, the recruiter view, the AI assistant and SEO
 *  metadata read from this file.
 * ─────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  name: "Tukaram Gore",
  resumeName: "Gore Tukaram Rajaram",
  initials: "TG",
  headline: "Aspiring Data Engineer | Python | SQL | PySpark | Databricks",
  shortHeadline: "Aspiring Data Engineer",
  location: "Latur, Maharashtra, India",
  objective:
    "Build reliable data pipelines, process large datasets, develop scalable data solutions, and transform raw data into meaningful insights.",

  /** Public site URL — set NEXT_PUBLIC_SITE_URL in your deployment env. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://tukaram-gore-portfolio.vercel.app").replace(/\/$/, ""),

  contact: {
    email: "goretukaram62@gmail.com",
    /**
     * Phone is intentionally NOT exposed. Set `showPhone: true` and fill
     * `phone` only if you want it displayed publicly.
     */
    showPhone: false,
    phone: "",
  },

  social: {
    github: "https://github.com/tr285",
    githubUsername: "tr285",
    linkedin: "https://www.linkedin.com/in/tukaram-gore-99ab61322/",
    leetcode: "https://leetcode.com/u/tr285/",
  },

  /** Replace the file in /public/resume to update the downloadable resume. */
  resume: {
    path: "/resume/Tukaram_Gore_Resume.pdf",
    fileName: "Tukaram_Gore_Resume.pdf",
  },

  /** Featured GitHub repositories (must exist on github.com/tr285). */
  featuredRepos: ["ecommerce-data-platform", "airteal_payment_bank_1", "mlp-project", "movie_ETL_pipeline"],

  keywords: [
    "Tukaram Gore",
    "Tukaram Gore Portfolio",
    "Tukaram Gore Software Developer",
    "Tukaram Gore Data Engineer",
    "Python Developer Portfolio",
    "Data Engineering Projects",
    "SQL and Python Developer",
    "Databricks Projects Portfolio",
    "PySpark",
    "Apache Kafka",
    "Delta Lake",
    "Medallion Architecture",
    "ETL Pipelines",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
