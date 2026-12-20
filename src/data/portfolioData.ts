import type { Language } from "@/context/LanguageContext";

export interface LocalizedText {
  en: string;
  de: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  tag: LocalizedText;
}

export interface ArchitectureNode {
  id: string;
  stage: LocalizedText;
  label: string;
  detail: LocalizedText;
  layer: "source" | "ingest" | "warehouse" | "serve";
}

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface CaseStudySectionData {
  businessProblem: LocalizedText;
  projectObjective: LocalizedText;
  dataset: LocalizedText;
  systemArchitecture: LocalizedText;
  implementation: LocalizedText[];
  modelEvaluation?: LocalizedText;
  keyFindings: LocalizedText[];
  limitations: LocalizedText[];
  lessonsLearned: LocalizedText[];
}

export type ProjectFilterTag =
  | "All Projects"
  | "Data Analytics"
  | "Data Engineering"
  | "Machine Learning"
  | "Applied AI"
  | "Business Intelligence"
  | "Research";

export interface FeaturedProject {
  id: string;
  slug: string;
  eyebrow: LocalizedText;
  name: string;
  title: LocalizedText;
  summary: LocalizedText;
  disclaimer?: LocalizedText;
  highlightNote?: LocalizedText;
  categories: Exclude<ProjectFilterTag, "All Projects">[];
  metrics: ProjectMetric[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshots: ProjectScreenshot[];
  architectureNodes?: ArchitectureNode[];
  caseStudy: CaseStudySectionData;
}

export interface AdditionalProject {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  categories: Exclude<ProjectFilterTag, "All Projects">[];
  metricBadge?: LocalizedText;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshots?: ProjectScreenshot[];
  highlights: LocalizedText[];
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  iconKey: "code" | "analytics" | "engineering" | "ml" | "mlops";
  skills: string[];
}

export interface MetricItem {
  id: string;
  value: number;
  suffix?: string;
  label: LocalizedText;
  context: LocalizedText;
}

export interface EducationEntry {
  id: string;
  degree: LocalizedText;
  institution: string;
  location: LocalizedText;
  period: string;
  detail: LocalizedText;
  highlight?: LocalizedText;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  credentialUrl: string | null;
  skills: string[];
}

export interface CVOption {
  id: "analyst" | "engineer" | "scientist";
  title: LocalizedText;
  focus: LocalizedText;
  expectedFilename: string;
  pdfUrl: string | null;
}

export const personalInfo = {
  name: "Mamidala Adarsh",
  firstName: "Adarsh",
  monogram: "MA",
  location: "Berlin, Germany",
  email: "mamidalaadarsh868@gmail.com",
  github: "https://github.com/Adarsh8688",
  linkedin: "https://www.linkedin.com/in/mamidala-adarsh-1519a62a2/",
  portrait: {
    main: "/images/adarsh-portrait.webp",
    headshot: "/images/adarsh-headshot.webp",
  },
  languages: [
    {
      name: { en: "English", de: "Englisch" },
      level: { en: "Fluent", de: "Fließend" },
    },
    {
      name: { en: "German", de: "Deutsch" },
      level: { en: "Elementary (A1–A2)", de: "Grundkenntnisse (A1–A2)" },
    },
  ],
  availability: {
    status: { en: "Immediate", de: "Sofort verfügbar" },
    workAuth: {
      en: "Authorized to work in Germany",
      de: "Arbeitsberechtigt in Deutschland",
    },
  },
};

export const projectMetricsStrip: MetricItem[] = [
  {
    id: "projects",
    value: 7,
    label: { en: "Portfolio Projects", de: "Portfolio-Projekte" },
    context: {
      en: "3 flagship case studies & 4 applied projects",
      de: "3 Leitprojekte & 4 angewandte Projekte",
    },
  },
  {
    id: "edh-records",
    value: 120000,
    label: {
      en: "Synthetic Records Benchmarked",
      de: "Synthetische Datensätze getestet",
    },
    context: {
      en: "EnterpriseDataHub · PostgreSQL 16.15",
      de: "EnterpriseDataHub · PostgreSQL 16.15",
    },
  },
  {
    id: "smartsupply-items",
    value: 180519,
    label: {
      en: "Order Items Analyzed",
      de: "Analysierte Bestellpositionen",
    },
    context: {
      en: "SmartSupply DE · DataCo benchmark",
      de: "SmartSupply DE · DataCo-Referenzdatensatz",
    },
  },
  {
    id: "vibration-readings",
    value: 28560,
    label: {
      en: "Vibration Readings",
      de: "Schwingungsmesswerte",
    },
    context: {
      en: "IndustrialPredict AI · IMS Bearings",
      de: "IndustrialPredict AI · IMS-Lagerdaten",
    },
  },
  {
    id: "mlflow-runs",
    value: 222,
    label: {
      en: "MLflow Experiment Runs",
      de: "MLflow-Experimentläufe",
    },
    context: {
      en: "SmartSupply DE · Logged ML tracking",
      de: "SmartSupply DE · Dokumentiertes Tracking",
    },
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "programming-db",
    iconKey: "code",
    title: {
      en: "Programming & Databases",
      de: "Programmierung & Datenbanken",
    },
    description: {
      en: "Core languages and relational storage powering ETL pipelines, analytics models and APIs.",
      de: "Kernsprachen und relationale Datenbanken für ETL-Pipelines, Analysemodelle und APIs.",
    },
    skills: ["Python", "SQL", "PostgreSQL"],
  },
  {
    id: "analytics-viz",
    iconKey: "analytics",
    title: {
      en: "Data Analytics & Visualization",
      de: "Datenanalyse & Visualisierung",
    },
    description: {
      en: "Exploratory analysis, statistical summaries and executive-ready reporting interfaces.",
      de: "Explorative Analyse, statistische Auswertungen und entscheidungsorientierte Dashboards.",
    },
    skills: [
      "Power BI",
      "Excel",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Streamlit",
    ],
  },
  {
    id: "data-engineering",
    iconKey: "engineering",
    title: {
      en: "Data Engineering",
      de: "Data Engineering",
    },
    description: {
      en: "Automated ingestion, dimensional warehousing, dbt transformations and data quality gates.",
      de: "Automatisierte Datenintegration, Data Warehousing, dbt-Transformationen und Datenqualität.",
    },
    skills: [
      "Apache Airflow",
      "dbt",
      "ETL / ELT",
      "Data Warehousing",
      "Data Modeling",
      "Data Quality",
    ],
  },
  {
    id: "ml-ai",
    iconKey: "ml",
    title: {
      en: "Machine Learning & AI",
      de: "Machine Learning & KI",
    },
    description: {
      en: "Predictive modeling, explainability, graph neural networks and constrained AI assistants.",
      de: "Prädiktive Modellierung, Erklärbarkeit, Graph Neural Networks und kontrollierte KI-Assistenten.",
    },
    skills: [
      "Scikit-learn",
      "LightGBM",
      "SHAP",
      "Predictive Analytics",
      "Time Series Forecasting",
      "Deep Learning",
      "Graph Neural Networks",
      "LangGraph",
    ],
  },
  {
    id: "deployment-mlops",
    iconKey: "mlops",
    title: {
      en: "Deployment & MLOps",
      de: "Deployment & MLOps",
    },
    description: {
      en: "Reproducible packaging, experiment tracking, model APIs and automated CI checks.",
      de: "Reproduzierbare Containerisierung, Experiment-Tracking, Modell-APIs und automatisierte CI-Prüfungen.",
    },
    skills: [
      "FastAPI",
      "Docker",
      "MLflow",
      "Git",
      "GitHub Actions",
      "CI/CD",
    ],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: "enterprise-data-hub",
    slug: "enterprisedatahub",
    eyebrow: {
      en: "Case Study 01 · Data Engineering & BI",
      de: "Fallstudie 01 · Data Engineering & BI",
    },
    name: "EnterpriseDataHub",
    title: {
      en: "Enterprise Data Engineering, Analytics & AI Platform",
      de: "Enterprise-Plattform für Data Engineering, Analytics & KI",
    },
    summary: {
      en: "Developed an end-to-end data platform integrating sales, CRM and inventory data into a centralized PostgreSQL warehouse. Automated data pipelines using Apache Airflow and dbt, created Power BI and Streamlit dashboards and implemented a bilingual AI assistant supporting English and German.",
      de: "Entwicklung einer End-to-End-Datenplattform zur Integration von Vertriebs-, CRM- und Bestandsdaten in ein zentrales PostgreSQL-Warehouse. Automatisierte Pipelines mit Apache Airflow und dbt, Dashboards in Power BI und Streamlit sowie ein zweisprachiger KI-Assistent auf Englisch und Deutsch.",
    },
    disclaimer: {
      en: "Simulated German distributor dataset (synthetic benchmark & reproducible sample fixture).",
      de: "Simulierter deutscher Großhandelsdatensatz (synthetischer Benchmark & reproduzierbares Beispiel).",
    },
    categories: ["Data Engineering", "Business Intelligence", "Applied AI", "Data Analytics"],
    metrics: [
      {
        value: "120,000",
        label: {
          en: "Synthetic records benchmarked",
          de: "Synthetische Datensätze getestet",
        },
      },
      {
        value: "0",
        label: {
          en: "Reconciliation mismatches (90 queries)",
          de: "Abstimmungsfehler (90 Abfragen)",
        },
      },
      {
        value: "84 ms",
        label: {
          en: "Median PostgreSQL query latency",
          de: "Mediane PostgreSQL-Latenz",
        },
      },
    ],
    technologies: [
      "Python",
      "SQL",
      "PostgreSQL",
      "Apache Airflow",
      "dbt",
      "FastAPI",
      "Power BI",
      "Streamlit",
      "LangGraph",
      "Docker",
    ],
    githubUrl: "https://github.com/Adarsh8688/EnterpriseDataHub",
    screenshots: [
      {
        src: "/images/projects/edh/powerbi-overview.webp",
        alt: {
          en: "EnterpriseDataHub Power BI Executive Overview dashboard showing revenue, regions, top products, and warehouse stock",
          de: "EnterpriseDataHub Power BI Executive Overview mit Umsatz, Regionen, Top-Produkten und Lagerbestand",
        },
        caption: {
          en: "Power BI Executive Overview — Revenue trend, regional ranking, top products & warehouse stock",
          de: "Power BI Executive Overview — Umsatztrend, Regionenranking, Top-Produkte & Lagerbestand",
        },
        tag: { en: "Power BI", de: "Power BI" },
      },
      {
        src: "/images/projects/edh/analyst-en.webp",
        alt: {
          en: "Ask DataHub bilingual AI SQL assistant answering total revenue question in English",
          de: "Ask DataHub zweisprachiger KI-SQL-Assistent beantwortet Umsatzfrage auf Englisch",
        },
        caption: {
          en: "Ask DataHub AI Assistant (EN) — LangGraph routing with SQLGlot read-only validation",
          de: "Ask DataHub KI-Assistent (EN) — LangGraph-Routing mit SQLGlot-Schreibschutzprüfung",
        },
        tag: { en: "AI Assistant", de: "KI-Assistent" },
      },
      {
        src: "/images/projects/edh/airflow.webp",
        alt: {
          en: "Apache Airflow DAG edh_ingest showing six successful tasks in sequence",
          de: "Apache Airflow DAG edh_ingest mit sechs erfolgreichen Aufgaben",
        },
        caption: {
          en: "Apache Airflow Pipeline — Six-task edh_ingest workflow with loaders, quality gate & dbt",
          de: "Apache Airflow Pipeline — Sechsstufiger edh_ingest-Workflow mit Loadern, Quality Gate & dbt",
        },
        tag: { en: "Airflow", de: "Airflow" },
      },
      {
        src: "/images/projects/edh/streamlit-overview.webp",
        alt: {
          en: "EnterpriseDataHub Streamlit executive overview dashboard",
          de: "EnterpriseDataHub Streamlit Executive Overview Dashboard",
        },
        caption: {
          en: "Streamlit Dashboard — Internal FastAPI-backed reporting view for sales & inventory",
          de: "Streamlit-Dashboard — FastAPI-gestützte Berichtsansicht für Vertrieb & Bestand",
        },
        tag: { en: "Streamlit", de: "Streamlit" },
      },
      {
        src: "/images/projects/edh/analyst-de.webp",
        alt: {
          en: "Ask DataHub AI Assistant answering regional revenue ranking in German",
          de: "Ask DataHub KI-Assistent beantwortet regionales Umsatzranking auf Deutsch",
        },
        caption: {
          en: "Ask DataHub AI Assistant (DE) — Regional ranking query in German with language selector",
          de: "Ask DataHub KI-Assistent (DE) — Regionale Ranking-Abfrage auf Deutsch mit Sprachwahl",
        },
        tag: { en: "German AI", de: "KI (DE)" },
      },
      {
        src: "/images/projects/edh/powerbi-sales.webp",
        alt: {
          en: "EnterpriseDataHub Power BI Sales Performance page",
          de: "EnterpriseDataHub Power BI Vertriebsleistungsseite",
        },
        caption: {
          en: "Power BI Sales Performance — Regional sales and customer breakdowns",
          de: "Power BI Vertriebsleistung — Regionale Umsätze und Kundenauswertungen",
        },
        tag: { en: "Power BI", de: "Power BI" },
      },
      {
        src: "/images/projects/edh/powerbi-inventory.webp",
        alt: {
          en: "EnterpriseDataHub Power BI Inventory and Warehouse Analytics page",
          de: "EnterpriseDataHub Power BI Lager- und Bestandsanalyse",
        },
        caption: {
          en: "Power BI Inventory Analytics — Latest snapshot balance across Berlin & Hamburg",
          de: "Power BI Bestandsanalyse — Aktueller Snapshot-Bestand für Berlin & Hamburg",
        },
        tag: { en: "Power BI", de: "Power BI" },
      },
    ],
    architectureNodes: [
      {
        id: "sources",
        stage: { en: "01 · Sources", de: "01 · Quellen" },
        label: "ERP CSV · CRM API · Excel",
        detail: {
          en: "ERP invoice lines (CSV), paginated CRM REST API events, and warehouse inventory Excel snapshots from Berlin & Hamburg.",
          de: "ERP-Rechnungspositionen (CSV), paginierte CRM-REST-API-Ereignisse und Excel-Lagerbestände aus Berlin & Hamburg.",
        },
        layer: "source",
      },
      {
        id: "airflow",
        stage: { en: "02 · Orchestration", de: "02 · Orchestrierung" },
        label: "Apache Airflow",
        detail: {
          en: "Runs three Python loaders with replay handling and run tracking before executing validation checks and dbt builds.",
          de: "Führt drei Python-Loader mit Replay-Handling und Protokollierung aus, bevor Validierung und dbt-Builds starten.",
        },
        layer: "ingest",
      },
      {
        id: "bronze-gate",
        stage: { en: "03 · Raw & Quality", de: "03 · Raw & Qualität" },
        label: "Bronze + Quality Gate",
        detail: {
          en: "Preserves raw source records in Bronze schema, quarantines invalid records, and gates downstream builds on check results.",
          de: "Bewahrt Rohdaten im Bronze-Schema, isoliert fehlerhafte Datensätze und schützt nachgelagerte Builds durch Quality Gates.",
        },
        layer: "ingest",
      },
      {
        id: "dbt-gold",
        stage: { en: "04 · Warehouse", de: "04 · Warehouse" },
        label: "dbt Silver → Gold",
        detail: {
          en: "PostgreSQL dimensional warehouse: 4 dimensions, 2 facts, and 2 aggregate tables separating sales transactions from stock snapshots.",
          de: "Dimensionales PostgreSQL-Warehouse: 4 Dimensionen, 2 Faktentabellen und 2 Aggregattabellen trennen Transaktionen von Bestandssnapshots.",
        },
        layer: "warehouse",
      },
      {
        id: "serve",
        stage: { en: "05 · Consumption", de: "05 · Nutzung" },
        label: "Power BI · FastAPI · AI",
        detail: {
          en: "Power BI reads 8 Gold tables directly. Streamlit calls FastAPI services. LangGraph + SQLGlot query 2 restricted aggregate tables read-only.",
          de: "Power BI liest 8 Gold-Tabellen. Streamlit nutzt FastAPI. LangGraph + SQLGlot greifen schreibgeschützt auf 2 Aggregattabellen zu.",
        },
        layer: "serve",
      },
    ],
    caseStudy: {
      businessProblem: {
        en: "Operational data for sales, CRM activity and warehouse inventory lived in disconnected formats (ERP CSV exports, paginated REST APIs and Excel sheets), risking inconsistent KPIs and double-counted daily inventory balances.",
        de: "Betriebsdaten aus Vertrieb, CRM und Lager lagen in getrennten Formaten vor (ERP-CSV-Exporte, paginierte REST-APIs und Excel-Dateien), was zu inkonsistenten KPIs und doppelt gezählten Tagesbeständen führen konnte.",
      },
      projectObjective: {
        en: "Build one reproducible, governed PostgreSQL data warehouse with automated ingestion, quality checks, unified BI reporting and a safe bilingual (English/German) SQL analyst interface.",
        de: "Aufbau eines reproduzierbaren, kontrollierten PostgreSQL-Data-Warehouses mit automatisierter Beladung, Qualitätsprüfungen, einheitlichem BI-Reporting und einem sicheren zweisprachigen (EN/DE) SQL-Assistenten.",
      },
      dataset: {
        en: "Simulated German distributor dataset: reproducible sample fixture covering 4 sales days and 2 warehouse stock snapshots (Berlin & Hamburg, January 2026) totaling €24,905.36 across 4 invoices, plus a synthetic 120,000-line PostgreSQL 16.15 benchmark.",
        de: "Simulierter deutscher Großhandelsdatensatz: reproduzierbare Beispieldaten für 4 Verkaufstage und 2 Bestandssnapshots (Berlin & Hamburg, Januar 2026) über €24.905,36 aus 4 Rechnungen sowie ein synthetischer 120.000-Zeilen-Benchmark auf PostgreSQL 16.15.",
      },
      systemArchitecture: {
        en: "Three Python loaders orchestrated by Apache Airflow ingest into a Bronze PostgreSQL layer, pass through validation and quarantine, then dbt freshness checks, Silver staging and Gold dimensional models (4 dims, 2 facts, 2 aggregates) serve Power BI Desktop, FastAPI + Streamlit, and a restricted LangGraph AI analyst.",
        de: "Drei über Apache Airflow gesteuerte Python-Loader laden in die Bronze-Schicht von PostgreSQL, durchlaufen Validierung und Quarantäne, bevor dbt-Freshness-Checks, Silver-Staging und Gold-Modelle (4 Dim., 2 Fakten, 2 Aggregate) Power BI Desktop, FastAPI + Streamlit sowie den eingeschränkten LangGraph-KI-Assistenten versorgen.",
      },
      implementation: [
        {
          en: "Implemented replay-safe Python loaders for CSV invoices, paginated CRM REST endpoints and Excel warehouse snapshots.",
          de: "Implementierung wiederholbarer Python-Loader für CSV-Rechnungen, paginierte CRM-REST-Endpunkte und Excel-Lagerbestände.",
        },
        {
          en: "Separated sales transaction grain from inventory snapshot grain in Gold models to avoid double-counting carried-over stock.",
          de: "Trennung von Verkaufstransaktionen und Bestandssnapshots in den Gold-Modellen zur Vermeidung von Doppelzählungen.",
        },
        {
          en: "Added SQL reconciliation verification (`verify_gold.sql`) and role-based read-only access checks post-build.",
          de: "Integration von SQL-Abstimmungsprüfungen (`verify_gold.sql`) und rollenbasierten Schreibschutztests nach jedem Build.",
        },
        {
          en: "Built Ask DataHub AI using LangGraph routing to 5 reviewed reports and SQLGlot AST validation, refusing restricted prompts such as customer emails without hitting the database.",
          de: "Entwicklung von Ask DataHub AI mit LangGraph-Routing zu 5 geprüften Reports und SQLGlot-AST-Validierung; unzulässige Anfragen (z. B. Kunden-E-Mails) werden ohne Datenbankabfrage abgelehnt.",
        },
      ],
      modelEvaluation: {
        en: "PostgreSQL 16.15 local benchmark grouping 120,000 synthetic invoice lines by month and region achieved 84.065 ms median latency (113.944 ms p95) over 30 measured queries, with 0 reconciliation mismatches across all 90 queries (3 dataset sizes) vs. independent Python totals. A 50-question evaluation suite validates known EN/DE phrasing and refusals.",
        de: "Lokaler PostgreSQL-16.15-Benchmark über 120.000 synthetische Rechnungspositionen (Gruppierung nach Monat/Region): 84,065 ms Median-Latenz (113,944 ms p95) über 30 gemessene Abfragen, 0 Abstimmungsfehler über alle 90 Abfragen gegenüber unabhängigen Python-Summen. Eine 50-Fragen-Testsuite prüft bekannte EN/DE-Formulierungen und Ablehnungen.",
      },
      keyFindings: [
        {
          en: "West generated the highest sample revenue (€11,082.88 of €24,905.36 total).",
          de: "Region West erzielte den höchsten Beispielumsatz (€11.082,88 von €24.905,36).",
        },
        {
          en: "Available stock across Berlin and Hamburg decreased from 3,446 units (Jan 1) to 2,620 units (Jan 2), a drop of 826 units.",
          de: "Der verfügbare Bestand in Berlin und Hamburg sank von 3.446 Einheiten (1. Jan.) auf 2.620 Einheiten (2. Jan.) — ein Rückgang um 826 Einheiten.",
        },
        {
          en: "Query latency stayed under 85 ms at the median on 120,000 synthetic records (database execution only).",
          de: "Die Datenbank-Abfragelatenz blieb bei 120.000 synthetischen Datensätzen im Median unter 85 ms.",
        },
      ],
      limitations: [
        {
          en: "Uses synthetic and simulated sample data rather than live enterprise ERP/CRM systems.",
          de: "Basiert auf synthetischen und simulierten Beispieldaten statt produktiven ERP-/CRM-Systemen.",
        },
        {
          en: "Benchmark timings cover database execution only, excluding ingestion and dashboard rendering.",
          de: "Benchmark-Zeiten messen ausschließlich die Datenbankausführung ohne Ingestion und Dashboard-Rendering.",
        },
        {
          en: "The 50-question AI evaluation covers known phrasings and does not measure accuracy on unseen free-form questions.",
          de: "Die 50-Fragen-KI-Evaluation prüft bekannte Formulierungen und misst nicht die Genauigkeit auf unbekannten Freitextfragen.",
        },
      ],
      lessonsLearned: [
        {
          en: "Modeling transaction facts separately from semi-additive inventory snapshots prevents subtle BI aggregation errors early.",
          de: "Die strikte Trennung von Transaktionsfakten und semi-additiven Bestandssnapshots verhindert subtile BI-Aggregationsfehler.",
        },
        {
          en: "Restricting AI SQL assistants to reviewed aggregate tables plus AST validation keeps bilingual analytics safe and predictable.",
          de: "Die Beschränkung von KI-SQL-Assistenten auf geprüfte Aggregattabellen plus AST-Validierung erhöht Sicherheit und Vorhersagbarkeit.",
        },
      ],
    },
  },
  {
    id: "industrialpredict-ai",
    slug: "industrialpredict-ai",
    eyebrow: {
      en: "Case Study 02 · Predictive Maintenance",
      de: "Fallstudie 02 · Vorausschauende Instandhaltung",
    },
    name: "IndustrialPredict AI",
    title: {
      en: "Smart Factory & Predictive Maintenance",
      de: "Smart Factory & Vorausschauende Instandhaltung",
    },
    summary: {
      en: "Analyzed measured bearing vibration data to identify bearings that may require inspection and compared a simple RMS vibration threshold rule against logistic regression across three held-out IMS bearing experiments.",
      de: "Analyse gemessener Lagerschwingungsdaten zur Priorisierung von Inspektionen sowie Vergleich eines RMS-Schwellenwerts mit logistischer Regression über drei IMS-Lagerexperimente.",
    },
    highlightNote: {
      en: "Inspection Workload Trade-Off: Both methods flagged 3 of 4 documented defects, but the RMS rule triggered only 62 alert episodes vs. 1,208 for logistic regression — 1,146 fewer alert episodes for the same defect coverage.",
      de: "Abwägung Inspektionsaufwand: Beide Methoden erkannten 3 von 4 dokumentierten Defekten, der RMS-Schwellenwert erzeugte jedoch nur 62 Alarmepisoden gegenüber 1.208 bei logistischer Regression — 1.146 weniger Alarmepisoden bei gleicher Fehlerabdeckung.",
    },
    disclaimer: {
      en: "Historical benchmark evaluation using NASA/University of Cincinnati IMS Bearings data. Not deployed in production; no proven industrial cost savings claimed.",
      de: "Historische Benchmark-Auswertung auf Basis der NASA-/IMS-Lagerdaten. Kein produktiver Einsatz; keine nachgewiesenen industriellen Einsparungen beansprucht.",
    },
    categories: ["Machine Learning", "Data Analytics", "Business Intelligence"],
    metrics: [
      {
        value: "28,560",
        label: {
          en: "Vibration readings scored",
          de: "Bewertete Schwingungsmesswerte",
        },
      },
      {
        value: "3 / 4",
        label: {
          en: "Documented defects flagged (both)",
          de: "Erkannte Defekte (beide Methoden)",
        },
      },
      {
        value: "62 vs 1,208",
        label: {
          en: "Alert episodes (RMS vs LogReg)",
          de: "Alarmepisoden (RMS vs. LogReg)",
        },
      },
    ],
    technologies: [
      "Python",
      "SQL",
      "PostgreSQL",
      "Scikit-learn",
      "FastAPI",
      "Streamlit",
      "Power BI",
      "Docker",
    ],
    githubUrl: "https://github.com/Adarsh8688/industrialpredict-ai",
    screenshots: [
      {
        src: "/images/projects/industrialpredict/powerbi-overview.webp",
        alt: {
          en: "IndustrialPredict AI Power BI Executive Overview showing bearing alerts and vibration trends",
          de: "IndustrialPredict AI Power BI Executive Overview mit Lagerwarnungen und Vibrationstrends",
        },
        caption: {
          en: "Power BI Executive Overview — Scored readings, alert episodes & vibration trend vs. threshold",
          de: "Power BI Executive Overview — Messwerte, Alarmepisoden & Vibrationstrend vs. Schwellenwert",
        },
        tag: { en: "Power BI", de: "Power BI" },
      },
      {
        src: "/images/projects/industrialpredict/powerbi-diagnostics.webp",
        alt: {
          en: "IndustrialPredict AI Power BI Bearing Diagnostics page",
          de: "IndustrialPredict AI Power BI Lagerdiagnose",
        },
        caption: {
          en: "Power BI Bearing Diagnostics — Run-by-run vibration comparisons across bearings",
          de: "Power BI Lagerdiagnose — Schwingungsvergleiche nach Testlauf und Lager",
        },
        tag: { en: "Power BI", de: "Power BI" },
      },
      {
        src: "/images/projects/industrialpredict/powerbi-cost-eval.webp",
        alt: {
          en: "IndustrialPredict AI Power BI Model and Cost Evaluation page",
          de: "IndustrialPredict AI Power BI Modell- und Kostenbewertung",
        },
        caption: {
          en: "Power BI Scenario Evaluation — Alert episode trade-off & hypothetical inspection assumptions",
          de: "Power BI Szenariobewertung — Abwägung von Alarmepisoden & hypothetischen Prüfannahmen",
        },
        tag: { en: "Evaluation", de: "Bewertung" },
      },
      {
        src: "/images/projects/industrialpredict/streamlit-replay.webp",
        alt: {
          en: "Streamlit Bearing Replay interface for vibration trend analysis",
          de: "Streamlit Bearing Replay Ansicht für Schwingungsanalysen",
        },
        caption: {
          en: "Streamlit Bearing Replay — Run 1, Bearing 3 (1,999 readings, 36 flagged, 3.97× peak RMS ratio)",
          de: "Streamlit Bearing Replay — Lauf 1, Lager 3 (1.999 Messwerte, 36 markiert, 3,97× RMS-Spitzenverhältnis)",
        },
        tag: { en: "Streamlit", de: "Streamlit" },
      },
      {
        src: "/images/projects/industrialpredict/streamlit-model-eval.webp",
        alt: {
          en: "Streamlit Model Evaluation comparing RMS threshold and logistic regression",
          de: "Streamlit Modellbewertung zwischen RMS-Schwellenwert und logistischer Regression",
        },
        caption: {
          en: "Streamlit Model Evaluation — RMS rule vs. logistic regression alert episodes",
          de: "Streamlit Modellbewertung — RMS-Regel vs. logistische Regression",
        },
        tag: { en: "Streamlit", de: "Streamlit" },
      },
      {
        src: "/images/projects/industrialpredict/fastapi-scoring.webp",
        alt: {
          en: "FastAPI Swagger documentation for scoring bearing vibration readings",
          de: "FastAPI Swagger-Dokumentation zum Scoring von Lagerschwingungswerten",
        },
        caption: {
          en: "FastAPI Scoring Endpoint — POST /v1/score checking vibration readings against RMS threshold",
          de: "FastAPI Scoring-Endpunkt — POST /v1/score prüft Schwingungswerte gegen den RMS-Schwellenwert",
        },
        tag: { en: "FastAPI", de: "FastAPI" },
      },
    ],
    caseStudy: {
      businessProblem: {
        en: "Unplanned bearing failures cause machine downtime, yet overly sensitive anomaly detectors overwhelm maintenance teams with false-positive inspection alerts.",
        de: "Ungeplante Lagerausfälle führen zu Stillständen, während überempfindliche Modelle Instandhaltungsteams mit Fehlalarmen überlasten.",
      },
      projectObjective: {
        en: "Compare a transparent RMS vibration threshold rule with a logistic regression classifier across three held-out bearing experiments, measuring both defect detection and inspection workload.",
        de: "Vergleich eines transparenten RMS-Schwellenwerts mit logistischer Regression über drei Testläufe hinweg — unter Berücksichtigung von Fehlererkennung und Inspektionsaufwand.",
      },
      dataset: {
        en: "NASA / University of Cincinnati IMS Bearings dataset: 3 run-to-failure experiments producing 28,560 scored bearing snapshot readings stored and explored via PostgreSQL.",
        de: "NASA-/University-of-Cincinnati IMS-Lagerdatensatz: 3 Testläufe bis zum Ausfall mit insgesamt 28.560 bewerteten Lagersnapshots, gespeichert und analysiert in PostgreSQL.",
      },
      systemArchitecture: {
        en: "Raw RAR vibration archives → Python feature extraction (channel RMS & peak) → PostgreSQL analytics table → held-out model comparison → FastAPI scoring endpoint, Streamlit Bearing Replay app, and 3-page Power BI report.",
        de: "Rohe RAR-Schwingungsarchive → Python-Feature-Extraktion (Kanal-RMS & Peak) → PostgreSQL-Analysetabelle → Modellvergleich → FastAPI-Scoring-API, Streamlit Bearing Replay und 3-seitiger Power BI-Bericht.",
      },
      implementation: [
        {
          en: "Extracted channel-level vibration features across all three IMS bearing test archives.",
          de: "Extraktion kanalspezifischer Schwingungsmerkmale über alle drei IMS-Lagerarchive.",
        },
        {
          en: "Loaded features into PostgreSQL and built SQL scripts to inspect bearing trajectories and peak ratios.",
          de: "Beladung der Merkmale in PostgreSQL sowie SQL-Skripte zur Untersuchung von Lagerverläufen und Spitzenwerten.",
        },
        {
          en: "Built a FastAPI endpoint (`POST /v1/score`) to score individual readings against the RMS rule.",
          de: "Entwicklung eines FastAPI-Endpunkts (`POST /v1/score`) zur Bewertung einzelner Messwerte gegen die RMS-Regel.",
        },
        {
          en: "Created a 3-page Power BI report and Streamlit replay tool (Run 1, Bearing 3: 1,999 readings, 36 flagged, 3.97× peak RMS ratio).",
          de: "Erstellung eines 3-seitigen Power BI-Berichts und einer Streamlit-Replay-Ansicht (Lauf 1, Lager 3: 1.999 Messwerte, 36 markiert, 3,97× RMS-Spitzenverhältnis).",
        },
      ],
      modelEvaluation: {
        en: "On held-out evaluation: both RMS rule and logistic regression warned on 3 of 4 documented defects (both missed Run 3, Bearing 3). RMS rule generated 62 alert episodes (56 outside the warning window) vs. 1,208 alert episodes (1,194 outside window) for logistic regression. Under hypothetical assumptions (€150/inspection, €5,000/missed defect), illustrative scenario totals are €14,300 vs. €186,200 — strictly scenario estimates, not verified factory savings.",
        de: "Im Testvergleich erkannten sowohl die RMS-Regel als auch die logistische Regression 3 von 4 dokumentierten Defekten (beide verfehlten Lauf 3, Lager 3). Die RMS-Regel erzeugte 62 Alarmepisoden (56 außerhalb des Warnfensters) gegenüber 1.208 Episoden (1.194 außerhalb) bei logistischer Regression. Unter hypothetischen Annahmen (€150/Prüfung, €5.000/übersehener Defekt) ergeben sich rein illustrative Szenariokosten von €14.300 vs. €186.200.",
      },
      keyFindings: [
        {
          en: "A simple, interpretable RMS threshold matched logistic regression on defect coverage (3/4).",
          de: "Ein einfacher, interpretierbarer RMS-Schwellenwert erreichte dieselbe Fehlerabdeckung (3/4) wie die logistische Regression.",
        },
        {
          en: "False-positive alert volume matters heavily in maintenance: logistic regression generated 19× more alert episodes.",
          de: "Die Fehlalarmquote ist in der Instandhaltung entscheidend: Logistische Regression erzeugte das 19-Fache an Alarmepisoden.",
        },
      ],
      limitations: [
        {
          en: "Covers only three laboratory run-to-failure experiments and four documented defects.",
          de: "Umfasst nur drei Labortestläufe und vier dokumentierte Defekte.",
        },
        {
          en: "Both methods missed the defect in Run 3, Bearing 3.",
          de: "Beide Verfahren verfehlten den Defekt in Lauf 3, Lager 3.",
        },
        {
          en: "Not deployed in an industrial plant; cost numbers are illustrative scenario calculations only.",
          de: "Nicht in einem Produktionsbetrieb im Einsatz; Kostenwerte sind ausschließlich illustrative Szenariorechnungen.",
        },
      ],
      lessonsLearned: [
        {
          en: "Always benchmark machine learning models against simple domain baselines before adding complexity.",
          de: "Machine-Learning-Modelle sollten immer gegen einfache fachliche Baselines verglichen werden.",
        },
        {
          en: "Evaluating episode-level alert burden is far more meaningful for maintenance planners than frame-level accuracy alone.",
          de: "Die Bewertung von Alarmepisoden ist für Instandhaltungsplaner aussagekräftiger als reine Einzelmessungs-Genauigkeit.",
        },
      ],
    },
  },
  {
    id: "smartsupply-de",
    slug: "smartsupply-de",
    eyebrow: {
      en: "Case Study 03 · Supply Chain ML & MLOps",
      de: "Fallstudie 03 · Supply Chain ML & MLOps",
    },
    name: "SmartSupply DE",
    title: {
      en: "Supply Chain Analytics, Machine Learning & MLOps",
      de: "Supply Chain Analytics, Machine Learning & MLOps",
    },
    summary: {
      en: "An end-to-end supply chain analytics project exploring delivery risk, demand forecasting, inventory simulation and German destination-market insights using PostgreSQL, LightGBM, SHAP, MLflow and FastAPI.",
      de: "End-to-End-Supply-Chain-Projekt zu Lieferrisiken, Nachfrageprognosen, Bestandssimulationen und Deutschland-Marktanalysen mit PostgreSQL, LightGBM, SHAP, MLflow und FastAPI.",
    },
    disclaimer: {
      en: "Historical portfolio demonstration based on the DataCo Smart Supply Chain benchmark — not a live production decision-making system.",
      de: "Historische Portfolio-Demonstration auf Basis des DataCo-Benchmarks — kein produktives Entscheidungssystem.",
    },
    categories: [
      "Machine Learning",
      "Data Analytics",
      "Business Intelligence",
      "Data Engineering",
    ],
    metrics: [
      {
        value: "180,519",
        label: {
          en: "Historical order items",
          de: "Historische Bestellpositionen",
        },
      },
      {
        value: "65,752",
        label: { en: "Historical orders", de: "Historische Bestellungen" },
      },
      {
        value: "0.7744",
        label: { en: "Test ROC-AUC (LightGBM)", de: "Test-ROC-AUC (LightGBM)" },
      },
      {
        value: "308",
        label: {
          en: "Rolling-origin forecast runs",
          de: "Rolling-Origin-Prognoseläufe",
        },
      },
      {
        value: "24,300",
        label: {
          en: "Inventory simulation paths",
          de: "Bestandssimulationspfade",
        },
      },
      {
        value: "222",
        label: { en: "MLflow experiment runs", de: "MLflow-Experimentläufe" },
      },
    ],
    technologies: [
      "Python",
      "PostgreSQL",
      "SQL",
      "LightGBM",
      "SHAP",
      "Power BI",
      "MLflow",
      "FastAPI",
      "Docker",
      "GitHub Actions",
      "Streamlit",
    ],
    githubUrl: "https://github.com/Adarsh8688/SmartSupply-DE",
    liveUrl: "https://smartsupply-de-3nbbq2je7armwe574vydqw.streamlit.app",
    screenshots: [
      {
        src: "/images/projects/smartsupply/powerbi-executive.webp",
        alt: {
          en: "SmartSupply DE Power BI Executive Dashboard with 36.78M gross sales and 65.75K orders",
          de: "SmartSupply DE Power BI Executive Dashboard mit 36,78M Bruttoumsatz und 65,75K Bestellungen",
        },
        caption: {
          en: "Power BI Executive Dashboard — Quantity, sales, orders, customers & profit margin",
          de: "Power BI Executive Dashboard — Mengen, Umsatz, Bestellungen, Kunden & Marge",
        },
        tag: { en: "Power BI", de: "Power BI" },
      },
      {
        src: "/images/projects/smartsupply/powerbi-germany.webp",
        alt: {
          en: "SmartSupply DE Germany Market Intelligence and Predictive Dashboard",
          de: "SmartSupply DE Deutschland-Marktanalyse und Prognose-Dashboard",
        },
        caption: {
          en: "Germany Market Intelligence — Destination-market orders (3,518), risk & model insights",
          de: "Deutschland-Marktanalyse — Bestellungen (3.518), Lieferrisiko & Modelleinblicke",
        },
        tag: { en: "Germany BI", de: "DE-Analyse" },
      },
      {
        src: "/images/projects/smartsupply/powerbi-logistics.webp",
        alt: {
          en: "SmartSupply DE Supply Chain and Logistics Power BI Dashboard",
          de: "SmartSupply DE Logistik- und Lieferketten-Dashboard in Power BI",
        },
        caption: {
          en: "Power BI Logistics Analytics — Shipping modes & historical delivery risk",
          de: "Power BI Logistikanalyse — Versandarten & historisches Lieferrisiko",
        },
        tag: { en: "Power BI", de: "Power BI" },
      },
      {
        src: "/images/projects/smartsupply/streamlit-home.webp",
        alt: {
          en: "SmartSupply DE eight-page Streamlit cloud application homepage",
          de: "SmartSupply DE achtseitige Streamlit-Anwendung Startseite",
        },
        caption: {
          en: "8-Page Streamlit App — Hosted live on Streamlit Community Cloud",
          de: "8-seitige Streamlit-App — Live gehostet auf Streamlit Community Cloud",
        },
        tag: { en: "Streamlit", de: "Streamlit" },
      },
      {
        src: "/images/projects/smartsupply/streamlit-model-comparison.webp",
        alt: {
          en: "SmartSupply DE model comparison inside Streamlit dashboard",
          de: "SmartSupply DE Modellvergleich im Streamlit-Dashboard",
        },
        caption: {
          en: "Model Comparison — Shipping-only baseline (0.7441) vs. LightGBM (0.7744 ROC-AUC)",
          de: "Modellvergleich — Baseline (0,7441) vs. LightGBM (0,7744 ROC-AUC)",
        },
        tag: { en: "ML Eval", de: "ML-Bewertung" },
      },
      {
        src: "/images/projects/smartsupply/shap-importance.webp",
        alt: {
          en: "SHAP global feature importance plot for LightGBM delivery risk model",
          de: "SHAP globale Merkmalswichtigkeit für das LightGBM-Lieferrisikomodell",
        },
        caption: {
          en: "SHAP Explainability — Global feature importance describing prediction behavior",
          de: "SHAP-Erklärbarkeit — Globale Merkmalswichtigkeit zur Beschreibung des Modellverhaltens",
        },
        tag: { en: "SHAP XAI", de: "SHAP XAI" },
      },
      {
        src: "/images/projects/smartsupply/fastapi-swagger.webp",
        alt: {
          en: "SmartSupply DE FastAPI Swagger overview documenting prediction and analytics endpoints",
          de: "SmartSupply DE FastAPI Swagger-Übersicht der Prognose- und Analyse-Endpunkte",
        },
        caption: {
          en: "FastAPI REST Service — Single/batch prediction, health & analytics endpoints",
          de: "FastAPI REST-Service — Einzel-/Batch-Prognose, Health- und Analyse-Endpunkte",
        },
        tag: { en: "FastAPI", de: "FastAPI" },
      },
    ],
    caseStudy: {
      businessProblem: {
        en: "Supply chain teams need unified visibility into late-delivery risk, product demand shifts and inventory policies across markets — including destination-specific behavior such as Germany.",
        de: "Supply-Chain-Teams benötigen eine integrierte Sicht auf Lieferverzugsrisiken, Nachfrageveränderungen und Bestandsrichtlinien über alle Märkte hinweg — einschließlich Deutschland.",
      },
      projectObjective: {
        en: "Demonstrate an end-to-end analytics, forecasting, inventory simulation and MLOps workflow from a PostgreSQL star schema through MLflow-tracked models, FastAPI, Docker and an 8-page Streamlit app.",
        de: "Demonstration eines durchgängigen Analytics-, Prognose-, Simulations- und MLOps-Workflows — vom PostgreSQL-Sternschema über MLflow-Tracking, FastAPI und Docker bis zur 8-seitigen Streamlit-App.",
      },
      dataset: {
        en: "Historical DataCo Smart Supply Chain benchmark: 180,519 order items, 65,752 orders, 20,652 customers, 118 products and 3,518 orders labeled for Germany. Monetary amounts are reported in dataset units (currency not independently verified).",
        de: "Historischer DataCo Smart Supply Chain Benchmark: 180.519 Bestellpositionen, 65.752 Bestellungen, 20.652 Kunden, 118 Produkte und 3.518 Bestellungen für Deutschland (Währungseinheiten nicht unabhängig verifiziert).",
      },
      systemArchitecture: {
        en: "Historical Dataset → Cleaning & ETL → PostgreSQL Warehouse (2 facts, 5 dims, 9 analytical views) → ML/SHAP & Forecasting & Monte Carlo Inventory Sim → Power BI (3 pages) + Streamlit (8 pages) + FastAPI + Docker Compose + GitHub Actions CI.",
        de: "Historischer Datensatz → Bereinigung & ETL → PostgreSQL-Warehouse (2 Fakten, 5 Dim., 9 Views) → ML/SHAP, Prognose & Monte-Carlo-Simulation → Power BI (3 Seiten) + Streamlit (8 Seiten) + FastAPI + Docker Compose + GitHub Actions CI.",
      },
      implementation: [
        {
          en: "Modeled a PostgreSQL star schema (`fact_orders`, `fact_order_items`, 5 dimension tables, 9 analytical views).",
          de: "Modellierung eines PostgreSQL-Sternschemas (`fact_orders`, `fact_order_items`, 5 Dimensionstabellen, 9 Views).",
        },
        {
          en: "Logged 222 MLflow runs comparing shipping-only baseline, tuned LightGBM and calibrated LightGBM with SHAP explanations.",
          de: "Dokumentation von 222 MLflow-Läufen zum Vergleich von Baseline, optimiertem LightGBM und kalibriertem LightGBM inkl. SHAP.",
        },
        {
          en: "Executed 308 rolling-origin forecasting experiments and 24,300 Monte Carlo inventory simulation paths (ABC-XYZ over 103 products).",
          de: "Durchführung von 308 Rolling-Origin-Prognoseexperimenten und 24.300 Monte-Carlo-Bestandssimulationspfaden (ABC-XYZ über 103 Produkte).",
        },
        {
          en: "Built containerized FastAPI service with non-root Docker execution and automated test suites across data science, API and mocked CI tests.",
          de: "Aufbau eines containerisierten FastAPI-Services mit Non-Root-Docker-Konfiguration und automatisierten Testsuiten (Datenanalyse, API & CI).",
        },
      ],
      modelEvaluation: {
        en: "Global historical test ROC-AUC improved from 0.7441 (shipping-only baseline) to 0.7744 (optimized LightGBM) and 0.7737 (calibrated). Under a retrospective 30% alert-capacity policy, precision reached 92.01% and recall 47.96%. These are historical whole-batch metrics, not live operational performance.",
        de: "Der globale Test-ROC-AUC stieg von 0,7441 (Baseline) auf 0,7744 (optimiertes LightGBM) bzw. 0,7737 (kalibriert). Bei einer retrospektiven 30%-Alarmkapazität betrug die Präzision 92,01% und der Recall 47,96%. Dies sind historische Batch-Werte, keine Live-Leistung.",
      },
      keyFindings: [
        {
          en: "LightGBM improved late-delivery ranking over the shipping-only baseline by +0.0303 ROC-AUC on historical test data.",
          de: "LightGBM verbesserte die Erkennung verspäteter Lieferungen gegenüber der Baseline um +0,0303 ROC-AUC.",
        },
        {
          en: "Germany accounted for 3,518 orders (2.07M gross sales, 194.83K recorded profit in dataset units).",
          de: "Deutschland umfasste 3.518 Bestellungen (2,07M Bruttoumsatz, 194,83K ausgewiesener Gewinn in Datensatzeinheiten).",
        },
        {
          en: "Historical structural changes limited forecasting stability, demonstrating why structural-break checks are vital before procurement use.",
          de: "Historische Strukturbrüche schränkten die Prognosestabilität ein und unterstrichen die Notwendigkeit von Stabilitätsprüfungen.",
        },
      ],
      limitations: [
        {
          en: "Historical benchmark dataset, not live German enterprise data.",
          de: "Historischer Benchmark-Datensatz, keine aktuellen Unternehmensdaten.",
        },
        {
          en: "Monetary currency units are not independently verified.",
          de: "Die Währungseinheiten des Datensatzes sind nicht unabhängig verifiziert.",
        },
        {
          en: "Inventory simulations rely on hypothetical assumptions; no procurement forecast is approved for live use.",
          de: "Bestandssimulationen beruhen auf hypothetischen Annahmen; keine Prognose ist für den operativen Einsatz freigegeben.",
        },
      ],
      lessonsLearned: [
        {
          en: "SHAP explains model prediction behavior but does not establish causal relationships.",
          de: "SHAP erklärt Modellvorhersagen, begründet jedoch keine kausalen Zusammenhänge.",
        },
        {
          en: "Combining model calibration, capacity constraints and automated testing makes ML demos far more honest for stakeholders.",
          de: "Modellkalibrierung, Kapazitätsgrenzen und automatisierte Tests schaffen eine realistischere Bewertung für Stakeholder.",
        },
      ],
    },
  },
];

export const additionalProjects: AdditionalProject[] = [
  {
    id: "logistics-operations-intelligence",
    title: {
      en: "Logistics Operations Intelligence",
      de: "Logistics Operations Intelligence",
    },
    subtitle: {
      en: "Shipment Performance, Delay Risk & Streamlit App",
      de: "Sendungsleistung, Lieferverzugsrisiko & Streamlit-App",
    },
    description: {
      en: "End-to-end logistics analytics and machine learning workflow examining shipment throughput, freight costs, warehouse utilization, damage claims and delivery delay risk scoring with PostgreSQL and Streamlit.",
      de: "End-to-End-Logistikanalyse und Machine-Learning-Workflow zu Sendungsvolumen, Frachtkosten, Lagerauslastung, Schadensmeldungen und Lieferverzugsrisiko mit PostgreSQL und Streamlit.",
    },
    categories: ["Machine Learning", "Data Analytics", "Business Intelligence"],
    metricBadge: {
      en: "Live Streamlit App",
      de: "Live Streamlit-App",
    },
    technologies: ["Python", "PostgreSQL", "SQL", "Streamlit", "EDA", "Machine Learning"],
    githubUrl: "https://github.com/Adarsh8688/logistics-operations-intelligence",
    liveUrl: "https://adarsh8688-https-github-com-yourusername-lo-srcdashboard-33sz4c.streamlit.app/",
    screenshots: [
      {
        src: "/images/projects/logistics/shipment-delivery-status.webp",
        alt: {
          en: "Shipment delivery status distribution chart from Logistics Operations Intelligence",
          de: "Verteilung des Lieferstatus aus dem Projekt Logistics Operations Intelligence",
        },
        caption: {
          en: "Shipment Delivery Status — On-time vs. delayed breakdown",
          de: "Lieferstatus-Übersicht — Pünktliche vs. verspätete Sendungen",
        },
        tag: { en: "EDA Chart", de: "EDA-Grafik" },
      },
      {
        src: "/images/projects/logistics/warehouse-utilization.webp",
        alt: {
          en: "Warehouse utilization versus delivery delay chart",
          de: "Lagerauslastung im Vergleich zu Lieferverzögerungen",
        },
        caption: {
          en: "Warehouse Utilization vs. Delay — Operational bottleneck analysis",
          de: "Lagerauslastung vs. Verzögerung — Analyse operativer Engpässe",
        },
        tag: { en: "Analytics", de: "Analyse" },
      },
    ],
    highlights: [
      {
        en: "Freight cost ratio and warehouse utilization vs. delay analysis",
        de: "Analyse von Frachtkostenquote und Lagerauslastung vs. Verzögerungen",
      },
      {
        en: "Predictive delay classification paired with operational risk scoring",
        de: "Prädiktive Verzögerungsklassifikation mit operativem Risiko-Scoring",
      },
    ],
  },
  {
    id: "business-data-analytics-dashboard",
    title: {
      en: "Business Data Analytics Dashboard",
      de: "Business-Datenanalyse-Dashboard",
    },
    subtitle: {
      en: "Pricing Strategies, Sales Performance & Demand Dashboards",
      de: "Preisstrategien, Vertriebsleistung & Nachfrage-Dashboards",
    },
    description: {
      en: "Interactive Streamlit analytics examining discount elasticity, regional pricing strategies and gross profit margins across product categories. Paired with a complementary Washington D.C. hourly bike-demand dashboard.",
      de: "Interaktive Streamlit-Analyse zu Rabattelastizität, regionalen Preisstrategien und Rohertragsmargen nach Produktkategorie — ergänzt durch ein Demand-Dashboard für Leihfahrräder in Washington D.C.",
    },
    categories: ["Data Analytics", "Business Intelligence"],
    metricBadge: {
      en: "Interactive Streamlit",
      de: "Interaktives Streamlit",
    },
    technologies: ["Python", "Streamlit", "Pandas", "Matplotlib", "Seaborn"],
    githubUrl: "https://github.com/Adarsh8688/Product_pricing_strategies_and_sales_performance",
    highlights: [
      {
        en: "Evaluated discount sensitivity vs. sales volume and profitability",
        de: "Untersuchung der Rabattsensitivität gegenüber Absatz und Profitabilität",
      },
      {
        en: "Companion D.C. Bike Demand dashboard available on GitHub (bike-dashboard)",
        de: "Ergänzendes D.C.-Bike-Demand-Dashboard auf GitHub verfügbar (bike-dashboard)",
      },
    ],
  },
  {
    id: "chinook-sql-analysis",
    title: {
      en: "Chinook Music Store Sales Analysis",
      de: "Chinook Musikstore-Umsatzanalyse",
    },
    subtitle: {
      en: "Relational SQL & Python Sales Intelligence",
      de: "Relationale SQL- & Python-Vertriebsanalyse",
    },
    description: {
      en: "SQL and Python analysis of a multi-table digital music store database investigating sales performance by country, genre popularity, customer purchasing behavior and sales support activity.",
      de: "SQL- und Python-Analyse einer relationalen Musikstore-Datenbank zu Länderumsätzen, Genre-Popularität, Kundenkaufverhalten und Vertriebsleistung.",
    },
    categories: ["Data Analytics", "Business Intelligence"],
    metricBadge: {
      en: "SQL & Python",
      de: "SQL & Python",
    },
    technologies: ["SQL", "Python", "Pandas", "Jupyter Notebook"],
    githubUrl: "https://github.com/Adarsh8688/chinook-sql-python-analysis",
    highlights: [
      {
        en: "Multi-table SQL joins, CTEs and aggregations exported to Python notebooks",
        de: "Mehrstufige SQL-Joins, CTEs und Aggregationen mit Python-Auswertung",
      },
      {
        en: "Revenue distribution across geographies, artists and genres",
        de: "Umsatzverteilung nach Ländern, Künstlern und Genres",
      },
    ],
  },
  {
    id: "traffic-speed-gnn-thesis",
    title: {
      en: "Traffic Speed Forecasting Using Spatio-Temporal Graph Neural Networks",
      de: "Verkehrsgeschwindigkeitsprognose mit Spatio-Temporal Graph Neural Networks",
    },
    subtitle: {
      en: "Master's Thesis · METR-LA Benchmark",
      de: "Masterarbeit · METR-LA-Benchmark",
    },
    description: {
      en: "Master's thesis research modeling road network topology and historical traffic sequences on the METR-LA highway sensor dataset using Spatio-Temporal Graph Neural Networks.",
      de: "Forschungsarbeit im Rahmen der Masterarbeit zur Modellierung von Straßennetztopologien und Verkehrszeitreihen auf dem METR-LA-Datensatz mittels Spatio-Temporal Graph Neural Networks.",
    },
    categories: ["Research", "Machine Learning", "Applied AI"],
    metricBadge: {
      en: "~18% Error Reduction (MAE 3.8 → 3.1)",
      de: "~18% Fehlerreduktion (MAE 3,8 → 3,1)",
    },
    technologies: [
      "Python",
      "Deep Learning",
      "Graph Neural Networks",
      "NumPy",
      "Jupyter Notebook",
    ],
    githubUrl: "https://github.com/Adarsh8688/Short-Term-Traffic-Speed-Forecasting",
    highlights: [
      {
        en: "Reduced Mean Absolute Error (MAE) from 3.8 to 3.1 (~18% reduction) on METR-LA",
        de: "Senkung des Mean Absolute Error (MAE) von 3,8 auf 3,1 (~18% Reduktion) auf METR-LA",
      },
      {
        en: "Captured spatial sensor graph dependencies alongside temporal patterns",
        de: "Erfassung räumlicher Sensorabhängigkeiten kombiniert mit zeitlichen Mustern",
      },
    ],
  },
];

export const educationList: EducationEntry[] = [
  {
    id: "msc-ue",
    degree: {
      en: "M.Sc. Data Science",
      de: "M.Sc. Data Science",
    },
    institution: "University of Europe for Applied Sciences",
    location: { en: "Germany", de: "Deutschland" },
    period: "2025–2026",
    detail: {
      en: "Focus on machine learning, data engineering, business intelligence and applied analytics. Thesis research investigated short-term traffic speed forecasting using Spatio-Temporal Graph Neural Networks on the METR-LA dataset.",
      de: "Schwerpunkt auf Machine Learning, Data Engineering, Business Intelligence und angewandter Datenanalyse. Die Masterarbeit untersuchte kurzfristige Verkehrsgeschwindigkeitsprognosen mit Spatio-Temporal Graph Neural Networks auf dem METR-LA-Datensatz.",
    },
    highlight: {
      en: "Thesis: ~18% lower MAE (3.8 → 3.1)",
      de: "Masterarbeit: ~18% geringerer MAE (3,8 → 3,1)",
    },
  },
  {
    id: "btech-ece",
    degree: {
      en: "Bachelor's Degree — Electronics and Communication Engineering",
      de: "Bachelor — Electronics and Communication Engineering",
    },
    institution: "Sphoorthy Engineering College",
    location: { en: "India", de: "Indien" },
    period: "2019–2023",
    detail: {
      en: "Undergraduate foundation in engineering mathematics, signal processing, programming and analytical problem-solving.",
      de: "Grundlagenstudium in Ingenieurmathematik, Signalverarbeitung, Programmierung und analytischer Problemlösung.",
    },
  },
];

export const certificationsList: CertificationEntry[] = [
  {
    id: "ibm-python",
    title: "IBM Python for Data Science, AI & Development",
    issuer: "IBM · Coursera",
    credentialUrl: null,
    skills: ["Python", "Pandas", "NumPy", "APIs"],
  },
  {
    id: "ibm-sql",
    title: "IBM Databases and SQL for Data Science with Python",
    issuer: "IBM · Coursera",
    credentialUrl: null,
    skills: ["SQL", "Relational Databases", "Python DB Access"],
  },
  {
    id: "ibm-ds",
    title: "IBM What is Data Science?",
    issuer: "IBM · Coursera",
    credentialUrl: null,
    skills: ["Data Science Methodology", "Analytics Lifecycle"],
  },
];

export const cvOptions: CVOption[] = [
  {
    id: "analyst",
    title: { en: "Data Analyst CV", de: "Lebenslauf Data Analyst" },
    focus: {
      en: "SQL, Power BI, Streamlit, Excel, KPI reporting & business intelligence.",
      de: "SQL, Power BI, Streamlit, Excel, KPI-Reporting & Business Intelligence.",
    },
    expectedFilename: "Mamidala_Adarsh_Data_Analyst_CV.pdf",
    pdfUrl: null,
  },
  {
    id: "engineer",
    title: { en: "Data Engineer CV", de: "Lebenslauf Data Engineer" },
    focus: {
      en: "PostgreSQL, Apache Airflow, dbt, ETL/ELT, data quality, Docker & FastAPI.",
      de: "PostgreSQL, Apache Airflow, dbt, ETL/ELT, Datenqualität, Docker & FastAPI.",
    },
    expectedFilename: "Mamidala_Adarsh_Data_Engineer_CV.pdf",
    pdfUrl: null,
  },
  {
    id: "scientist",
    title: { en: "Data Scientist CV", de: "Lebenslauf Data Scientist" },
    focus: {
      en: "Python, LightGBM, SHAP, forecasting, GNN thesis research & MLflow.",
      de: "Python, LightGBM, SHAP, Zeitreihenprognosen, GNN-Masterarbeit & MLflow.",
    },
    expectedFilename: "Mamidala_Adarsh_Data_Scientist_CV.pdf",
    pdfUrl: null,
  },
];

export const filterTags: ProjectFilterTag[] = [
  "All Projects",
  "Data Analytics",
  "Data Engineering",
  "Machine Learning",
  "Applied AI",
  "Business Intelligence",
  "Research",
];

export function t(value: LocalizedText, lang: Language): string {
  return value[lang] ?? value.en;
}
