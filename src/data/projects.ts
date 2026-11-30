/**
 * Projects — single source of truth for project cards, case-study pages,
 * the AI assistant and the metrics dashboard.
 *
 * Evidence levels:
 *  - "verified":       confirmed in the public GitHub repository source / docs.
 *  - "owner-reported": stated in the resume / by the owner; source not public.
 *  - "planned":        planned, conceptual or not yet implemented.
 */

export type EvidenceLevel = "verified" | "owner-reported" | "planned";

export type ProjectGroup = "Data Engineering" | "Full-Stack" | "Machine Learning" | "Backend";

export interface EvidenceItem {
  item: string;
  level: EvidenceLevel;
  source?: string;
}

export interface ProjectMetric {
  label: string;
  /** null renders as "Not measured" */
  value: string | null;
  note?: string;
}

export interface CodeSnippet {
  title: string;
  language: string;
  source: string;
  code: string;
}

export interface CaseSection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface ApiEndpoint {
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  purpose: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  group: ProjectGroup;
  featured: boolean;
  order: number;
  tagline: string;
  summary: string;
  technologies: string[];
  repo: { url: string; label: string; ownership: "owner" | "fork" } | null;
  repoNote?: string;
  liveUrl: string | null;
  disclaimer?: string;
  ownership?: string;
  architectureId?: string;
  flow?: string[];
  highlights: string[];
  sections: CaseSection[];
  evidence: EvidenceItem[];
  metrics: ProjectMetric[];
  snippets?: CodeSnippet[];
  endpoints?: ApiEndpoint[];
  accent: "sky" | "violet" | "emerald" | "amber" | "rose" | "cyan";
}

const ECOM_REPO = "https://github.com/tr285/ecommerce-data-platform";

