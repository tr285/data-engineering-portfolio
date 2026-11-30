import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { certifications, education, experience } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";

function buildContextSummary() {
  return [
    `Name: ${siteConfig.name} (${siteConfig.resumeName})`,
    `Headline: ${siteConfig.headline}`,
    `Location: ${siteConfig.location}`,
    `Objective: ${siteConfig.objective}`,
    `Email: ${siteConfig.contact.email}`,
    `GitHub: ${siteConfig.social.github}`,
    `LinkedIn: ${siteConfig.social.linkedin}`,
    `LeetCode: ${siteConfig.social.leetcode}`,
    `Education: ${education.map((e) => `${e.credential} at ${e.institution} (${e.period}, ${e.result ?? ""})`).join("; ")}`,
    `Experience (all internships): ${experience.map((x) => `${x.role} at ${x.organization} (${x.start} - ${x.end}): ${x.description} [${x.technologies.join(", ")}]`).join("; ")}`,
    `Skills: ${skillCategories.map((c) => `${c.title}: ${c.skills.map((s) => s.name).join(", ")}`).join(" | ")}`,
    `Projects: ${projects.map((p) => `${p.title} (${p.category}): ${p.summary} Tech: ${p.technologies.join(", ")}.`).join(" | ")}`,
    `Certifications: ${certifications.map((c) => `${c.title} by ${c.issuer} (${c.date})`).join("; ")}`,
  ].join("\n");
}

