/**
 * Verified project metrics. Values come from committed repository artifacts.
 * Source: tr285/ecommerce-data-platform → data/quality/dq_report.json
 */

export const dqReport = {
  source: "https://github.com/tr285/ecommerce-data-platform/blob/HEAD/data/quality/dq_report.json",
  generatedAt: "2026-11-29",
  totalChecks: 35,
  passedChecks: 35,
  qualityScore: 100,
  byTable: [
    { table: "customers", checks: 4, passed: 4 },
    { table: "products", checks: 4, passed: 4 },
    { table: "orders", checks: 5, passed: 5 },
    { table: "order_items", checks: 3, passed: 3 },
    { table: "payments", checks: 6, passed: 6 },
    { table: "inventory", checks: 4, passed: 4 },
    { table: "reviews", checks: 5, passed: 5 },
    { table: "clickstream", checks: 4, passed: 4 },
  ],
  byRule: [
    { rule: "Schema validation", count: 8 },
    { rule: "Null check", count: 8 },
    { rule: "Duplicate key", count: 8 },
    { rule: "Freshness", count: 7 },
    { rule: "Referential integrity", count: 2 },
    { rule: "Business rules", count: 2 },
  ],
};

export const pipelineStages = [
  "Payment Data Generator",
  "PostgreSQL",
  "Apache Kafka",
  "PySpark Processing",
  "Databricks",
  "Bronze → Silver → Gold",
  "Analytics & Reporting",
];
