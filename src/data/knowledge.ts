/**
 * Knowledge Hub articles — original educational explanations.
 * Code examples are illustrative teaching snippets, not production systems.
 */

export interface Article {
  slug: string;
  title: string;
  summary: string;
  category: "Foundations" | "Processing" | "Streaming" | "Storage" | "Quality";
  readMinutes: number;
  intro: string;
  explanation: { heading: string; body: string }[];
  diagram: { title: string; steps: string[] };
  code: { language: string; caption: string; code: string };
  practical: string[];
  related: string[]; // project slugs
}

export const articles: Article[] = [
  {
    slug: "what-is-data-engineering",
    title: "What is Data Engineering?",
    summary: "The discipline of building systems that move, store and prepare data so others can trust it.",
    category: "Foundations",
    readMinutes: 5,
    intro:
      "Every dashboard, ML model and business report depends on data arriving on time, in the right shape and with known quality. Data engineering is the work that makes that happen.",
    explanation: [
      {
        heading: "The core responsibilities",
        body: "Data engineers design ingestion (getting data in), storage (where and how it lives), transformation (turning raw records into useful tables) and serving (making results available to analysts, applications and models). Underneath all four sit orchestration, monitoring and data quality.",
      },
      {
        heading: "How it differs from data science",
        body: "Data scientists ask questions of data; data engineers make sure the data is there to ask questions of. The engineer's product is a reliable pipeline and well-modelled datasets rather than a single analysis.",
      },
      {
        heading: "What 'good' looks like",
        body: "Pipelines should be idempotent (safe to re-run), observable (you can see what happened), tested (bad data is caught early) and documented (others know what a column means).",
      },
    ],
    diagram: { title: "The data lifecycle", steps: ["Sources", "Ingestion", "Storage", "Transformation", "Serving", "Consumers"] },
    code: {
      language: "python",
      caption: "A minimal extract → transform → load in plain Python",
      code: `import csv, sqlite3

def extract(path):
    with open(path) as f:
        return list(csv.DictReader(f))

def transform(rows):
    return [
        {"id": int(r["id"]), "amount": round(float(r["amount"]), 2)}
        for r in rows if r.get("amount")
    ]

def load(rows, db="warehouse.db"):
    con = sqlite3.connect(db)
    con.execute("CREATE TABLE IF NOT EXISTS sales (id INTEGER PRIMARY KEY, amount REAL)")
    con.executemany("INSERT OR REPLACE INTO sales VALUES (:id, :amount)", rows)
    con.commit()

load(transform(extract("sales.csv")))`,
    },
    practical: [
      "Building a nightly job that copies orders from an application database into an analytics warehouse.",
      "Streaming payment events so fraud checks can run within seconds.",
      "Publishing a clean, documented 'customers' table that every team reuses.",
    ],
    related: ["ecommerce-data-engineering-platform"],
  },
  {
    slug: "etl-vs-elt",
    title: "ETL vs ELT",
    summary: "Transform before loading, or load first and transform inside the warehouse?",
    category: "Foundations",
    readMinutes: 4,
    intro:
      "ETL and ELT contain the same three letters in a different order — and that order changes where compute happens, who owns transformations and how easily you can reprocess history.",
    explanation: [
      {
        heading: "ETL — Extract, Transform, Load",
        body: "Data is transformed on a separate processing engine before it reaches the destination. This suits strict schemas, sensitive data that must be masked before landing, or destinations with limited compute.",
      },
      {
        heading: "ELT — Extract, Load, Transform",
        body: "Raw data is loaded first, then transformed with SQL or Spark inside a warehouse or lakehouse. Because raw data is preserved, you can rebuild downstream tables whenever logic changes.",
      },
      {
        heading: "Choosing between them",
        body: "Modern lakehouses lean toward ELT because storage is cheap and compute is elastic. The Medallion pattern is essentially ELT: land raw (Bronze), then refine (Silver, Gold).",
      },
    ],
    diagram: { title: "ETL vs ELT", steps: ["Extract", "Transform (ETL) / Load (ELT)", "Load (ETL) / Transform (ELT)", "Analytics"] },
    code: {
      language: "sql",
      caption: "ELT: transforming raw data inside the warehouse",
      code: `-- Raw data already loaded into raw.payments
CREATE OR REPLACE TABLE analytics.payments_clean AS
SELECT
  payment_id,
  UPPER(TRIM(payment_method))      AS payment_method,
  CAST(payment_amount AS DECIMAL(12,2)) AS amount,
  CAST(payment_timestamp AS TIMESTAMP)  AS paid_at
FROM raw.payments
WHERE payment_id IS NOT NULL;`,
    },
    practical: [
      "ETL: masking personal data in Python before writing to a shared database.",
      "ELT: loading raw Kafka events to Bronze and transforming with Spark SQL.",
    ],
    related: ["ecommerce-data-engineering-platform"],
  },
  {
    slug: "apache-spark",
    title: "Apache Spark",
    summary: "A distributed engine that processes large datasets in parallel across a cluster.",
    category: "Processing",
    readMinutes: 6,
    intro:
      "When data no longer fits comfortably on one machine, Spark splits it into partitions and processes them in parallel across executors, while giving you a familiar DataFrame API.",
    explanation: [
      {
        heading: "Driver, executors and partitions",
        body: "The driver plans the work; executors run tasks on partitions of data. More partitions means more parallelism — up to the number of available cores.",
      },
      {
        heading: "Lazy evaluation",
        body: "Transformations such as filter or select build a logical plan but don't execute. Only an action (count, write, show) triggers the Catalyst optimizer to produce and run a physical plan.",
      },
      {
        heading: "Shuffles",
        body: "Operations like groupBy and join may move data across the network so matching keys meet on the same executor. Shuffles are the most expensive part of most jobs, so reducing them is a key optimization.",
      },
    ],
    diagram: { title: "Spark execution", steps: ["Driver builds plan", "Catalyst optimizes", "Stages & tasks", "Executors process partitions", "Results written"] },
    code: {
      language: "python",
      caption: "Spark session and a lazy pipeline",
      code: `from pyspark.sql import SparkSession, functions as F

spark = SparkSession.builder.appName("demo").getOrCreate()

df = spark.read.option("header", True).csv("payments.csv")   # lazy
result = (df.filter(F.col("status") == "SUCCESS")              # lazy
            .groupBy("method")
            .agg(F.count("*").alias("payments")))

result.show()   # action — the job runs here`,
    },
    practical: [
      "Batch-processing millions of rows of historical transactions.",
      "Joining event data with reference tables at scale.",
    ],
    related: ["ecommerce-data-engineering-platform"],
  },
  {
    slug: "pyspark-transformations",
    title: "PySpark Transformations",
    summary: "Narrow vs wide transformations and the functions you'll use daily.",
    category: "Processing",
    readMinutes: 5,
    intro:
      "Most PySpark code is a chain of transformations. Knowing which ones are cheap (narrow) and which ones shuffle (wide) helps you write faster jobs.",
    explanation: [
      {
        heading: "Narrow transformations",
        body: "select, withColumn, filter and cast work within a single partition — no data movement. Chain as many as you like.",
      },
      {
        heading: "Wide transformations",
        body: "groupBy, join, distinct, dropDuplicates and orderBy need data from multiple partitions and trigger a shuffle.",
      },
      {
        heading: "Prefer built-in functions",
        body: "pyspark.sql.functions (trim, upper, to_timestamp, when) run inside the JVM and are optimized by Catalyst. Python UDFs serialize every row to Python and are usually much slower.",
      },
    ],
    diagram: { title: "A typical Silver job", steps: ["read", "withColumn (standardize)", "filter (nulls)", "dropDuplicates", "write"] },
    code: {
      language: "python",
      caption: "Standardize, validate and deduplicate",
      code: `from pyspark.sql import functions as F

silver = (bronze
    .withColumn("method", F.upper(F.trim("method")))
    .withColumn("paid_at", F.to_timestamp("paid_at"))
    .filter(F.col("payment_id").isNotNull() & F.col("amount").isNotNull())
    .dropDuplicates(["payment_id"]))`,
    },
    practical: ["Cleaning raw events into a Silver table.", "Building daily aggregates for a Gold table."],
    related: ["ecommerce-data-engineering-platform"],
  },
  {
    slug: "apache-kafka",
    title: "Apache Kafka",
    summary: "A distributed event log for streaming data between systems.",
    category: "Streaming",
    readMinutes: 5,
    intro:
      "Kafka stores events in durable, ordered, append-only logs called topics. Producers write to topics; any number of consumers read from them at their own pace.",
    explanation: [
      {
        heading: "Topics, partitions and offsets",
        body: "A topic is split into partitions for parallelism. Each message in a partition has an offset; consumers track the offsets they've processed so they can resume after a failure.",
      },
      {
        heading: "Consumer groups",
        body: "Consumers sharing a group id split a topic's partitions between them. Different groups each receive every message — so analytics and alerting can read the same stream independently.",
      },
      {
        heading: "Why it matters",
        body: "Kafka decouples systems: the payment service doesn't need to know who consumes its events, and consumers can be replayed from earlier offsets when logic changes.",
      },
    ],
    diagram: { title: "Kafka data flow", steps: ["Producer", "Topic (partitions)", "Offsets", "Consumer group", "Sink"] },
    code: {
      language: "python",
      caption: "Producing JSON events with kafka-python",
      code: `import json
from kafka import KafkaProducer

producer = KafkaProducer(
    bootstrap_servers="localhost:9092",
    value_serializer=lambda v: json.dumps(v).encode("utf-8"),
)

producer.send("payments", {"payment_id": 1, "method": "UPI", "amount": 499.0})
producer.flush()`,
    },
    practical: ["Streaming payment events into Spark.", "Fan-out of one event stream to several downstream services."],
    related: ["ecommerce-data-engineering-platform"],
  },
  {
    slug: "databricks",
    title: "Databricks",
    summary: "A managed lakehouse platform built around Apache Spark and Delta Lake.",
    category: "Processing",
    readMinutes: 4,
    intro:
      "Databricks combines managed Spark clusters, collaborative notebooks, job scheduling, SQL warehouses and governance in one platform.",
    explanation: [
      {
        heading: "Workspace and compute",
        body: "Notebooks and jobs run on clusters or serverless compute. You write PySpark or SQL; Databricks handles provisioning and scaling.",
      },
      {
        heading: "Unity Catalog",
        body: "Unity Catalog organizes data as catalog.schema.table and centralizes permissions and lineage — e.g. dataengineering.gold.gold_payment_analytics.",
      },
      {
        heading: "Delta by default",
        body: "Tables are stored in Delta Lake format, giving ACID transactions, schema enforcement and time travel on cloud object storage.",
      },
    ],
    diagram: { title: "Databricks lakehouse", steps: ["Cloud storage", "Delta tables", "Unity Catalog", "Spark / SQL compute", "Dashboards & APIs"] },
    code: {
      language: "sql",
      caption: "Creating Medallion schemas in Unity Catalog",
      code: `CREATE CATALOG IF NOT EXISTS dataengineering;
USE CATALOG dataengineering;

CREATE SCHEMA IF NOT EXISTS bronze;
CREATE SCHEMA IF NOT EXISTS silver;
CREATE SCHEMA IF NOT EXISTS gold;`,
    },
    practical: ["Hosting Bronze/Silver/Gold tables for an analytics platform.", "Scheduling PySpark jobs as Databricks Workflows."],
    related: ["ecommerce-data-engineering-platform"],
  },
  {
    slug: "delta-lake",
    title: "Delta Lake",
    summary: "An open table format that adds ACID transactions and time travel to data lakes.",
    category: "Storage",
    readMinutes: 5,
    intro:
      "Plain Parquet files can't safely handle concurrent writes, updates or deletes. Delta Lake adds a transaction log on top of Parquet to fix that.",
    explanation: [
      {
        heading: "The transaction log",
        body: "Every write appends a JSON commit to _delta_log. Readers use the log to see a consistent snapshot, which gives ACID guarantees.",
      },
      {
        heading: "MERGE (upserts)",
        body: "MERGE INTO updates matching rows and inserts new ones in a single atomic operation — essential for deduplication and slowly changing data.",
      },
      {
        heading: "Schema enforcement & time travel",
        body: "Writes with unexpected columns are rejected unless you opt into schema evolution. Earlier versions can be queried with VERSION AS OF for audits or rollbacks.",
      },
    ],
    diagram: { title: "Delta write", steps: ["DataFrame", "Parquet files", "_delta_log commit", "Consistent snapshot"] },
    code: {
      language: "sql",
      caption: "Idempotent upsert with MERGE",
      code: `MERGE INTO silver.payments AS t
USING staging_payments AS s
ON t.payment_id = s.payment_id
WHEN MATCHED THEN UPDATE SET *
WHEN NOT MATCHED THEN INSERT *;`,
    },
    practical: ["Re-running a Silver job without creating duplicates.", "Auditing what a Gold table looked like last week."],
    related: ["ecommerce-data-engineering-platform"],
  },
  {
    slug: "medallion-architecture",
    title: "Medallion Architecture",
    summary: "Organizing a lakehouse into Bronze (raw), Silver (clean) and Gold (business) layers.",
    category: "Storage",
    readMinutes: 5,
    intro:
      "The Medallion architecture improves data quality step by step. Each layer has a clear contract, so problems are easy to locate and fix.",
    explanation: [
      {
        heading: "Bronze — raw",
        body: "Data as it arrived, with minimal changes and ingestion metadata. It's the replayable source of truth.",
      },
      {
        heading: "Silver — cleaned & conformed",
        body: "Validated, standardized and deduplicated. Types are correct, required fields are present, and entities are consistent.",
      },
      {
        heading: "Gold — business-ready",
        body: "Aggregations and models shaped for specific use-cases: revenue by day, payments by method, customer lifetime value.",
      },
    ],
    diagram: { title: "Medallion layers", steps: ["Sources", "Bronze (raw)", "Silver (clean)", "Gold (aggregated)", "BI / ML / APIs"] },
    code: {
      language: "python",
      caption: "Gold aggregate from Silver",
      code: `from pyspark.sql import functions as F

gold_daily = (silver
    .groupBy(F.to_date("paid_at").alias("day"), "method")
    .agg(F.count("*").alias("payments"),
         F.round(F.sum("amount"), 2).alias("revenue")))`,
    },
    practical: [
      "Rebuilding Gold metrics after fixing a business rule — without re-ingesting.",
      "Giving analysts Gold tables while engineers debug in Bronze.",
    ],
    related: ["ecommerce-data-engineering-platform"],
  },
  {
    slug: "data-warehousing",
    title: "Data Warehousing",
    summary: "Modelling data for analytics with facts, dimensions and star schemas.",
    category: "Storage",
    readMinutes: 5,
    intro:
      "Operational databases are optimized for many small writes. Warehouses are optimized for large analytical reads — and they're modelled differently.",
    explanation: [
      {
        heading: "Facts and dimensions",
        body: "Fact tables record events with numeric measures (payments, order lines). Dimension tables describe context (customer, product, date).",
      },
      {
        heading: "Star schema",
        body: "A central fact table joined to surrounding dimensions keeps queries simple and fast.",
      },
      {
        heading: "OLTP vs OLAP",
        body: "OLTP (e.g. PostgreSQL behind an app) favours normalization and row-level operations. OLAP favours columnar storage, denormalization and scans.",
      },
    ],
    diagram: { title: "Star schema", steps: ["dim_customer", "dim_product", "fact_payments", "dim_date", "Reports"] },
    code: {
      language: "sql",
      caption: "Querying a star schema",
      code: `SELECT d.month, p.category, SUM(f.amount) AS revenue
FROM fact_payments f
JOIN dim_date d    ON f.date_key = d.date_key
JOIN dim_product p ON f.product_key = p.product_key
GROUP BY d.month, p.category
ORDER BY d.month;`,
    },
    practical: ["Monthly revenue by category.", "Customer segmentation reporting."],
    related: ["ecommerce-data-engineering-platform"],
  },
  {
    slug: "sql-optimization",
    title: "SQL Optimization",
    summary: "Indexes, query plans and habits that make SQL faster.",
    category: "Processing",
    readMinutes: 6,
    intro:
      "A slow query usually reads far more data than it needs. Optimization is about helping the database read less.",
    explanation: [
      {
        heading: "Read the plan",
        body: "EXPLAIN ANALYZE shows whether the database used an index scan or a sequential scan, and where time is spent.",
      },
      {
        heading: "Index what you filter and join on",
        body: "Columns in WHERE, JOIN and ORDER BY clauses are index candidates — e.g. payments(order_id), payments(payment_timestamp).",
      },
      {
        heading: "Write sargable predicates",
        body: "Wrapping an indexed column in a function (WHERE DATE(created_at) = …) prevents index use. Use a range instead.",
      },
    ],
    diagram: { title: "Optimization loop", steps: ["Identify slow query", "EXPLAIN ANALYZE", "Add index / rewrite", "Measure again"] },
    code: {
      language: "sql",
      caption: "Index + sargable range predicate",
      code: `CREATE INDEX IF NOT EXISTS ix_payments_timestamp
  ON payments (payment_timestamp);

-- Avoid: WHERE DATE(payment_timestamp) = '2026-01-15'
SELECT payment_method, COUNT(*)
FROM payments
WHERE payment_timestamp >= '2026-01-15'
  AND payment_timestamp <  '2026-01-16'
GROUP BY payment_method;`,
    },
    practical: ["Speeding up dashboard queries.", "Reducing load on a transactional database."],
    related: ["ecommerce-data-engineering-platform", "trio-platform"],
  },
  {
    slug: "batch-vs-streaming",
    title: "Batch vs Streaming",
    summary: "Processing data in scheduled chunks versus continuously as it arrives.",
    category: "Streaming",
    readMinutes: 4,
    intro: "The right choice depends on how fresh the data needs to be — and how much complexity you're willing to operate.",
    explanation: [
      {
        heading: "Batch",
        body: "Processes a bounded dataset on a schedule (hourly, nightly). Simple to reason about, easy to re-run, and usually cheaper.",
      },
      {
        heading: "Streaming",
        body: "Processes unbounded data continuously with low latency. Requires checkpointing, handling late data and exactly-once concerns.",
      },
      {
        heading: "Micro-batch",
        body: "Spark Structured Streaming processes small batches continuously, letting you use the same DataFrame API for both modes.",
      },
    ],
    diagram: { title: "Two processing modes", steps: ["Events", "Batch: store → schedule → process", "Streaming: process on arrival", "Tables"] },
    code: {
      language: "python",
      caption: "Same transformation, batch and streaming",
      code: `# Batch
spark.read.parquet("bronze/payments").filter("amount > 0") \\
     .write.mode("overwrite").parquet("silver/payments")

# Streaming
(spark.readStream.format("kafka")
     .option("subscribe", "payments").load()
     .writeStream.option("checkpointLocation", "ckpt/") \\
     .format("parquet").start("bronze/payments"))`,
    },
    practical: ["Nightly revenue reports (batch).", "Near-real-time payment monitoring (streaming)."],
    related: ["ecommerce-data-engineering-platform"],
  },
  {
    slug: "data-quality",
    title: "Data Quality",
    summary: "Catching bad data before it reaches dashboards and models.",
    category: "Quality",
    readMinutes: 5,
    intro: "A pipeline that runs successfully but produces wrong numbers is worse than one that fails loudly. Data quality checks make failures visible.",
    explanation: [
      {
        heading: "Common checks",
        body: "Schema (expected columns and types), completeness (no nulls in required fields), uniqueness (no duplicate keys), validity (amounts ≥ 0, ratings 1–5), referential integrity and freshness.",
      },
      {
        heading: "Quarantine, don't drop silently",
        body: "Failed rows should be written to a quarantine table with a reason so they can be investigated and replayed.",
      },
      {
        heading: "Measure it",
        body: "Track a quality score per run. A sudden drop is often the first sign of an upstream change.",
      },
    ],
    diagram: { title: "Validation gate", steps: ["Incoming rows", "Schema check", "Null check", "Duplicate check", "Valid → Silver / Invalid → Quarantine"] },
    code: {
      language: "python",
      caption: "Simple rule-based validation with pandas",
      code: `import pandas as pd

def validate(df: pd.DataFrame) -> dict:
    required = ["payment_id", "order_id", "amount"]
    return {
        "schema_ok": set(required).issubset(df.columns),
        "null_rows": int(df[required].isna().any(axis=1).sum()),
        "duplicate_ids": int(df["payment_id"].duplicated().sum()),
        "negative_amounts": int((df["amount"] < 0).sum()),
    }`,
    },
    practical: ["Blocking a Gold refresh when duplicates appear.", "Reporting a quality score alongside every pipeline run."],
    related: ["ecommerce-data-engineering-platform", "farmhub"],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