function ruleBasedReply(question: string): string {
  const q = question.toLowerCase();

  if (q.includes("e-commerce") || q.includes("ecommerce") || q.includes("payment")) {
    return (
      "Tukaram's featured project is the **E-commerce Data Engineering Platform** (`tr285/ecommerce-data-platform`). " +
      "It generates 10,000 payment transactions in Python, stores them in PostgreSQL, streams events via Apache Kafka (`payments` topic), " +
      "processes them with PySpark into a Databricks Medallion Architecture (Bronze → Silver → Gold) on Delta Lake, and serves analytics " +
      "through FastAPI and a React dashboard. Its committed `dq_report.json` records 35/35 data quality checks passing."
    );
  }

  if (q.includes("bronze") || q.includes("silver") || q.includes("gold") || q.includes("medallion")) {
    return (
      "In Tukaram's **Medallion Architecture** (implemented in `tr285/ecommerce-data-platform` and `unity_catalog_medallion.sql`):\n" +
      "• **Bronze** stores raw payment events parsed from Kafka with an explicit StructType schema.\n" +
      "• **Silver** cleans, validates, standardizes (e.g., `trim` and `upper` on payment method/status, timestamp parsing), filters nulls, and deduplicates.\n" +
      "• **Gold** produces business-ready aggregates such as payment summaries, payment-method analysis, and daily payment trends."
    );
  }

  if (q.includes("databricks") || q.includes("spark") || q.includes("pyspark") || q.includes("delta")) {
    return (
      "Tukaram uses **PySpark, Databricks, and Delta Lake** in his E-commerce Data Engineering Platform (including `spark/bronze/payment_stream.py`, " +
      "`spark/silver/payment_silver.py`, `spark/gold/payment_gold.py`, and `databricks/unity_catalog_medallion.sql`). " +
      "He also completed **Databricks Get Started Days — Data Engineering and Generative AI** (Databricks Academy, June–July 2026)."
    );
  }

  if (q.includes("language") || q.includes("programming") || q.includes("skill") || q.includes("stack") || q.includes("tech")) {
    return (
      "Tukaram's verified programming languages are **Python, SQL, Java, C, and JavaScript**. " +
      "His broader stack includes **PySpark, Apache Spark, Databricks, Delta Lake, Apache Kafka** (Big Data), " +
      "**PostgreSQL, MySQL, MongoDB** (Databases), **FastAPI, Flask, REST APIs, Node.js** (Backend), " +
      "**React.js, HTML, CSS** (Frontend), and **Git, GitHub, Docker, Power BI** (Tools)."
    );
  }

  if (q.includes("experience") || q.includes("intern") || q.includes("work") || q.includes("shadowfox") || q.includes("uptoskills") || q.includes("ybi")) {
    return (
      "Tukaram has completed three internships:\n" +
      "1. **Data Mining and Data Analysis — UpToSkills** (June 2026 – September 2026): Python, SQL Query Optimization, Pandas.\n" +
      "2. **Data Science Intern — ShadowFox** (February 2026 – March 2026): Python, SQL, Power BI.\n" +
      "3. **Python Programming Intern — YBI Foundation** (January 2025 – February 2025): Python, REST APIs, SQL, GitHub."
    );
  }

  if (q.includes("education") || q.includes("college") || q.includes("university") || q.includes("degree") || q.includes("cert")) {
    return (
      "Tukaram is pursuing a **B.Tech in Computer Science & Information Technology** at **Ajeenkya DY Patil University, Pune** (2024–2028). " +
      "Previously: Class XII at Narayana Junior College, Hyderabad (2024, CGPA 8.4) and Class X at Jagat Jagruti Vidyamandir, Chakur (2022, 71.2%).\n" +
      "Certifications: Databricks Get Started Days (Databricks Academy), AI Upskilling Certificate (Qualcomm Academy & Arduino), and AI and Career Empowerment Program (University of Maryland)."
    );
  }

  if (q.includes("tr bank") || q.includes("parkinson") || q.includes("trio") || q.includes("farmhub") || q.includes("neural") || q.includes("mlp") || q.includes("project")) {
    return (
      "Tukaram's 6 featured projects are:\n" +
      "1. **E-commerce Data Engineering Platform** (Python, PostgreSQL, Kafka, PySpark, Databricks, Delta Lake)\n" +
      "2. **TR Bank** (Flask, MySQL, Supabase, JavaScript/React.js)\n" +
      "3. **Parkinson's MRI Classification** (TensorFlow, Keras, EfficientNetB0, StratifiedGroupKFold — ML project, not clinical)\n" +
      "4. **TRIO Platform** (FastAPI, PostgreSQL, SQLAlchemy, Alembic)\n" +
      "5. **FarmHub** (Marketplace + auth security review; original repo by Shrushti Yadav)\n" +
      "6. **Neural Network Playground** (MLP 784→128→64→10 from scratch in NumPy on MNIST)"
    );
  }

  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("github") || q.includes("linkedin") || q.includes("resume")) {
    return (
      `You can reach Tukaram Gore at **${siteConfig.contact.email}** or connect via:\n` +
      `• GitHub: ${siteConfig.social.github}\n` +
      `• LinkedIn: ${siteConfig.social.linkedin}\n` +
      `• LeetCode: ${siteConfig.social.leetcode}\n` +
      "You can also open the **Recruiter View** (`/recruiter`) or download his resume directly from the navbar or footer."
    );
  }

  return (
    "I'm **Tukaram AI — Portfolio Assistant**, grounded strictly in Tukaram Gore's verified resume and public GitHub repositories. " +
    "Ask me about his **E-commerce Data Engineering Platform**, **Databricks / Bronze-Silver-Gold architecture**, **internships**, **programming languages**, **education**, or **contact details**."
  );
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message || message.length > 500) {
      return NextResponse.json(
        { error: "Please enter a question between 1 and 500 characters." },
        { status: 400 }
      );
    }

    const openAiKey = process.env.OPENAI_API_KEY;
    if (openAiKey) {
      try {
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openAiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            temperature: 0.2,
            max_tokens: 350,
            messages: [
              {
                role: "system",
                content:
                  "You are Tukaram AI — Portfolio Assistant. Answer concisely and accurately using ONLY the verified portfolio facts below. Never invent metrics, jobs, links, or capabilities.\n\n" +
                  buildContextSummary(),
              },
              { role: "user", content: message },
            ],
          }),
        });
        if (res.ok) {
          const data = await res.json();
          const reply = data?.choices?.[0]?.message?.content?.trim();
          if (reply) {
            return NextResponse.json({ reply, mode: "llm" });
          }
        }
      } catch {
        /* fall back to verified rule-based assistant */
      }
    }

    return NextResponse.json({ reply: ruleBasedReply(message), mode: "verified-rules" });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your question right now." },
      { status: 500 }
    );
  }
}
