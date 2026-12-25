/**
 * ALL SITE CONTENT LIVES HERE. Edit this file to update the portfolio.
 * Empty links ("") are rendered as disabled "soon" buttons.
 */
export const profile = {
  firstName: "Hussien",
  lastName: "Habeeb",
  fullName: "Hussien Hamdy Habeeb",
  title: "Junior Data Engineer",
  city: "Cairo",
  location: "Cairo, Egypt",
  timeZone: "Africa/Cairo",
  phone: "+201099291771",
  email: "hussienhabeeb7@gmail.com",
  links: { github: "", linkedin: "", x: "" },
};

export const about =
  "Electronic Engineering graduate (2026, Menoufia University, GPA 3.64/4.0) with a strong foundation in data engineering, SQL, Python and relational databases. Interested in data integration, ETL development and business intelligence.";

export const experienceSummary =
  "Data warehousing with OLTP/OLAP and star and snowflake modeling, data cleaning and validation with Python and SQL, and analytical dashboards in Power BI.";

export const experience = [
  {
    role: "Machine Learning Engineer Trainee",
    org: "Digital Egypt Pioneers Initiative (DEPI)",
    period: "Jun 2025 – Dec 2025",
    note: "180 hours of practical training in Python, data science, preprocessing and machine learning.",
  },
  {
    role: "Data Analysis & AI Intern",
    org: "Aitronix (Remote)",
    period: "Jan 2025 – Apr 2025",
    note: "Processed 10,000+ business records; automation cut preprocessing effort by 40%; model accuracy rose from 78% to 89%.",
  },
];

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  about: string[];
  tech: string[];
  status: "done" | "soon";
  demo: string;
  code: string;
  gradient: string;
};

// Add a project: add an entry here, then put cover.webp, 1.webp, 2.webp and
// preview.mp4 in public/images/projects/<slug>/
export const projects: Project[] = [
  {
    slug: "pharmacy-data-warehouse",
    name: "Pharmacy Data Warehouse",
    category: "Data Engineering",
    description: "A dimensional SQL Server warehouse with a star schema for pharmacy order reporting.",
    about: [
      "Designed a dimensional data model using fact and dimension tables, implementing a star schema for analytical reporting.",
      "The SQL Server structures include DimDate, DimPharmacy, DimOrderStatus and FactOrderSales, applying surrogate keys and dimensional modeling concepts.",
    ],
    tech: ["SQL Server", "T-SQL", "Data Warehousing", "Star Schema", "Surrogate Keys"],
    status: "done",
    demo: "",
    code: "",
    gradient: "from-[#ff7a18] via-[#e8356d] to-[#5b2be0]",
  },
  {
    slug: "etl-pipeline",
    name: "ETL Pipeline Practice",
    category: "Data Engineering · In progress",
    description: "Extracting CSV data, transforming it with Pandas and preparing it for SQL Server.",
    about: ["Currently studying and practicing ETL fundamentals, data validation and the Extract, Transform, Load lifecycle."],
    tech: ["Python", "Pandas", "SQL Server"],
    status: "soon",
    demo: "",
    code: "",
    gradient: "from-[#00c6a7] via-[#1e7bd8] to-[#3a1c9e]",
  },
  {
    slug: "power-bi-dashboards",
    name: "Power BI Dashboards",
    category: "Business Intelligence",
    description: "Interactive dashboards built on cleaned, modeled data with DAX measures.",
    about: [
      "Prepared, cleaned and transformed datasets for analytical reporting.",
      "Applied data modeling and DAX measures to develop interactive dashboards.",
    ],
    tech: ["Power BI", "DAX", "Python", "Pandas"],
    status: "done",
    demo: "",
    code: "",
    gradient: "from-[#ffd23f] via-[#ff6b35] to-[#b5179e]",
  },
  {
    slug: "brain-tumor-detection",
    name: "Brain Tumor Detection",
    category: "Data & ML Pipeline",
    description: "An image-processing pipeline that localizes brain tumors with YOLOv8m at 96.6% mAP@50.",
    about: ["Developed an image-processing pipeline for brain tumor localization using YOLOv8m, achieving 96.6% mAP@50."],
    tech: ["Python", "PyTorch", "YOLOv8"],
    status: "done",
    demo: "",
    code: "",
    gradient: "from-[#4cc9f0] via-[#7209b7] to-[#f72585]",
  },
];

export const stack: Record<string, string[]> = {
  "Data Engineering": ["ETL / ELT", "Data Pipelines", "Data Integration", "Data Quality", "Data Warehousing", "Dimensional Modeling", "Star Schema", "Snowflake Schema", "OLTP / OLAP"],
  Backend: ["Python", "FastAPI", "REST APIs", "C++"],
  "Database & Storage": ["SQL Server", "T-SQL", "MySQL", "SQL", "Stored Procedures", "Window Functions", "Indexes"],
  Tools: ["Git", "GitHub", "Linux", "Docker", "VS Code", "Power BI"],
  "Frameworks & Libraries": ["Pandas", "NumPy", "DAX", "PyTorch", "YOLOv8"],
};

export const process = [
  { title: "Requirements & Planning", text: "Understand the business questions, the data sources, their grain and the rules the data must pass." },
  { title: "UI Implementation", text: "Turn the answers into clear Power BI views with a model and DAX measures people can trust." },
  { title: "Data & State Integration", text: "Extract, transform and load with Python and SQL into fact and dimension tables." },
  { title: "Performance & Accessibility", text: "Validate data quality, index what is queried often and keep reports easy to read." },
];
