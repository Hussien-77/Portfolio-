import { Braces, ChartColumn, Database, FunctionSquare, Network, ScanSearch, ShieldCheck, Snowflake, Star, Table2, Waypoints, Workflow, Zap, type LucideIcon } from "lucide-react";
import { icons } from "@/lib/icons";

const concepts: Record<string, LucideIcon> = {
  "ETL / ELT": Workflow, "Data Pipelines": Waypoints, "Data Integration": Network, "Data Quality": ShieldCheck,
  "Data Warehousing": Database, "Dimensional Modeling": Table2, "Star Schema": Star, "Snowflake Schema": Snowflake,
  "OLTP / OLAP": ChartColumn, "REST APIs": Braces, "T-SQL": Database, SQL: Database, "Stored Procedures": FunctionSquare,
  "Window Functions": Table2, Indexes: Zap, DAX: FunctionSquare, "Surrogate Keys": Table2,
};

export function TechIcon({ name, colored = true, className = "size-8" }: { name: string; colored?: boolean; className?: string }) {
  const logo = icons[name];
  if (logo)
    return (
      <svg viewBox={logo.viewBox} className={className} aria-hidden style={{ fill: colored ? logo.color : "currentColor" }}>
        {logo.paths.map((d, i) => <path key={i} d={d} />)}
      </svg>
    );
  const Icon = concepts[name] ?? ScanSearch;
  return <Icon className={className} aria-hidden strokeWidth={1.5} />;
}