export const projects: Project[] = [
  {
    slug: "ecommerce-data-engineering-platform",
    title: "E-commerce Data Engineering Platform",
    category: "Featured Data Engineering Project",
    group: "Data Engineering",
    featured: true,
    order: 1,
    tagline: "Payment events from generation to Gold-layer analytics — Kafka, PySpark, Databricks and Delta Lake.",
    summary:
      "An end-to-end E-commerce Data Engineering and Analytics Platform covering data generation, streaming, processing, analytics, APIs and cloud deployment.",
    technologies: ["Python", "PostgreSQL", "Apache Kafka", "PySpark", "Databricks", "Delta Lake"],
    repo: { url: ECOM_REPO, label: "tr285/ecommerce-data-platform", ownership: "owner" },
    liveUrl: "https://ecommerce-data-platform-alpha.vercel.app",
    architectureId: "ecommerce",
    flow: [
      "Payment Data Generator",
      "PostgreSQL",
      "Apache Kafka",
      "PySpark Processing",
      "Databricks",
      "Bronze → Silver → Gold",
      "Analytics and Reporting",
    ],
    highlights: [
      "Python-based payment data generation (10,000 payment transactions)",
      "PostgreSQL transactional storage",
      "Apache Kafka payment event ingestion",
      "PySpark Bronze / Silver / Gold processing",
      "Databricks Medallion Architecture with Delta Lake",
      "Payment summaries, payment-method analysis and daily trends",
    ],
    sections: [
      {
        heading: "Problem",
        body: [
          "Raw e-commerce payment data arrives as a stream of events with inconsistent casing, missing fields and possible duplicates. Analysts need a reliable, query-ready view of payment performance without touching the raw stream.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "The project separates concerns into layers: a Python generator produces realistic payment records, PostgreSQL stores them transactionally, a Kafka producer publishes each payment as a JSON event, and PySpark jobs land, clean and aggregate the data following the Medallion pattern.",
        ],
        bullets: [
          "Bronze — raw payment events parsed from Kafka with an explicit schema and written as-is (append).",
          "Silver — cleaned, validated, standardized and deduplicated: trimmed/upper-cased categorical fields, parsed timestamps, required-field null filtering.",
          "Gold — business-ready aggregates: payment summaries by method and status, payment-method analysis and daily payment trends.",
        ],
      },
      {
        heading: "Data quality",
        body: [
          "The repository includes a validation module (src/quality/validator.py) that runs schema, null, duplicate-key, freshness, referential-integrity and business-rule checks. The committed report (data/quality/dq_report.json) records 35 of 35 checks passing.",
        ],
      },
      {
        heading: "What I learned",
        body: [
          "Designing explicit schemas at the ingestion boundary, keeping raw data immutable in Bronze, and pushing business logic into reproducible Silver/Gold transformations made the pipeline far easier to debug and re-run.",
        ],
      },
    ],
    evidence: [
      { item: "Python payment data generator", level: "verified", source: "src/ingestion/generate_payments.py" },
      { item: "PostgreSQL schema with indexes (customers, orders, payments …)", level: "verified", source: "sql/schema.sql" },
      { item: "Kafka payment producer (topic: payments)", level: "verified", source: "src/ingestion/payment_producer.py" },
      { item: "PySpark Structured Streaming Kafka → Bronze", level: "verified", source: "spark/bronze/payment_stream.py" },
      { item: "PySpark Silver cleaning & validation", level: "verified", source: "spark/silver/payment_silver.py" },
      { item: "PySpark Gold payment summary", level: "verified", source: "spark/gold/payment_gold.py" },
      { item: "Databricks Unity Catalog bronze/silver/gold Delta schemas", level: "verified", source: "databricks/unity_catalog_medallion.sql" },
      { item: "Data quality report (35/35 checks passed)", level: "verified", source: "data/quality/dq_report.json" },
      { item: "FastAPI analytics endpoints & React dashboard", level: "verified", source: "backend/main.py, frontend/" },
      { item: "Continuous production streaming on managed cloud Kafka", level: "planned" },
    ],
    metrics: [
      { label: "Payment transactions generated", value: "10,000" },
      { label: "Medallion layers", value: "3", note: "Bronze, Silver, Gold" },
      { label: "Data-quality checks passed", value: "35 / 35", note: "dq_report.json" },
      { label: "Pipeline stages", value: "7" },
      { label: "Throughput (events/sec)", value: null },
      { label: "End-to-end latency", value: null },
    ],
    snippets: [
      {
        title: "Kafka → Bronze (Structured Streaming)",
        language: "python",
        source: "spark/bronze/payment_stream.py",
        code: `kafka_df = (
    spark.readStream
    .format("kafka")
    .option("kafka.bootstrap.servers", "localhost:9094")
    .option("subscribe", "payments")
    .option("startingOffsets", "earliest")
    .load()
)

payments_df = kafka_df.select(
    from_json(col("value").cast("string"), payment_schema).alias("payment")
).select("payment.*")

payments_df.writeStream.format("parquet") \\
    .outputMode("append") \\
    .option("path", "spark/bronze/payments") \\
    .option("checkpointLocation", "spark/bronze/checkpoints/payments") \\
    .start()`,
      },
      {
        title: "Bronze → Silver (clean & validate)",
        language: "python",
        source: "spark/silver/payment_silver.py",
        code: `silver_df = (
    bronze_df
    .withColumn("payment_method", upper(trim(col("payment_method"))))
    .withColumn("payment_status", upper(trim(col("payment_status"))))
    .withColumn("payment_timestamp", to_timestamp(col("payment_timestamp")))
    .filter(col("payment_id").isNotNull())
    .filter(col("order_id").isNotNull())
    .filter(col("payment_amount").isNotNull())
)`,
      },
      {
        title: "Silver → Gold (payment summary)",
        language: "python",
        source: "spark/gold/payment_gold.py",
        code: `gold_df = (
    silver_df
    .groupBy("payment_method", "payment_status")
    .agg(
        count("payment_id").alias("total_payments"),
        round(sum("payment_amount"), 2).alias("total_payment_amount"),
    )
    .orderBy("payment_method", "payment_status")
)`,
      },
    ],
    endpoints: [
      { method: "GET", path: "/api/summary", purpose: "Headline payment / sales summary" },
      { method: "GET", path: "/api/payment-methods", purpose: "Payment method analysis" },
      { method: "GET", path: "/api/daily-payments", purpose: "Daily payment trends" },
      { method: "GET", path: "/api/pipeline/status", purpose: "Pipeline status" },
      { method: "GET", path: "/api/health", purpose: "Health check" },
    ],
    accent: "sky",
  },
  {
    slug: "tr-bank",
    title: "TR Bank",
    category: "FinTech / Full-Stack Application",
    group: "Full-Stack",
    featured: true,
    order: 2,
    tagline: "An Airtel Payment Bank-inspired digital banking app with transfers, QR deposits and an admin console.",
    summary:
      "A full-stack Airtel Payment Bank-inspired web application featuring secure authentication, real-time transaction functionality, QR-based payments, an interactive fintech-style dashboard, data visualization and database integration.",
    technologies: ["Python", "Flask", "MySQL", "Supabase", "React.js", "JavaScript"],
    repo: { url: "https://github.com/tr285/airteal_payment_bank_1", label: "tr285/airteal_payment_bank_1", ownership: "owner" },
    repoNote:
      "The public repository implements the UI with Flask templates and vanilla JavaScript; React.js is listed per the resume.",
    liveUrl: "https://airteal-payment-bank-1.vercel.app",
    architectureId: "trbank",
    flow: ["Browser UI", "Flask routes", "Service layer", "DB abstraction", "MySQL → Supabase → SQLite"],
    highlights: [
      "Register / login with session-based authentication",
      "Internal & external money transfers with transaction history",
      "Add money via QR (UPI simulation) with admin approval",
      "Admin dashboard: users, transactions, deposit approvals",
      "Triple-layer DB fallback: MySQL → Supabase (PostgreSQL) → SQLite",
      "PDF bank statement download",
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "TR Bank simulates core digital-banking workflows: account creation, balance checks, transfers, QR-based deposits, instant-loan requests and an admin console. It is a learning project and does not move real money.",
        ],
      },
      {
        heading: "How data flows",
        body: [
          "The browser submits forms and fetch requests to Flask blueprints (auth, user, transaction, admin, api). Routes delegate business logic to a service layer (user_service, transaction_service), which uses a database abstraction in models/database.py.",
          "On startup the abstraction tries MySQL first, then Supabase PostgreSQL, then falls back to a local SQLite file, and auto-creates the Users, Transactions, Deposits and Loans tables.",
        ],
      },
      {
        heading: "Transaction lifecycle",
        body: [],
        bullets: [
          "Transfer: validate recipient & balance → debit sender → credit recipient → write transaction record.",
          "Deposit via QR: user submits a simulated UTR → request stored as pending → admin approves/rejects → balance updated.",
          "History & statements: transactions queried per user and rendered or exported to PDF.",
        ],
      },
    ],
    evidence: [
      { item: "Flask blueprints: auth, user, transaction, admin, api", level: "verified", source: "routes/" },
      { item: "Service layer for users and transactions", level: "verified", source: "services/" },
      { item: "MySQL → Supabase → SQLite fallback", level: "verified", source: "README.md, models/database.py" },
      { item: "QR / UPI deposit simulation with admin approval", level: "verified", source: "templates/deposit.html, routes/admin.py" },
      { item: "Docker Compose (app + MySQL)", level: "verified", source: "docker-compose.yml" },
      { item: "React.js front end", level: "owner-reported", source: "Resume" },
      { item: "OTP verification & real payment gateway", level: "planned", source: "README → Future Improvements" },
    ],
    metrics: [
      { label: "Flask route modules", value: "5" },
      { label: "Database backends supported", value: "3", note: "MySQL, Supabase, SQLite" },
      { label: "Active users / transaction volume", value: null },
    ],
    accent: "violet",
  },
  {
    slug: "parkinsons-mri-classification",
    title: "Parkinson's MRI Classification",
    category: "Machine Learning / Healthcare",
    group: "Machine Learning",
    featured: true,
    order: 3,
    tagline: "Transfer learning with EfficientNetB0 and leakage-aware StratifiedGroupKFold validation on MRI scans.",
    summary:
      "A deep-learning experiment that classifies MRI images using an EfficientNetB0 backbone, with careful preprocessing and group-aware cross-validation to avoid patient-level leakage.",
    technologies: ["Python", "TensorFlow", "Keras", "EfficientNetB0", "NumPy", "Pandas", "Scikit-learn"],
    repo: null,
    repoNote: "Repository is not publicly available on github.com/tr285, so no link is shown.",
    liveUrl: null,
    disclaimer:
      "This is a machine-learning learning project. It is NOT a clinical diagnostic system and must not be used for medical decisions.",
    architectureId: "parkinsons",
    flow: ["MRI images", "Preprocessing", "EfficientNetB0", "StratifiedGroupKFold training", "Evaluation & visualization"],
    highlights: [
      "MRI image preprocessing (resizing, normalization)",
      "EfficientNetB0 transfer-learning architecture",
      "StratifiedGroupKFold validation",
      "Model evaluation & data visualization",
    ],
    sections: [
      {
        heading: "Why StratifiedGroupKFold?",
        body: [
          "MRI datasets often contain several slices per subject. A plain random split can place slices from the same subject in both training and validation sets, inflating scores. StratifiedGroupKFold keeps each subject's images within one fold while preserving class balance.",
        ],
      },
      {
        heading: "Model",
        body: [
          "EfficientNetB0, pre-trained on ImageNet, serves as a feature extractor with a small classification head built in Keras. Images are preprocessed to the input size the backbone expects.",
        ],
      },
      {
        heading: "Results",
        body: [
          "Evaluation metrics have not been published alongside a public repository, so this page shows them as \"Not measured\" rather than quoting unverified numbers.",
        ],
      },
    ],
    evidence: [
      { item: "MRI preprocessing", level: "owner-reported", source: "Resume" },
      { item: "EfficientNetB0 architecture", level: "owner-reported", source: "Resume" },
      { item: "StratifiedGroupKFold validation", level: "owner-reported", source: "Resume" },
      { item: "Model evaluation & visualization", level: "owner-reported", source: "Resume" },
      { item: "Clinical validation / deployment", level: "planned", source: "Out of scope" },
    ],
    metrics: [
      { label: "Validation strategy", value: "StratifiedGroupKFold" },
      { label: "Backbone", value: "EfficientNetB0" },
      { label: "Accuracy / AUC", value: null },
    ],
    accent: "emerald",
  },
  {
    slug: "trio-platform",
    title: "TRIO Platform",
    category: "Backend / API Engineering",
    group: "Backend",
    featured: false,
    order: 4,
    tagline: "A FastAPI + PostgreSQL backend with SQLAlchemy ORM models and Alembic-managed migrations.",
    summary:
      "A Python backend built on FastAPI with PostgreSQL persistence through SQLAlchemy, schema evolution through Alembic migrations, and transactional database sessions.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic"],
    repo: null,
    repoNote:
      "Repository is not publicly available on github.com/tr285. The schema and endpoint list will be published once the source is public.",
    liveUrl: null,
    architectureId: "fastapi",
    flow: ["Client", "FastAPI routers", "Pydantic schemas", "Service layer", "SQLAlchemy session", "PostgreSQL"],
    highlights: [
      "FastAPI request routing with Pydantic validation",
      "SQLAlchemy ORM models on PostgreSQL",
      "Alembic database migrations",
      "Transaction handling via scoped sessions (commit / rollback)",
    ],
    sections: [
      {
        heading: "Backend architecture",
        body: [
          "Requests enter FastAPI routers, are validated by Pydantic schemas, and are handled by services that receive a SQLAlchemy session through dependency injection. Each request runs inside a unit of work: commit on success, rollback on error.",
        ],
      },
      {
        heading: "Migrations",
        body: [
          "Schema changes are versioned as Alembic revisions (alembic revision --autogenerate → alembic upgrade head), keeping every environment's database in sync with the ORM models.",
        ],
      },
      {
        heading: "Database schema & endpoints",
        body: [
          "The concrete table list and endpoint catalogue are pending verification because the repository is not public. They are intentionally not invented here.",
        ],
      },
    ],
    evidence: [
      { item: "FastAPI backend", level: "owner-reported", source: "Resume" },
      { item: "PostgreSQL + SQLAlchemy", level: "owner-reported", source: "Resume" },
      { item: "Alembic migrations", level: "owner-reported", source: "Resume" },
      { item: "Transaction handling", level: "owner-reported", source: "Resume" },
      { item: "Public schema & endpoint documentation", level: "planned" },
    ],
    metrics: [
      { label: "API endpoints", value: null, note: "Pending public repository" },
      { label: "Migrations", value: null, note: "Pending public repository" },
    ],
    accent: "amber",
  },
  {
    slug: "farmhub",
    title: "FarmHub",
    category: "Full-Stack Application / Database Security",
    group: "Full-Stack",
    featured: false,
    order: 5,
    tagline: "A farmer-to-customer marketplace — with an authentication security review.",
    summary:
      "A marketplace connecting local farmers and kirana stores with customers: farmer product management, customer ordering and database-backed authentication.",
    technologies: ["JavaScript", "HTML", "CSS", "Firebase Realtime Database", "Node.js"],
    repo: { url: "https://github.com/shrushtiyadav/FarmHub", label: "shrushtiyadav/FarmHub", ownership: "fork" },
    repoNote: "Original repository owned by Shrushti Yadav. Tukaram maintains a fork at github.com/tr285/FarmHub.",
    ownership:
      "Original repository and commit history belong to Shrushti Yadav (@shrushtiyadav). Tukaram's contribution is the authentication security review documented below; the public commit history does not attribute code commits to him.",
    liveUrl: null,
    architectureId: "farmhub",
    flow: ["Customer / Farmer UI", "Firebase auth & data", "Node.js backend models", "Orders & products"],
    highlights: [
      "Farmer workflow: product listing, orders and sales pages",
      "Customer workflow: categories, cart, checkout, my-orders",
      "Firebase-backed sign-up & login",
      "Authentication security review",
    ],
    sections: [
      {
        heading: "Farmer and customer workflows",
        body: [
          "Farmers manage products and view incoming orders and sales (farmer-products, farmer-orders, farmer-sales pages). Customers browse categories, add items to a cart, check out and track orders (customer-dashboard, cart, checkout, my-order).",
        ],
      },
      {
        heading: "Authentication security review",
        body: [
          "The review identified that passwords were stored and compared without hashing in the Firebase Realtime Database, and that successful logins cached user details in localStorage. This is now documented as a known risk in the project README.",
        ],
        bullets: [
          "Recommendation: move to Firebase Authentication (or bcrypt/Argon2 server-side hashing) instead of storing credentials in the database.",
          "Recommendation: store only non-sensitive session identifiers client-side.",
          "Recommendation: tighten Realtime Database security rules to per-user access.",
        ],
      },
      {
        heading: "Admin functionality",
        body: [
          "A dedicated admin interface was not found in the public repository snapshot, so it is listed as pending verification.",
        ],
      },
    ],
    evidence: [
      { item: "Farmer & customer pages", level: "verified", source: "shrushtiyadav/FarmHub" },
      { item: "Firebase-backed sign-up / login", level: "verified", source: "libs/firebase.js, signup.js" },
      { item: "Backend models (user, product, order …)", level: "verified", source: "backend/models/" },
      { item: "Authentication security review (Tukaram)", level: "owner-reported" },
      { item: "Admin functionality", level: "planned", source: "Not found in public snapshot" },
    ],
    metrics: [{ label: "Security findings documented", value: "1", note: "Plain-text password storage" }],
    accent: "rose",
  },
  {
    slug: "neural-network-playground",
    title: "Neural Network Playground",
    category: "AI / Machine Learning",
    group: "Machine Learning",
    featured: false,
    order: 6,
    tagline: "A Multilayer Perceptron built from scratch in NumPy — forward pass, backprop and gradient checking on MNIST.",
    summary:
      "An educational neural-network project that implements an MLP (784 → 128 → 64 → 10) from scratch with NumPy on MNIST, with an animated architecture visualization and a separate PyTorch comparison.",
    technologies: ["Python", "NumPy", "Jupyter", "PyTorch"],
    repo: { url: "https://github.com/tr285/mlp-project", label: "tr285/mlp-project", ownership: "owner" },
    liveUrl: "https://mlp-project-mu.vercel.app/",
    architectureId: "mlp",
    flow: ["MNIST 28×28", "Flatten 784", "Dense 128 + ReLU", "Dense 64 + ReLU", "Dense 10 + Softmax"],
    highlights: [
      "Dense layers, ReLU, Softmax & cross-entropy written by hand",
      "Manual backpropagation and mini-batch SGD",
      "Numerical gradient checking on a synthetic batch",
      "Animated network visualization",
    ],
    sections: [
      {
        heading: "Neural network concepts",
        body: [
          "Every operation that frameworks usually hide is implemented explicitly: affine transforms, ReLU activations, numerically stable Softmax, cross-entropy loss, and the chain-rule gradients flowing back through each layer.",
        ],
      },
      {
        heading: "Experiments",
        body: [
          "Pixels are normalized to [0, 1] and flattened to 784 features. Analytical gradients are compared with numerical approximations to confirm the backpropagation implementation, and a separate PyTorch model is used purely as a reference comparison.",
        ],
      },
      {
        heading: "Results",
        body: [
          "The repository README leaves epochs, learning rate and test accuracy as values to be filled from an actual run, so they are shown here as \"Not measured\".",
        ],
      },
    ],
    evidence: [
      { item: "MLP 784 → 128 → 64 → 10 in NumPy", level: "verified", source: "mlp_from_scrach_project.ipynb" },
      { item: "Manual backprop + mini-batch SGD", level: "verified", source: "README.md" },
      { item: "Numerical gradient check", level: "verified", source: "README.md" },
      { item: "Animated visualization", level: "verified", source: "index.html / live demo" },
      { item: "Published test accuracy", level: "planned" },
    ],
    metrics: [
      { label: "Architecture", value: "784 → 128 → 64 → 10" },
      { label: "Dataset", value: "MNIST (60k train / 10k test)" },
      { label: "Test accuracy", value: null },
    ],
    accent: "cyan",
  },
];

export const projectGroups: ProjectGroup[] = ["Data Engineering", "Full-Stack", "Machine Learning", "Backend"];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const sortedProjects = [...projects].sort((a, b) => a.order - b.order);
