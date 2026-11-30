/**
 * Architecture diagrams rendered by the ArchitectureExplorer (React Flow).
 * Positions are in React Flow canvas units.
 */
import type { EvidenceLevel } from "./projects";

export type NodeKind =
  | "source"
  | "storage"
  | "stream"
  | "compute"
  | "bronze"
  | "silver"
  | "gold"
  | "serve"
  | "ml"
  | "ui";

export interface ArchNode {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  kind: NodeKind;
  status: EvidenceLevel;
  purpose: string;
  input: string;
  output: string;
  tech: string[];
  role: string;
}

export interface ArchEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

export interface Architecture {
  id: string;
  title: string;
  description: string;
  projectSlug?: string;
  nodes: ArchNode[];
  edges: ArchEdge[];
}

const X = 250; // horizontal spacing

export const architectures: Architecture[] = [
  {
    id: "ecommerce",
    title: "E-commerce Data Engineering",
    description: "End-to-end flow of payment data from generation to analytics.",
    projectSlug: "ecommerce-data-engineering-platform",
    nodes: [
      {
        id: "gen", label: "Payment Data Generator", sub: "Python", x: 0, y: 0, kind: "source", status: "verified",
        purpose: "Produces realistic, reproducible payment records for the platform.",
        input: "Order records + random seed (numpy default_rng(42))",
        output: "payments.csv — 10,000 payment transactions",
        tech: ["Python", "Pandas", "NumPy"],
        role: "The origin of all data; reproducibility makes every downstream run comparable.",
      },
      {
        id: "pg", label: "PostgreSQL", sub: "Transactional store", x: X, y: 0, kind: "storage", status: "verified",
        purpose: "Stores normalized transactional data with constraints and indexes.",
        input: "Generated CSV rows via loader scripts",
        output: "Relational tables (customers, orders, payments …)",
        tech: ["PostgreSQL", "SQLAlchemy", "Alembic"],
        role: "System of record — the OLTP side that a real store would write to.",
      },
      {
        id: "kafka", label: "Apache Kafka", sub: "topic: payments", x: X * 2, y: 0, kind: "stream", status: "verified",
        purpose: "Decouples producers from consumers by publishing every payment as an event.",
        input: "Payment rows serialized to JSON by the Kafka producer",
        output: "Ordered event log consumed by Spark Structured Streaming",
        tech: ["Apache Kafka", "kafka-python"],
        role: "Ingestion backbone; lets processing replay from the earliest offset.",
      },
      {
        id: "spark", label: "PySpark Processing", sub: "Structured Streaming + batch", x: X * 3, y: 0, kind: "compute", status: "verified",
        purpose: "Parses, cleans and aggregates payment events at scale.",
        input: "Kafka value bytes → JSON with explicit StructType schema",
        output: "Bronze, Silver and Gold datasets",
        tech: ["Apache Spark", "PySpark"],
        role: "The transformation engine for every Medallion layer.",
      },
      {
        id: "dbx", label: "Databricks", sub: "Unity Catalog: dataengineering", x: X * 3, y: 150, kind: "compute", status: "verified",
        purpose: "Hosts the lakehouse catalog with bronze, silver and gold schemas as Delta tables.",
        input: "Processed datasets from PySpark",
        output: "Governed Delta tables queryable with Databricks SQL",
        tech: ["Databricks", "Delta Lake", "Unity Catalog"],
        role: "Lakehouse platform providing storage, governance and SQL access.",
      },
      {
        id: "medallion", label: "Bronze → Silver → Gold", sub: "Delta Lake", x: X * 2, y: 150, kind: "gold", status: "verified",
        purpose: "Progressively refines data quality across three layers.",
        input: "Raw payment events",
        output: "Business-ready aggregate tables",
        tech: ["Delta Lake", "PySpark"],
        role: "Separates raw, trusted and business-level data so each can be rebuilt independently.",
      },
      {
        id: "analytics", label: "Analytics & Reporting", sub: "FastAPI + React dashboard", x: X, y: 150, kind: "ui", status: "verified",
        purpose: "Serves payment summaries, method analysis and daily trends.",
        input: "Gold tables",
        output: "REST endpoints and dashboard charts",
        tech: ["FastAPI", "React"],
        role: "Where the business consumes the pipeline's output.",
      },
    ],
    edges: [
      { from: "gen", to: "pg", label: "load" },
      { from: "pg", to: "kafka", label: "produce" },
      { from: "kafka", to: "spark", label: "readStream" },
      { from: "spark", to: "dbx" },
      { from: "dbx", to: "medallion" },
      { from: "medallion", to: "analytics", label: "Gold" },
    ],
  },
  {
    id: "kafka",
    title: "Kafka Streaming",
    description: "How payment events are produced, stored in a topic and consumed by Spark.",
    projectSlug: "ecommerce-data-engineering-platform",
    nodes: [
      {
        id: "producer", label: "Kafka Producer", sub: "payment_producer.py", x: 0, y: 60, kind: "source", status: "verified",
        purpose: "Reads payment rows and publishes each one as a JSON message.",
        input: "payments.csv rows",
        output: "JSON-encoded messages (value_serializer → utf-8)",
        tech: ["Python", "kafka-python", "Pandas"],
        role: "Turns batch records into a stream of events.",
      },
      {
        id: "broker", label: "Kafka Broker", sub: "localhost:9094", x: X, y: 60, kind: "stream", status: "verified",
        purpose: "Durably stores events in an append-only, partitioned log.",
        input: "Producer messages",
        output: "Offsets readable by any consumer group",
        tech: ["Apache Kafka"],
        role: "Buffer between fast producers and slower processors.",
      },
      {
        id: "topic", label: "Topic: payments", sub: "append-only log", x: X * 2, y: 0, kind: "stream", status: "verified",
        purpose: "Logical channel holding payment events.",
        input: "Payment events",
        output: "Ordered records per partition",
        tech: ["Apache Kafka"],
        role: "Contract between the producer and Spark.",
      },
      {
        id: "dlq", label: "Dead-letter queue", sub: "ecommerce.dlq", x: X * 2, y: 130, kind: "stream", status: "verified",
        purpose: "Captures messages that fail schema validation for later inspection.",
        input: "Invalid events from the consumer",
        output: "Quarantined events",
        tech: ["Apache Kafka", "Pydantic"],
        role: "Prevents bad events from blocking the stream.",
      },
      {
        id: "consumer", label: "Spark readStream", sub: "startingOffsets=earliest", x: X * 3, y: 60, kind: "compute", status: "verified",
        purpose: "Consumes the topic continuously and parses JSON with an explicit schema.",
        input: "Kafka records (binary value)",
        output: "Typed DataFrame of payments",
        tech: ["PySpark", "Structured Streaming"],
        role: "Bridge from streaming ingestion into the lakehouse.",
      },
      {
        id: "ckpt", label: "Checkpoint", sub: "offset tracking", x: X * 4, y: 60, kind: "storage", status: "verified",
        purpose: "Records processed offsets so the stream can restart without data loss.",
        input: "Stream progress",
        output: "Recoverable stream state",
        tech: ["Spark checkpointing"],
        role: "Gives the pipeline fault tolerance.",
      },
    ],
    edges: [
      { from: "producer", to: "broker", label: "send()" },
      { from: "broker", to: "topic" },
      { from: "broker", to: "dlq", dashed: true, label: "invalid" },
      { from: "topic", to: "consumer", label: "subscribe" },
      { from: "consumer", to: "ckpt" },
    ],
  },
  {
    id: "pyspark",
    title: "PySpark Processing",
    description: "The transformation steps applied to payment data in Spark.",
    projectSlug: "ecommerce-data-engineering-platform",
    nodes: [
      {
        id: "read", label: "Read", sub: "readStream / read.parquet", x: 0, y: 40, kind: "source", status: "verified",
        purpose: "Loads input data from Kafka (Bronze) or Parquet (Silver/Gold).",
        input: "Kafka topic or Parquet path",
        output: "Spark DataFrame",
        tech: ["PySpark"],
        role: "Entry point of every job.",
      },
      {
        id: "schema", label: "Apply schema", sub: "from_json + StructType", x: X, y: 40, kind: "compute", status: "verified",
        purpose: "Enforces column names and types on raw JSON.",
        input: "String JSON payloads",
        output: "Typed columns: payment_id, order_id, method, status, amount, timestamp",
        tech: ["PySpark SQL types"],
        role: "Schema-on-read guardrail at the boundary.",
      },
      {
        id: "clean", label: "Standardize", sub: "trim · upper · to_timestamp", x: X * 2, y: 0, kind: "silver", status: "verified",
        purpose: "Normalizes categorical text and parses timestamps.",
        input: "Bronze DataFrame",
        output: "Consistent values (e.g. ' upi ' → 'UPI')",
        tech: ["pyspark.sql.functions"],
        role: "Makes grouping and joins reliable.",
      },
      {
        id: "validate", label: "Validate", sub: "isNotNull filters · dedupe", x: X * 2, y: 110, kind: "silver", status: "verified",
        purpose: "Removes records missing required fields and duplicate keys.",
        input: "Standardized DataFrame",
        output: "Silver DataFrame",
        tech: ["PySpark"],
        role: "Quality gate before data is trusted.",
      },
      {
        id: "agg", label: "Aggregate", sub: "groupBy · count · sum", x: X * 3, y: 40, kind: "gold", status: "verified",
        purpose: "Computes payment totals by method and status.",
        input: "Silver DataFrame",
        output: "Gold payment_summary",
        tech: ["PySpark"],
        role: "Produces business metrics.",
      },
      {
        id: "write", label: "Write", sub: "Parquet / Delta", x: X * 4, y: 40, kind: "storage", status: "verified",
        purpose: "Persists results (append for streams, overwrite for batch layers).",
        input: "Transformed DataFrame",
        output: "Layer datasets on disk / Delta tables",
        tech: ["Parquet", "Delta Lake"],
        role: "Makes each layer durable and re-readable.",
      },
    ],
    edges: [
      { from: "read", to: "schema" },
      { from: "schema", to: "clean" },
      { from: "clean", to: "validate" },
      { from: "validate", to: "agg" },
      { from: "agg", to: "write" },
    ],
  },
  {
    id: "medallion",
    title: "Databricks Medallion Architecture",
    description: "Bronze, Silver and Gold layers in the dataengineering Unity Catalog.",
    projectSlug: "ecommerce-data-engineering-platform",
    nodes: [
      {
        id: "raw", label: "Kafka events", sub: "source", x: 0, y: 60, kind: "stream", status: "verified",
        purpose: "Incoming raw payment events.",
        input: "Producer output",
        output: "Event stream",
        tech: ["Apache Kafka"],
        role: "Feeds the Bronze layer.",
      },
      {
        id: "bronze", label: "Bronze", sub: "dataengineering.bronze", x: X, y: 60, kind: "bronze", status: "verified",
        purpose: "Raw data, stored as received with a schema applied.",
        input: "Kafka events",
        output: "Append-only raw tables",
        tech: ["Delta Lake", "PySpark"],
        role: "Immutable history — anything downstream can be rebuilt from here.",
      },
      {
        id: "silver", label: "Silver", sub: "dataengineering.silver", x: X * 2, y: 60, kind: "silver", status: "verified",
        purpose: "Cleaned, validated, standardized and deduplicated data.",
        input: "Bronze tables",
        output: "Trusted entity tables",
        tech: ["Delta Lake", "PySpark"],
        role: "Single trusted version of each entity.",
      },
      {
        id: "gold", label: "Gold", sub: "dataengineering.gold", x: X * 3, y: 60, kind: "gold", status: "verified",
        purpose: "Business-ready aggregates such as gold_payment_analytics and gold_daily_revenue.",
        input: "Silver tables",
        output: "Analytics tables",
        tech: ["Delta Lake", "Databricks SQL"],
        role: "What dashboards and APIs read.",
      },
      {
        id: "bi", label: "Consumers", sub: "API · dashboard · SQL", x: X * 4, y: 60, kind: "ui", status: "verified",
        purpose: "Payment summaries, method analysis and daily trends.",
        input: "Gold tables",
        output: "Insights",
        tech: ["FastAPI", "React", "Databricks SQL"],
        role: "Business value delivered.",
      },
    ],
    edges: [
      { from: "raw", to: "bronze", label: "ingest" },
      { from: "bronze", to: "silver", label: "clean" },
      { from: "silver", to: "gold", label: "aggregate" },
      { from: "gold", to: "bi", label: "serve" },
    ],
  },
  {
    id: "postgres",
    title: "PostgreSQL Data Storage",
    description: "Relational schema behind the e-commerce platform (sql/schema.sql).",
    projectSlug: "ecommerce-data-engineering-platform",
    nodes: [
      {
        id: "customers", label: "customers", sub: "ix: email, segment", x: 0, y: 0, kind: "storage", status: "verified",
        purpose: "Customer master data.", input: "Generator / loaders", output: "Rows referenced by orders, reviews, clickstream",
        tech: ["PostgreSQL"], role: "Dimension for customer analytics.",
      },
      {
        id: "orders", label: "orders", sub: "ix: customer_id, order_date, status", x: X, y: 0, kind: "storage", status: "verified",
        purpose: "Order headers.", input: "Generator / loaders", output: "Rows referenced by order_items and payments",
        tech: ["PostgreSQL"], role: "Central fact linking customers, items and payments.",
      },
      {
        id: "payments", label: "payments", sub: "ix: order_id, method, status, timestamp", x: X * 2, y: 0, kind: "storage", status: "verified",
        purpose: "Payment transactions.", input: "Payment generator", output: "Source for Kafka producer",
        tech: ["PostgreSQL"], role: "The table the streaming pipeline is built around.",
      },
      {
        id: "order_items", label: "order_items", sub: "ix: order_id, product_id", x: X, y: 130, kind: "storage", status: "verified",
        purpose: "Line items per order.", input: "Generator", output: "Joins orders ↔ products",
        tech: ["PostgreSQL"], role: "Bridge table for product-level revenue.",
      },
      {
        id: "products", label: "products", sub: "ix: category", x: X * 2, y: 130, kind: "storage", status: "verified",
        purpose: "Product catalog.", input: "Generator", output: "Referenced by items, inventory, reviews",
        tech: ["PostgreSQL"], role: "Dimension for product analytics.",
      },
      {
        id: "watermarks", label: "pipeline_watermarks", sub: "incremental loads", x: 0, y: 130, kind: "storage", status: "verified",
        purpose: "Tracks the last loaded timestamp per table.", input: "Loader runs", output: "Next incremental window",
        tech: ["PostgreSQL"], role: "Enables idempotent, incremental loading.",
      },
    ],
    edges: [
      { from: "customers", to: "orders", label: "1 : N" },
      { from: "orders", to: "payments", label: "1 : N" },
      { from: "orders", to: "order_items", label: "1 : N" },
      { from: "products", to: "order_items", label: "1 : N" },
      { from: "watermarks", to: "customers", dashed: true },
    ],
  },
  {
    id: "fastapi",
    title: "FastAPI Backend",
    description: "Layered FastAPI pattern: routers, Pydantic schemas and services are verified in the e-commerce platform backend; the SQLAlchemy/Alembic/PostgreSQL tier reflects the TRIO Platform (owner-reported).",
    projectSlug: "trio-platform",
    nodes: [
      {
        id: "client", label: "Client", sub: "dashboard / HTTP", x: 0, y: 60, kind: "ui", status: "verified",
        purpose: "Calls REST endpoints.", input: "User actions", output: "HTTP requests (JSON)",
        tech: ["React", "fetch"], role: "Consumer of the API.",
      },
      {
        id: "router", label: "FastAPI routers", sub: "path operations", x: X, y: 60, kind: "serve", status: "verified",
        purpose: "Maps HTTP verbs + paths to handler functions.", input: "HTTP request", output: "Validated call into service",
        tech: ["FastAPI", "Uvicorn"], role: "API surface and OpenAPI docs.",
      },
      {
        id: "schemas", label: "Pydantic schemas", sub: "request / response", x: X, y: 180, kind: "serve", status: "verified",
        purpose: "Validates payloads and serializes responses.", input: "Raw JSON", output: "Typed models",
        tech: ["Pydantic"], role: "Contract enforcement at the edge.",
      },
      {
        id: "service", label: "Service layer", sub: "business logic", x: X * 2, y: 60, kind: "compute", status: "verified",
        purpose: "Implements use-cases independent of HTTP.", input: "Typed inputs + DB session", output: "Domain results",
        tech: ["Python"], role: "Keeps routes thin and logic testable.",
      },
      {
        id: "orm", label: "SQLAlchemy session", sub: "commit / rollback", x: X * 3, y: 60, kind: "compute", status: "owner-reported",
        purpose: "Unit of work per request; rolls back on exceptions.", input: "ORM operations", output: "SQL statements in a transaction",
        tech: ["SQLAlchemy"], role: "Transaction handling.",
      },
      {
        id: "alembic", label: "Alembic", sub: "migrations", x: X * 3, y: 180, kind: "compute", status: "owner-reported",
        purpose: "Versioned schema migrations.", input: "ORM model changes", output: "Revision scripts applied with upgrade head",
        tech: ["Alembic"], role: "Keeps schemas consistent across environments.",
      },
      {
        id: "db", label: "PostgreSQL", sub: "persistence", x: X * 4, y: 60, kind: "storage", status: "owner-reported",
        purpose: "Durable relational storage.", input: "Transactions", output: "Query results",
        tech: ["PostgreSQL"], role: "System of record.",
      },
    ],
    edges: [
      { from: "client", to: "router", label: "HTTP" },
      { from: "router", to: "schemas", dashed: true },
      { from: "router", to: "service", label: "Depends()" },
      { from: "service", to: "orm" },
      { from: "orm", to: "db", label: "SQL" },
      { from: "alembic", to: "db", dashed: true, label: "migrate" },
    ],
  },
  {
    id: "trbank",
    title: "TR Bank Application",
    description: "Flask request flow and the three-tier database fallback.",
    projectSlug: "tr-bank",
    nodes: [
      {
        id: "ui", label: "Browser UI", sub: "templates + JS", x: 0, y: 60, kind: "ui", status: "verified",
        purpose: "Dashboard, transfer, deposit (QR), history and admin pages.", input: "User actions", output: "Form posts / fetch calls",
        tech: ["HTML", "CSS", "JavaScript"], role: "Fintech-style front end.",
      },
      {
        id: "routes", label: "Flask blueprints", sub: "auth · user · transaction · admin · api", x: X, y: 60, kind: "serve", status: "verified",
        purpose: "Handles requests, sessions and access control.", input: "HTTP requests", output: "Service calls / rendered pages",
        tech: ["Flask"], role: "Controller layer.",
      },
      {
        id: "services", label: "Services", sub: "user_service · transaction_service", x: X * 2, y: 60, kind: "compute", status: "verified",
        purpose: "Balance checks, transfers, deposits and loans.", input: "Validated requests", output: "DB operations",
        tech: ["Python"], role: "Business rules for money movement.",
      },
      {
        id: "dbal", label: "DB abstraction", sub: "models/database.py", x: X * 3, y: 60, kind: "compute", status: "verified",
        purpose: "Chooses a backend at startup and auto-creates tables.", input: "Env config", output: "Connection",
        tech: ["Python"], role: "Resilience via fallback.",
      },
      {
        id: "mysql", label: "MySQL", sub: "primary", x: X * 4, y: 0, kind: "storage", status: "verified",
        purpose: "Primary database.", input: "SQL", output: "Rows", tech: ["MySQL"], role: "Preferred store.",
      },
      {
        id: "supabase", label: "Supabase", sub: "secondary (PostgreSQL)", x: X * 4, y: 100, kind: "storage", status: "verified",
        purpose: "Cloud PostgreSQL fallback.", input: "SQL", output: "Rows", tech: ["Supabase", "PostgreSQL"], role: "Secondary store.",
      },
      {
        id: "sqlite", label: "SQLite", sub: "local fallback", x: X * 4, y: 200, kind: "storage", status: "verified",
        purpose: "Zero-config local database.", input: "SQL", output: "Rows", tech: ["SQLite"], role: "Last-resort store.",
      },
    ],
    edges: [
      { from: "ui", to: "routes" },
      { from: "routes", to: "services" },
      { from: "services", to: "dbal" },
      { from: "dbal", to: "mysql", label: "1" },
      { from: "dbal", to: "supabase", label: "2", dashed: true },
      { from: "dbal", to: "sqlite", label: "3", dashed: true },
    ],
  },
  {
    id: "parkinsons",
    title: "Parkinson's MRI Classification",
    description: "Training and validation workflow (educational ML project).",
    projectSlug: "parkinsons-mri-classification",
    nodes: [
      {
        id: "mri", label: "MRI images", sub: "labelled scans", x: 0, y: 40, kind: "source", status: "owner-reported",
        purpose: "Input image dataset.", input: "Image files + labels", output: "Image arrays", tech: ["NumPy", "Pandas"], role: "Training data.",
      },
      {
        id: "prep", label: "Preprocessing", sub: "resize · normalize", x: X, y: 40, kind: "compute", status: "owner-reported",
        purpose: "Prepares images for the backbone.", input: "Raw images", output: "Model-ready tensors", tech: ["TensorFlow"], role: "Consistent inputs.",
      },
      {
        id: "cv", label: "StratifiedGroupKFold", sub: "leakage-aware splits", x: X * 2, y: 40, kind: "compute", status: "owner-reported",
        purpose: "Keeps a subject's images within one fold.", input: "Samples + groups + labels", output: "Train/val folds", tech: ["Scikit-learn"], role: "Honest validation.",
      },
      {
        id: "model", label: "EfficientNetB0", sub: "transfer learning", x: X * 3, y: 40, kind: "ml", status: "owner-reported",
        purpose: "Feature extractor + classification head.", input: "Tensors", output: "Class probabilities", tech: ["Keras", "TensorFlow"], role: "The classifier.",
      },
      {
        id: "eval", label: "Evaluation", sub: "metrics · plots", x: X * 4, y: 40, kind: "ui", status: "owner-reported",
        purpose: "Measures fold performance and visualizes results.", input: "Predictions", output: "Reports & charts", tech: ["Scikit-learn", "Matplotlib"], role: "Model assessment.",
      },
    ],
    edges: [
      { from: "mri", to: "prep" },
      { from: "prep", to: "cv" },
      { from: "cv", to: "model", label: "per fold" },
      { from: "model", to: "eval" },
    ],
  },
  {
    id: "farmhub",
    title: "FarmHub",
    description: "Marketplace workflows and authentication data flow.",
    projectSlug: "farmhub",
    nodes: [
      {
        id: "customer", label: "Customer pages", sub: "categories · cart · checkout", x: 0, y: 0, kind: "ui", status: "verified",
        purpose: "Browsing, cart and order tracking.", input: "Customer actions", output: "Orders", tech: ["HTML", "CSS", "JavaScript"], role: "Buyer workflow.",
      },
      {
        id: "farmer", label: "Farmer pages", sub: "products · orders · sales", x: 0, y: 140, kind: "ui", status: "verified",
        purpose: "Product management and order handling.", input: "Farmer actions", output: "Product listings", tech: ["HTML", "CSS", "JavaScript"], role: "Seller workflow.",
      },
      {
        id: "auth", label: "Sign-up / Login", sub: "signup.js · login", x: X, y: 70, kind: "serve", status: "verified",
        purpose: "Creates and checks user accounts.", input: "Email + password", output: "Session in localStorage", tech: ["JavaScript"], role: "Identity — reviewed for security.",
      },
      {
        id: "firebase", label: "Firebase Realtime DB", sub: "/users", x: X * 2, y: 0, kind: "storage", status: "verified",
        purpose: "Stores user records.", input: "Sign-up payloads", output: "User lookups", tech: ["Firebase"], role: "Auth data store (finding: plain-text passwords).",
      },
      {
        id: "backend", label: "Node.js backend", sub: "models: user, product, order", x: X * 2, y: 140, kind: "compute", status: "verified",
        purpose: "Server-side models for products, orders and messages.", input: "API calls", output: "Persisted entities", tech: ["Node.js"], role: "Marketplace data.",
      },
    ],
    edges: [
      { from: "customer", to: "auth" },
      { from: "farmer", to: "auth" },
      { from: "auth", to: "firebase", label: "credentials" },
      { from: "auth", to: "backend", dashed: true },
    ],
  },
  {
    id: "mlp",
    title: "Neural Network (MLP)",
    description: "784 → 128 → 64 → 10 network implemented in NumPy.",
    projectSlug: "neural-network-playground",
    nodes: [
      {
        id: "in", label: "Input", sub: "784 (28×28)", x: 0, y: 40, kind: "source", status: "verified",
        purpose: "Flattened, normalized pixels.", input: "MNIST image", output: "Vector of 784 floats", tech: ["NumPy"], role: "Network input.",
      },
      {
        id: "h1", label: "Dense 128", sub: "ReLU", x: X, y: 40, kind: "ml", status: "verified",
        purpose: "First hidden layer.", input: "784 features", output: "128 activations", tech: ["NumPy"], role: "Feature learning.",
      },
      {
        id: "h2", label: "Dense 64", sub: "ReLU", x: X * 2, y: 40, kind: "ml", status: "verified",
        purpose: "Second hidden layer.", input: "128 activations", output: "64 activations", tech: ["NumPy"], role: "Higher-level features.",
      },
      {
        id: "out", label: "Dense 10", sub: "Softmax", x: X * 3, y: 40, kind: "ml", status: "verified",
        purpose: "Class probabilities for digits 0–9.", input: "64 activations", output: "10 probabilities", tech: ["NumPy"], role: "Prediction.",
      },
      {
        id: "loss", label: "Cross-entropy + SGD", sub: "backprop", x: X * 4, y: 40, kind: "compute", status: "verified",
        purpose: "Computes loss and updates weights via mini-batch SGD.", input: "Probabilities + labels", output: "Gradients / updated weights", tech: ["NumPy"], role: "Learning.",
      },
    ],
    edges: [
      { from: "in", to: "h1" },
      { from: "h1", to: "h2" },
      { from: "h2", to: "out" },
      { from: "out", to: "loss" },
      { from: "loss", to: "h1", dashed: true, label: "gradients" },
    ],
  },
];

/** Diagrams shown on the main /architecture explorer. */
export const coreArchitectureIds = ["ecommerce", "kafka", "pyspark", "medallion", "postgres", "fastapi"];

export function getArchitecture(id: string) {
  return architectures.find((a) => a.id === id);
}
