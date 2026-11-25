export type ProjectCategory =
  | "Artificial Intelligence"
  | "Full Stack Development"
  | "Machine Learning"
  | "Deep Learning"
  | "Automation"
  | "Backend Development"
  | "Data Science";

export type ProjectType =
  | "Full-Stack AI System"
  | "ML / Research System"
  | "Full-Stack Web App"
  | "Automation Pipeline"
  | "Architecture Prototype";

export interface ArchitectureStage {
  label: string;
  detail: string;
  layer: "Client" | "API" | "AI / Engine" | "Data";
}

export interface ProjectMetric {
  label: string;
  value: string;
  context?: string;
}

export interface Project {
  slug: string;
  repoName: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  projectType: ProjectType;
  featured: boolean;
  featuredOrder?: number;
  year: string;
  status: "Completed" | "Research Prototype" | "Deployed" | "In Progress";
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshots?: {
    src: string;
    alt: string;
    caption: string;
  }[];
  visualTheme: {
    accent: "indigo" | "cyan" | "emerald" | "amber" | "violet";
    diagramType: "rag" | "ensemble" | "pipeline" | "civic" | "marketplace" | "outreach" | "pgm" | "fuzzy" | "cloud" | "schema";
    badge: string;
  };
  caseStudy: {
    overview: string;
    problemStatement: string;
    objective: string;
    proposedSolution: string;
    keyFeatures: string[];
    architectureStages: ArchitectureStage[];
    workflowSteps: string[];
    implementationDetails: string[];
    challengesAndDecisions: {
      challenge: string;
      decision: string;
    }[];
    outcomes: string[];
    metrics?: ProjectMetric[];
  };
}

export const projects: Project[] = [
  {
    slug: "researchmind",
    repoName: "research-assistant-dev",
    title: "ResearchMind",
    subtitle: "Evidence-Grounded Multi-Agent AI Research Assistant",
    shortDescription:
      "Full-stack agentic literature analysis platform enforcing strict workspace knowledge boundaries, hybrid pgvector + FTS retrieval, two-phase NLI claim verification, and in-PDF highlighted citations.",
    category: "Artificial Intelligence",
    categories: ["Artificial Intelligence", "Full Stack Development", "Backend Development"],
    projectType: "Full-Stack AI System",
    featured: true,
    featuredOrder: 1,
    year: "2026",
    status: "Completed",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "LangGraph",
      "PostgreSQL (pgvector)",
      "Supabase",
      "Groq",
      "Google Gemini API",
      "PyTorch",
    ],
    githubUrl: "https://github.com/Vinay-Yadav-07/research-assistant-dev",
    visualTheme: {
      accent: "indigo",
      diagramType: "rag",
      badge: "NAVONMESH 2026 • 2nd Prize",
    },
    caseStudy: {
      overview:
        "ResearchMind is a full-stack multi-agent RAG platform engineered for academic and scientific literature analysis. Built as my Final Year B.Tech Major Project at VIT Mumbai (winning Second Prize – Best Project at NAVONMESH 2026), it isolates every factual statement into an atomic claim verified against uploaded research papers with direct in-PDF page and quote highlighting.",
      problemStatement:
        "Standard LLMs and naive RAG pipelines suffer from parametric knowledge leakage, hallucinated citations, and overconfident answers even when a user's document corpus lacks supporting evidence.",
      objective:
        "Design a verifiable research assistant whose answers originate strictly from workspace documents, quantify evidence sufficiency before synthesis, verify every claim against retrieved passages, and abstain or request user approval when corpus evidence is incomplete.",
      proposedSolution:
        "Implemented a LangGraph state-machine pipeline backed by FastAPI and PostgreSQL/pgvector with Row-Level Security. The system combines hybrid dense + lexical retrieval, Reciprocal Rank Fusion, cross-encoder reranking, calibrated sufficiency gating, Human-in-the-Loop checkpoints, and a two-phase NLI + LLM verification loop.",
      keyFeatures: [
        "Strict workspace knowledge boundary enforced via PostgreSQL Row-Level Security (RLS) and workspace semantic compatibility checks (0.83 cosine threshold).",
        "Section-aware PDF ingestion with PyMuPDF4LLM, scanned-PDF rejection, DOI resolution via Crossref/OpenAlex, and 350–450 token chunking.",
        "Hybrid retrieval combining 384-dim BAAI/bge-small-en-v1.5 embeddings and PostgreSQL tsvector FTS, merged via RRF (k=60) and reranked with ms-marco-MiniLM-L-6-v2.",
        "Calibrated sufficiency gate (>= 0.97 auto-accept, batched LLM borderline screening) plus LangGraph interrupt() HITL approval checkpoint.",
        "Two-phase claim verification using local CPU nli-deberta-v3-xsmall and batched LLM judge with up to 2 automated revision loops.",
        "Interactive Next.js workspace with SSE streaming, react-pdf verbatim quote highlighting, 6-attribute multi-paper comparison matrix, arXiv/OpenAlex discovery, and experimental semantic knowledge graph.",
      ],
      architectureStages: [
        { label: "Next.js 16 Workspace", detail: "React 19, SSE stream consumer, react-pdf citation viewer, React Flow KG", layer: "Client" },
        { label: "FastAPI + JWT Auth", detail: "Async REST & SSE routes, Supabase JWKS verification, Pydantic v2", layer: "API" },
        { label: "LangGraph Agent Pipeline", detail: "Query Analyzer -> Hybrid Retrieval -> Sufficiency Gate -> Synthesis -> NLI/Judge Verification", layer: "AI / Engine" },
        { label: "Supabase PostgreSQL", detail: "pgvector, tsvector FTS, RLS policies, AsyncPostgresSaver checkpoints, Private Storage", layer: "Data" },
      ],
      workflowSteps: [
        "Query Analysis (A1) decomposes user questions into structured intent, sub-queries, and target document scopes.",
        "Hybrid Retrieval (S2) runs vector similarity and PostgreSQL lexical search concurrently, merges with RRF (k=60), and cross-encoder reranks to top 8 passages.",
        "Sufficiency Gates (S3/S4) verify evidence coverage; insufficient context triggers honest abstention or pauses via LangGraph interrupt() for user permission.",
        "Synthesis Agent (A2) drafts answers citing labeled evidence spans (E1, E2...) inside delimited blocks.",
        "Verification Agent (A3) scores each claim against 120-word passage windows using local DeBERTa NLI and an LLM judge, excising unsupported claims after up to 2 revision attempts.",
        "Citation Grounding (S5) maps verified labels to PDF page numbers and exact character quotes for instant UI highlighting.",
      ],
      implementationDetails: [
        "Alembic database migrations (0001 through 0008) managing documents, chunks, conversations, LangGraph checkpoints, research analyses, and knowledge graphs.",
        "Pluggable provider architecture (`providers/live`, `providers/local`, `providers/fakes`) enabling full offline deterministic testing with >900 unit and integration tests.",
        "Dual-tier LLM routing using Groq (`gpt-oss-20b`) for low-latency query analysis and Google Gemini for strong synthesis and judging.",
        "Containerized CPU-only PyTorch Dockerfile with pre-baked Hugging Face model weights and GitHub Actions CI/CD (ruff, mypy, pytest, ESLint, Playwright E2E).",
      ],
      challengesAndDecisions: [
        {
          challenge: "Preventing LLM pretraining knowledge from leaking into answers when corpus evidence is weak.",
          decision: "Introduced a calibrated reranker threshold (0.97), batched sufficiency check, and LangGraph PostgreSQL checkpointing so the graph halts cleanly until the user explicitly permits general knowledge.",
        },
        {
          challenge: "Running embeddings, reranking, and NLI verification cost-effectively without GPU servers.",
          decision: "Benchmarked CPU-optimized ONNX/PyTorch models (`bge-small-en-v1.5`, `MiniLM-L-6-v2`, `nli-deberta-v3-xsmall`) and pre-baked weights into the Docker image using CPU-only PyTorch wheels.",
        },
      ],
      outcomes: [
        "Won Second Prize — Best Project at NAVONMESH 2026 (Department of Information Technology, VIT Mumbai).",
        "Evaluated on a 54-question scientific benchmark against LLM-only (C1) and Conventional RAG (C2) baselines.",
        "Achieved 100% abstention accuracy on unanswerable questions and 94.0%–100.0% Page-Level Recall@8.",
      ],
      metrics: [
        { label: "Page-Level Recall@8", value: "94% – 100%", context: "vs 87.9% Conventional RAG" },
        { label: "Abstention Accuracy", value: "100%", context: "10/10 unanswerable queries" },
        { label: "First SSE Event", value: "0.39s", context: "Streaming time-to-first-event" },
        { label: "Automated Tests", value: "900+", context: "pytest + Playwright + Node tests" },
      ],
    },
  },
  {
    slug: "multilabel-medication-recommendation",
    repoName: "Multilabel-Discharge-Medication-Recommendation",
    title: "MedRec Ensemble",
    subtitle: "Multilabel Discharge Medication Recommendation from EHR Notes",
    shortDescription:
      "Clinical NLP research system predicting 647 discharge medication labels across 3,058 EHR admissions using a validation-locked 7-model ensemble and decoupled BioMistral-7B (QLoRA) explanations.",
    category: "Deep Learning",
    categories: ["Deep Learning", "Machine Learning", "Artificial Intelligence", "Backend Development"],
    projectType: "ML / Research System",
    featured: true,
    featuredOrder: 2,
    year: "2026",
    status: "Research Prototype",
    technologies: [
      "Python",
      "FastAPI",
      "PyTorch",
      "Transformers",
      "Scikit-learn",
      "XGBoost",
      "ClinicalBERT",
      "BioBERT",
      "BiLSTM",
      "BioMistral-7B (QLoRA)",
    ],
    githubUrl: "https://github.com/Vinay-Yadav-07/Multilabel-Discharge-Medication-Recommendation",
    visualTheme: {
      accent: "violet",
      diagramType: "ensemble",
      badge: "647-Label Clinical NLP",
    },
    caseStudy: {
      overview:
        "An empirical clinical NLP prototype predicting discharge medication sets from Electronic Health Record (EHR) notes over a corpus of 3,058 hospital admissions and a fixed 647-label medication vocabulary. It evaluates seven classical ML, sequence deep learning, and biomedical transformer models, fuses them in a validation-locked probability ensemble, and serves plain-language medication summaries via a decoupled BioMistral-7B QLoRA adapter.",
      problemStatement:
        "Clinical discharge summaries contain dense, domain-specific terminology across hundreds of candidate medications with severe class imbalance, while raw predicted drug names lack patient-friendly context.",
      objective:
        "Benchmark classical, recurrent, and biomedical transformer architectures on 647-label EHR prediction, lock reproducible ensemble weights on a dedicated validation split, and generate plain-language drug explanations without contaminating prediction probabilities.",
      proposedSolution:
        "Trained seven diverse classifiers (XGBoost, Random Forest, Logistic Regression over TF-IDF, BiLSTM, Bio_ClinicalBERT, BioBERT v1.1, and BioMistral) on 2,518 training admissions, calibrated linear ensemble weights and threshold (0.325) on 270 validation cases, and attached a decoupled BioMistral-7B QLoRA (checkpoint-58) description generator behind a FastAPI inference server (`live_app.py`).",
      keyFeatures: [
        "3,058-admission EHR corpus partitioned cleanly into 2,518 training, 270 validation, and 270 held-out test records.",
        "Unified 647-label binary multilabel vocabulary (`labels.json`) across all seven predictive architectures.",
        "Validation-locked probability fusion (`w_RF=0.618031`, `w_LR=0.316508`, `w_ClinicalBERT=0.04`, `w_BioBERT=0.016993`, `w_XGB=0.008469`) at threshold `0.325`.",
        "Decoupled BioMistral-7B + QLoRA explanation pipeline generating clinical uses and common side effects strictly from predicted labels.",
        "FastAPI serving layer (`live_app.py`) with complete empirical audit artifacts (`results/` CSVs, JSON summaries, and `.npy` probability matrices).",
      ],
      architectureStages: [
        { label: "EHR Clinical Notes", detail: "3,058 admissions tokenized / TF-IDF vectorized across 647 medication targets", layer: "Data" },
        { label: "7-Model Bank", detail: "LR, Random Forest, XGBoost, BiLSTM, ClinicalBERT, BioBERT, BioMistral", layer: "AI / Engine" },
        { label: "Locked Weighted Ensemble", detail: "Continuous probability fusion + t = 0.325 threshold calibration", layer: "AI / Engine" },
        { label: "FastAPI + BioMistral QLoRA", detail: "live_app.py inference + decoupled patient-friendly medication descriptions", layer: "API" },
      ],
      workflowSteps: [
        "Preprocess discharge notes and map targets to the fixed 647-label binary vocabulary.",
        "Generate per-label probability matrices independently for all seven models on validation and test splits.",
        "Search and lock ensemble weights on the 270-case validation partition without touching held-out test labels.",
        "Apply locked threshold `t = 0.325` to output final recommended medications.",
        "Pass predicted medication names to the decoupled BioMistral-7B QLoRA adapter / knowledge store to attach plain-language clinical explanations.",
      ],
      implementationDetails: [
        "Saved per-model `.npy` probability matrices under `model_probabilities/` for reproducible ensemble optimization and alignment auditing.",
        "Stored locked weights (`FINAL_LOCKED_ENSEMBLE.json`), case-level false positive/negative audits, and full comparison tables in `results/`.",
        "Exposed real-time inference and medication lookup endpoints via FastAPI (`live_app.py`) with strict academic/clinical disclaimer boundaries.",
      ],
      challengesAndDecisions: [
        {
          challenge: "Preventing generative LLM hallucinations from altering clinical medication predictions.",
          decision: "Decoupled BioMistral-7B QLoRA (`checkpoint-58`) from the scoring stage so it receives only already-thresholded medication names and never modifies probability scores.",
        },
        {
          challenge: "Combining sparse classical models and dense transformers across 647 imbalanced labels.",
          decision: "Fused continuous per-label probabilities via validation-locked linear weights prior to applying a calibrated 0.325 decision boundary.",
        },
      ],
      outcomes: [
        "Logistic Regression achieved the highest individual validation Micro-F1 of 95.15% (Jaccard 90.75%), followed by BioBERT (94.83%) and BiLSTM (94.48%).",
        "Produced fully auditable case-level predictions, error breakdowns, and patient-friendly descriptions for all 647 medications.",
      ],
      metrics: [
        { label: "Top Single Model", value: "95.15%", context: "Logistic Regression Validation Micro-F1" },
        { label: "Label Vocabulary", value: "647", context: "Multilabel discharge medications" },
        { label: "Corpus Size", value: "3,058", context: "Hospital admission EHR notes" },
        { label: "Ensemble Threshold", value: "0.325", context: "Validation-locked decision rule" },
      ],
    },
  },
  {
    slug: "autonova-lead-generation",
    repoName: "Lead-Generation-System",
    title: "AutoNova Lead Engine",
    subtitle: "AI-Powered B2B Lead Discovery, Verification & Outreach Pipeline",
    shortDescription:
      "End-to-end B2B lead generation system combining ICP-driven company discovery, multi-source scraping, Hunter/Abstract/Numverify verification, confidence scoring, and timezone-aware email scheduling.",
    category: "Automation",
    categories: ["Automation", "Full Stack Development", "Backend Development", "Artificial Intelligence"],
    projectType: "Automation Pipeline",
    featured: true,
    featuredOrder: 3,
    year: "2026",
    status: "Completed",
    technologies: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "BeautifulSoup4",
      "APScheduler",
      "OpenAI API",
      "React",
      "Vite",
      "Tailwind CSS",
      "Docker",
    ],
    githubUrl: "https://github.com/Vinay-Yadav-07/Lead-Generation-System",
    visualTheme: {
      accent: "cyan",
      diagramType: "pipeline",
      badge: "Internship • AutoNova",
    },
    caseStudy: {
      overview:
        "AutoNova Lead Engine is a full-stack B2B lead generation, enrichment, and outreach automation platform developed alongside my internship work at AutoNova AI Automation Agency. It automates company discovery from Ideal Customer Profiles (ICP), extracts decision-maker contacts, verifies deliverability across external APIs, computes lead confidence scores, and schedules timezone-safe outreach.",
      problemStatement:
        "Manual B2B prospecting requires stitching together company directories, website scraping, email/phone verification, and timezone-compliant follow-ups—leading to stale spreadsheets and high bounce rates.",
      objective:
        "Build a modular, append-only pipeline that takes structured ICP criteria and delivers verified, scored leads ready for personalized cold outreach through a unified dashboard.",
      proposedSolution:
        "Architected a FastAPI + SQLAlchemy backend organized into clean discovery, parsing, enrichment, verification, scoring, and scheduling services, paired with a React + Vite + Tailwind SPA dashboard and multi-stage Docker deployment.",
      keyFeatures: [
        "ICP-driven company discovery (`config/icp.json`) targeting specific industries, geographies, and employee bands.",
        "Append-only discovery runs that preserve existing company, lead, and outreach audit records.",
        "Automated extraction from company websites plus specialized parsers (`tracxn_scraper.py`, `inc42_parser.py`).",
        "Contact verification pipeline integrating Hunter.io, Abstract API, and Numverify with confidence scoring (`confidence_scorer.py`).",
        "APScheduler-based campaign sending constrained to recipient business hours via `timezone_lookup.py`, with automatic dry-run simulation when SMTP credentials are absent.",
        "Granular single and filtered bulk deletion with cascade cleanup and confirmation counts.",
      ],
      architectureStages: [
        { label: "React + Vite Dashboard", detail: "Companies, Leads, ICP Config, Pipeline Status, Lead Detail & CSV Export", layer: "Client" },
        { label: "FastAPI Service Layer", detail: "REST endpoints, static SPA serving, Pydantic ICP & Lead schemas", layer: "API" },
        { label: "Discovery & AI Services", detail: "BS4 scrapers, OpenAI email writer, Hunter/Abstract/Numverify verification, APScheduler", layer: "AI / Engine" },
        { label: "SQLAlchemy + SQLite", detail: "Company, Lead, Evidence, and OutreachLog relational models", layer: "Data" },
      ],
      workflowSteps: [
        "Load Ideal Customer Profile rules (`config/icp.json` or dashboard ICP config).",
        "Run company discovery (`ddgs` search + directory parsers) and resolve corporate domains.",
        "Crawl company pages to extract decision-makers, emails, and evidence snippets.",
        "Verify email and phone validity via Hunter.io, Abstract API, and Numverify and compute a lead confidence score.",
        "Generate personalized cold emails via OpenAI API (`email_writer.py`) and dispatch during recipient business hours.",
      ],
      implementationDetails: [
        "Multi-stage `Dockerfile` compiling the React/Vite bundle in Node 20 and serving it cleanly from FastAPI on Python 3.11.",
        "Comprehensive system documentation in `docs/` (`architecture.md`, `api_contract.md`, `database_schema.md`, `pipeline_design.md`).",
        "Render Blueprint (`render.yaml`) configured for zero-friction cloud deployment.",
      ],
      challengesAndDecisions: [
        {
          challenge: "Testing outbound campaign scheduling safely without spamming real prospects.",
          decision: "Built an automatic dry-run simulation mode in `outreach.py` whenever SMTP environment variables are omitted, logging full campaign telemetry without sending emails.",
        },
        {
          challenge: "Preventing duplicate discovery runs from clobbering curated lead statuses.",
          decision: "Designed an append-only pipeline keyed on company/contact identity while providing explicit cascade-safe single and filtered bulk deletion controls.",
        },
      ],
      outcomes: [
        "Delivered a documented, Docker-ready full-stack lead pipeline unifying discovery, verification, scoring, and outreach.",
        "Directly supported AutoNova's B2B automation workflow requirements across Python, FastAPI, and React.",
      ],
    },
  },
  {
    slug: "udyamsaarthi",
    repoName: "UdyamSaarthi-AI-Driven-Scheme-Matching-for-Marginalized-Entrepreneurs",
    title: "UdyamSaarthi",
    subtitle: "AI Scheme Matching & Channel Partner Locator (SIH 2026)",
    shortDescription:
      "Full-stack civic-tech platform for Smart India Hackathon (SIH26092) matching marginalized entrepreneurs to NSFDC schemes with transparent explainability, EMI math, bilingual EN/HI UI, and Leaflet partner mapping.",
    category: "Full Stack Development",
    categories: ["Full Stack Development", "Artificial Intelligence", "Backend Development"],
    projectType: "Full-Stack AI System",
    featured: true,
    featuredOrder: 4,
    year: "2026",
    status: "Completed",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Leaflet",
      "Python",
      "FastAPI",
      "SQLite",
      "Pandas",
      "Google Gemini API",
      "pytest",
    ],
    githubUrl:
      "https://github.com/Vinay-Yadav-07/UdyamSaarthi-AI-Driven-Scheme-Matching-for-Marginalized-Entrepreneurs",
    visualTheme: {
      accent: "emerald",
      diagramType: "civic",
      badge: "SIH26092 • Civic-Tech AI",
    },
    caseStudy: {
      overview:
        "UdyamSaarthi is a full-stack scheme recommendation and channel partner locator platform built for Smart India Hackathon (SIH 2026, Problem Statement SIH26092 — Ministry of Social Justice and Empowerment / NSFDC). It helps marginalized entrepreneurs discover eligible government loan schemes with transparent rule-based explanations, moratorium-aware EMI schedules, and bilingual English/Hindi support.",
      problemStatement:
        "Marginalized entrepreneurs often struggle to navigate complex government scheme eligibility criteria, hidden moratorium loan math, and regional NSFDC channel partner offices.",
      objective:
        "Replace opaque black-box eligibility tools with a transparent two-stage recommendation engine, interactive geospatial partner lookup across all 36 Indian States/UTs, and a grounded bilingual AI assistant.",
      proposedSolution:
        "Converted client-side prototype logic into a modular FastAPI + SQLite backend backed by verified CSV datasets (`scheme_rules.csv`, `channel_partners.csv`, `partner_status.csv`) and a React + Vite + Tailwind v4 frontend with Leaflet maps and i18n.",
      keyFeatures: [
        "Two-stage recommendation engine: deterministic eligibility filtering (Stage 1) + transparent ranked scoring with 'WHY THIS SCHEME?' explainability (Stage 2).",
        "5 canonical NSFDC schemes (`MFS`, `AMY`, `TERM_LOAN`, `UNY`, `ELS`) and 91 source-backed channel partner records.",
        "Moratorium-aware EMI calculator API (`/api/calculator/emi`) generating full repayment schedules.",
        "Cascading State/UT and District locator covering all 36 Indian States and Union Territories with Leaflet visualization.",
        "Grounded Gemini RAG assistant (`/api/chat`) and complete English / Hindi (`en` / `hi`) UI translation layer.",
      ],
      architectureStages: [
        { label: "React + Tailwind v4 UI", detail: "Eligibility Wizard, Recommendations, EMI Calculator, Leaflet Map, EN/HI i18n", layer: "Client" },
        { label: "FastAPI REST API", detail: "7 modular routers (/schemes, /recommend, /calculator, /partners, /locations, /chat)", layer: "API" },
        { label: "Ranking & Gemini Engine", detail: "Stage 1/2 recommendation engine, EMI math service, grounded Gemini chatbot", layer: "AI / Engine" },
        { label: "SQLite + CSV Seed", detail: "Seeded scheme rules, 91 channel partners, and recommendation audit logs", layer: "Data" },
      ],
      workflowSteps: [
        "Application startup seeds SQLite tables cleanly from verified NSFDC scheme and channel partner CSVs.",
        "Applicant submits demographics, loan amount, and business sector; Stage 1 filters ineligible schemes and Stage 2 ranks matches with explicit reason codes.",
        "Users inspect EMI repayment schedules including moratorium grace periods and locate nearby channel partners by State/UT and District.",
        "Bilingual Gemini RAG chatbot answers scheme questions grounded strictly in scheme rules in English or Hindi.",
      ],
      implementationDetails: [
        "Automated test suite (`tests/` + `run_tests.py`) covering 20/20 backend unit and endpoint integration scenarios via pytest and httpx.",
        "Honest uncertainty labeling in UI: unverified live partner statuses and city-level coordinates are explicitly marked as approximate rather than fabricated.",
      ],
      challengesAndDecisions: [
        {
          challenge: "Avoiding hallucinated eligibility advice in a high-stakes government finance domain.",
          decision: "Kept eligibility determination 100% deterministic in Python (`recommendation_engine.py`) and restricted Gemini strictly to grounded Q&A over canonical scheme rules.",
        },
      ],
      outcomes: [
        "Delivered a verified 20/20 pytest-tested civic-tech platform supporting 36 States/UTs, 91 channel partners, and bilingual EN/HI workflows.",
      ],
      metrics: [
        { label: "Backend Tests", value: "20 / 20", context: "pytest + httpx API suite" },
        { label: "Geographic Coverage", value: "36", context: "Indian States & UTs" },
        { label: "Channel Partners", value: "91", context: "Source-backed NSFDC records" },
      ],
    },
  },
  {
    slug: "playagain",
    repoName: "Play_Again",
    title: "PlayAgain",
    subtitle: "Peer-to-Peer Campus Sports Equipment Exchange",
    shortDescription:
      "TypeScript full-stack marketplace enabling college students to buy, swap, or rent pre-owned sports gear with campus handover safety workflows, JWT auth, Prisma/SQLite persistence, and 21 Supertest API tests.",
    category: "Full Stack Development",
    categories: ["Full Stack Development", "Backend Development"],
    projectType: "Full-Stack Web App",
    featured: true,
    featuredOrder: 5,
    year: "2026",
    status: "Completed",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Prisma",
      "SQLite",
      "Zod",
      "Vitest",
    ],
    githubUrl: "https://github.com/Vinay-Yadav-07/Play_Again",
    screenshots: [
      {
        src: "/images/projects/playagain/01_landing_page.png",
        alt: "PlayAgain landing page hero and categories",
        caption: "Landing page with campus circular-reuse value proposition",
      },
      {
        src: "/images/projects/playagain/03_marketplace_browse.png",
        alt: "PlayAgain marketplace browse and filtering interface",
        caption: "Marketplace grid with sport, condition, and transaction-type filters",
      },
      {
        src: "/images/projects/playagain/07_listing_detail_page.png",
        alt: "PlayAgain equipment listing detail page",
        caption: "Equipment detail view with campus pickup location and enquiry actions",
      },
      {
        src: "/images/projects/playagain/09_authenticated_dashboard.png",
        alt: "PlayAgain authenticated user dashboard",
        caption: "Authenticated seller/buyer dashboard managing listings and enquiries",
      },
      {
        src: "/images/projects/playagain/12_live_analytics_and_database_metrics.png",
        alt: "PlayAgain live analytics and database metrics",
        caption: "Live SQLite analytics dashboard",
      },
    ],
    visualTheme: {
      accent: "emerald",
      diagramType: "marketplace",
      badge: "TypeScript Full-Stack",
    },
    caseStudy: {
      overview:
        "PlayAgain is an end-to-end TypeScript peer-to-peer marketplace built so university students can buy, swap, or rent pre-owned sports gear safely at designated campus handover zones rather than buying costly retail equipment.",
      problemStatement:
        "College athletes often pay steep retail prices for temporary gear needs while existing general classifieds lack campus-specific safety handovers, swap/rent workflows, and structured condition grading.",
      objective:
        "Build a production-structured full-stack TypeScript web application with strong input validation, authorization guards, image upload security, and automated integration test coverage.",
      proposedSolution:
        "Built a unified React 18 + Vite + Tailwind frontend and Express + TypeScript + Prisma (SQLite) backend featuring Zod schema validation, JWT authentication, Helmet security headers, rate limiting, and Multer file checks.",
      keyFeatures: [
        "Multi-mode listings supporting fixed-price sale, direct gear-for-gear swap, and short-term rental.",
        "Live marketplace filtering by sport, transaction mode, condition, price range, search query, and sort order.",
        "Protected buyer-to-seller enquiry workflow preventing self-enquiries and enquiries on reserved/completed gear.",
        "Authenticated dashboard for listing status toggles, saved favourites, and received/sent enquiry tracking.",
        "Dedicated campus handover safety guides, sport-specific inspection checklists, and live database analytics page.",
      ],
      architectureStages: [
        { label: "React 18 + TS Client", detail: "10 pages, AuthContext/ToastContext, typed API client with JWT interceptor", layer: "Client" },
        { label: "Express + Zod API", detail: "7 route modules, auth guard, Helmet headers, auth rate limiting, Multer 5MB MIME filter", layer: "API" },
        { label: "Prisma ORM + SQLite", detail: "Relational User, Listing, Favourite, Enquiry, and Report models with deterministic seed", layer: "Data" },
      ],
      workflowSteps: [
        "Users register or sign in via JWT (`bcryptjs` 10-round hashing) with rate-limited `/api/auth` endpoints.",
        "Sellers publish gear listings with campus pickup zones (`pickupArea`) and validated image uploads.",
        "Buyers filter marketplace listings, save favourites, and submit purchase/swap/rental enquiries.",
        "Backend authorization middleware enforces ownership on edits/deletes and prevents invalid enquiry state transitions.",
      ],
      implementationDetails: [
        "21 automated integration tests (`server/tests/api.test.ts`) using Vitest and Supertest validating auth, cross-user authorization, favourites persistence, and enquiry edge cases.",
        "Restricted handover locations to public university landmarks (SAC desks, sports pavilions) to protect student privacy.",
      ],
      challengesAndDecisions: [
        {
          challenge: "Preventing unauthorized listing mutations and invalid buyer-seller enquiry states.",
          decision: "Enforced server-side ownership checks and listing availability guards in Express routes, verified by 21 Supertest integration scenarios.",
        },
      ],
      outcomes: [
        "Passed all 21 automated Vitest + Supertest integration tests and compiled cleanly into `dist/` and `dist-server/`.",
      ],
      metrics: [
        { label: "Integration Tests", value: "21 / 21", context: "Vitest + Supertest API suite" },
        { label: "API Route Modules", value: "7", context: "Auth, Listings, Enquiries, Analytics..." },
      ],
    },
  },
  {
    slug: "wanderlust",
    repoName: "WanderlustProject",
    title: "Wanderlust",
    subtitle: "Full-Stack Travel Stay & Geolocation Listing Platform",
    shortDescription:
      "MVC travel accommodation platform built with Node.js, Express 5, MongoDB Atlas, Passport.js authentication, Mapbox geocoding, Cloudinary media storage, and Joi schema validation.",
    category: "Full Stack Development",
    categories: ["Full Stack Development", "Backend Development"],
    projectType: "Full-Stack Web App",
    featured: true,
    featuredOrder: 6,
    year: "2026",
    status: "Completed",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "EJS",
      "Passport.js",
      "Mapbox",
      "Cloudinary",
      "JavaScript",
    ],
    githubUrl: "https://github.com/Vinay-Yadav-07/WanderlustProject",
    visualTheme: {
      accent: "amber",
      diagramType: "marketplace",
      badge: "Node.js + MongoDB MVC",
    },
    caseStudy: {
      overview:
        "Wanderlust is a full-stack travel accommodation web application structured around the Model-View-Controller (MVC) pattern. Users can browse curated travel stays, search by location or category, inspect interactive Mapbox coordinates, upload property imagery to Cloudinary, and leave authenticated reviews.",
      problemStatement:
        "Building a multi-user listing platform requires coordinating session persistence, server-side input validation, cloud image storage, and geospatial coordinates cleanly across routes.",
      objective:
        "Architect a maintainable MVC Express + MongoDB application with session-backed authentication, ownership authorization middleware, and external geocoding/media integrations.",
      proposedSolution:
        "Separated Mongoose models (`Listing`, `Review`, `User`), modular Express routers/controllers, Joi validation schemas, Passport local auth with `connect-mongo` sessions, Multer-Cloudinary uploads, and Mapbox geocoding.",
      keyFeatures: [
        "Session-based signup, login, and logout using Passport.js and MongoDB-backed `express-session` (`connect-mongo`).",
        "Full CRUD travel stay management with search queries (`title`, `location`, `country`) and category filtering.",
        "Automated Mapbox forward geocoding storing GeoJSON coordinates for interactive map rendering.",
        "Direct Cloudinary image upload and format validation via `multer-storage-cloudinary`.",
        "Owner-restricted listing edits/deletes and cascade cleanup of associated reviews.",
      ],
      architectureStages: [
        { label: "EJS Views + Mapbox GL", detail: "Responsive server-rendered templates, flash feedback, client map script", layer: "Client" },
        { label: "Express 5 MVC Controllers", detail: "listing, review, and user routes with Joi validation & custom ExpressError", layer: "API" },
        { label: "MongoDB Atlas + Cloudinary", detail: "Mongoose schemas, connect-mongo session store, cloud media storage", layer: "Data" },
      ],
      workflowSteps: [
        "Incoming listing creation requests pass through authentication middleware and Joi validation.",
        "Mapbox Geocoding API resolves location text into coordinates stored on the Mongoose document.",
        "Multer streams uploaded property photos directly to Cloudinary (`wanderlust_DEV`).",
        "Authenticated visitors browse, filter, view map pins, and submit persisted star ratings and reviews.",
      ],
      implementationDetails: [
        "Clean MVC separation (`controllers/`, `models/`, `routes/`, `views/`, `utils/`).",
        "Centralized async error wrapper (`wrapAsync.js`) and custom `ExpressError` handler.",
      ],
      challengesAndDecisions: [
        {
          challenge: "Keeping user sessions intact across server restarts while handling binary uploads.",
          decision: "Configured `connect-mongo` for persistent MongoDB session storage and streamed uploaded images directly to Cloudinary via `multer-storage-cloudinary`.",
        },
      ],
      outcomes: [
        "Delivered a full-featured MVC Node.js + MongoDB application demonstrating auth, cloud media, geocoding, and relational review cleanup.",
      ],
    },
  },
  {
    slug: "autonova-outreach-dashboard",
    repoName: "AI-Powered-Cold-Email-Outreach-System-Autonova",
    title: "AutoNova Outreach Dashboard",
    subtitle: "Cold Email Analytics, CSV Pipeline & n8n Webhook Console",
    shortDescription:
      "Full-stack outreach operations dashboard built with React 19, Recharts, TanStack Query, and Express—featuring bulk CSV imports, Google Sheets persistence, sequence analytics, and n8n webhook triggers.",
    category: "Automation",
    categories: ["Automation", "Full Stack Development", "Backend Development"],
    projectType: "Full-Stack Web App",
    featured: false,
    year: "2026",
    status: "Completed",
    technologies: [
      "React 19",
      "JavaScript",
      "Tailwind CSS",
      "TanStack Query",
      "Recharts",
      "Node.js",
      "Express.js",
      "n8n",
      "Google Sheets API",
    ],
    githubUrl: "https://github.com/Vinay-Yadav-07/AI-Powered-Cold-Email-Outreach-System-Autonova",
    visualTheme: {
      accent: "cyan",
      diagramType: "outreach",
      badge: "n8n + Google Sheets",
    },
    caseStudy: {
      overview:
        "A unified operations dashboard for monitoring and managing AutoNova's cold-email outreach campaigns. It pairs an Express API connected to Google Sheets and n8n webhooks with a React 19 + Recharts analytics frontend.",
      problemStatement:
        "Operating automated n8n cold-email workflows directly over raw spreadsheets makes lead inspection, bulk CSV validation, sequence debugging, and unsubscribe tracking error-prone.",
      objective:
        "Provide a single password-protected web console to inspect outreach KPIs, import validated lead batches, monitor sequence logs, and trigger n8n automations reliably.",
      proposedSolution:
        "Built a unified Express backend serving a React 19 + Vite SPA (`render.yaml` single-service deployment) backed by Google Sheets service-account persistence and outbound n8n webhook triggers.",
      keyFeatures: [
        "Campaign dashboard with Recharts visualizations, sequence tracking, activity logs, and unsubscribe management.",
        "Bulk CSV importer (`csv-parse` + `multer`) with header validation and downloadable template.",
        "Real-time Google Sheets sync (`google-spreadsheet` + `google-auth-library`) as lightweight operational storage.",
        "Automatic n8n webhook dispatch (`N8N_WEBHOOK_URL`) when new leads or bulk imports arrive.",
        "Constant-time (`crypto.timingSafeEqual`) dashboard auth and security response headers.",
      ],
      architectureStages: [
        { label: "React 19 + Recharts SPA", detail: "Dashboard, Leads, Sequences, Logs, Analytics, Unsubscribes, LeadDetailDrawer", layer: "Client" },
        { label: "Express API Server", detail: "Controllers for leads, analytics, stats, sequences, logs & CSV imports", layer: "API" },
        { label: "Google Sheets + n8n", detail: "Service-account sheet persistence & webhook automation triggers", layer: "Data" },
      ],
      workflowSteps: [
        "Operators authenticate via protected dashboard credentials (`crypto.timingSafeEqual`).",
        "Users upload lead CSVs or add individual leads; the backend validates required headers and appends rows to Google Sheets.",
        "Express dispatches webhook payloads to n8n to initiate automated outreach sequences and logs status updates.",
      ],
      implementationDetails: [
        "Single-service production build (`npm run build`) compiling the React frontend and serving `frontend/dist` directly from Express.",
        "TanStack Query hooks (`useApi.js`) managing data synchronization and filter state across 6 operational pages.",
      ],
      challengesAndDecisions: [
        {
          challenge: "Allowing non-technical operators to inspect and edit the same data consumed by n8n workflows.",
          decision: "Used Google Sheets via official service-account APIs as the shared operational datastore while enforcing strict schema validation in Express.",
        },
      ],
      outcomes: [
        "Unified AutoNova's outreach telemetry, CSV ingestion, and n8n workflow triggers into one Render-deployable web application.",
      ],
    },
  },
  {
    slug: "gymguard",
    repoName: "GymGuard-Injury_Risk_Prediction_System",
    title: "GymGuard",
    subtitle: "Bayesian Network Workout Injury Risk Prediction System",
    shortDescription:
      "Probabilistic ML web app using a Directed Acyclic Graph (pgmpy Variable Elimination) over biometric and workout intensity metrics to predict injury risk tiers and suggest tailored recovery plans.",
    category: "Machine Learning",
    categories: ["Machine Learning", "Data Science", "Full Stack Development"],
    projectType: "ML / Research System",
    featured: false,
    year: "2026",
    status: "Completed",
    technologies: [
      "Python",
      "Flask",
      "pgmpy",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Chart.js",
      "HTML5",
      "CSS3",
    ],
    githubUrl: "https://github.com/Vinay-Yadav-07/GymGuard-Injury_Risk_Prediction_System",
    screenshots: [
      {
        src: "/images/projects/gymguard/model_evaluation.png",
        alt: "GymGuard Bayesian Network evaluation metrics and charts",
        caption: "Model evaluation plots generated from GymGuard evaluation pipeline",
      },
    ],
    visualTheme: {
      accent: "indigo",
      diagramType: "pgm",
      badge: "Bayesian Network (pgmpy)",
    },
    caseStudy: {
      overview:
        "GymGuard is an explainable workout injury-risk prediction system powered by a Discrete Bayesian Network (`pgmpy`). By modeling conditional dependencies between BMI, age, hydration, workout frequency, BPM stress, intensity, and fatigue, it performs exact Variable Elimination inference to assess injury probability and generate actionable recovery plans.",
      problemStatement:
        "Generic fitness trackers report raw heart rate or calories burned without explaining how compounded factors—like high workout frequency combined with low hydration and elevated BPM stress—drive injury risk.",
      objective:
        "Build an interpretable probabilistic model and interactive dashboard that explains which biometric and training factors elevate injury risk.",
      proposedSolution:
        "Constructed an 8-factor Bayesian Network DAG in `pgmpy` trained on gym member exercise tracking data, paired with a Flask multi-user backend and Chart.js dashboard.",
      keyFeatures: [
        "Directed Acyclic Graph (DAG) modeling `BMI`, `Age`, `Experience`, `Intensity`, `Hydration`, `Frequency -> Fatigue`, and `BPMStress -> Fatigue` into `InjuryRisk`.",
        "Exact posterior probability inference via `VariableElimination` in `pgmpy`.",
        "BPM zone analysis, macro calculator, personalized Low/Medium/High recovery plans, and risk factor explanations.",
        "Multi-user Flask session authentication and Chart.js telemetry visualizations.",
      ],
      architectureStages: [
        { label: "HTML + Chart.js UI", detail: "Interactive biometric inputs, risk trend charts & DAG explanations", layer: "Client" },
        { label: "Flask Backend", detail: "User auth, risk prediction routes, BPM & macro helpers", layer: "API" },
        { label: "pgmpy Bayesian Engine", detail: "DiscreteBayesianNetwork + BayesianEstimator + VariableElimination", layer: "AI / Engine" },
      ],
      workflowSteps: [
        "Discretize continuous biometrics (BMI, age, water intake, BPM ratios, session duration) into domain buckets.",
        "Run Variable Elimination over the trained Bayesian Network conditional probability tables.",
        "Return risk tier probabilities, top contributing risk factors, BPM zone analysis, and exercise adjustments.",
      ],
      implementationDetails: [
        "Includes dedicated evaluation scripts (`evaluate.py`, `evaluation.py`) and visualization pipeline (`Generate graphs.py`).",
      ],
      challengesAndDecisions: [
        {
          challenge: "Making risk predictions transparent rather than an opaque classifier score.",
          decision: "Used a domain-structured Bayesian Network DAG so users can inspect how intermediate latent factors like Fatigue respond to Frequency and BPM stress.",
        },
      ],
      outcomes: [
        "Delivered a complete Flask + pgmpy probabilistic application with automated train/test evaluation scripts and visual diagnostics.",
      ],
    },
  },
  {
    slug: "meddiag-ai",
    repoName: "Disease-Diagnosis-System",
    title: "MedDiag AI",
    subtitle: "Bayesian Network Diagnosis & HMM Illness Progression Forecaster",
    shortDescription:
      "Probabilistic medical diagnostic web app combining a pgmpy Bayesian Network for instant symptom-based disease inference with a Hidden Markov Model (Viterbi/Forward) for day-by-day illness stage tracking.",
    category: "Machine Learning",
    categories: ["Machine Learning", "Artificial Intelligence", "Backend Development"],
    projectType: "ML / Research System",
    featured: false,
    year: "2026",
    status: "Completed",
    technologies: [
      "Python",
      "Flask",
      "pgmpy",
      "hmmlearn",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "JavaScript",
    ],
    githubUrl: "https://github.com/Vinay-Yadav-07/Disease-Diagnosis-System",
    visualTheme: {
      accent: "violet",
      diagramType: "pgm",
      badge: "Bayesian + HMM",
    },
    caseStudy: {
      overview:
        "MedDiag AI combines two complementary Probabilistic Graphical Models in a Flask web application: a Bayesian Network (`pgmpy`) that infers disease probabilities from observed clinical symptoms, and a Hidden Markov Model (`hmmlearn`) that decodes latent illness stages (such as Incubation, Acute, and Recovery) across multi-day symptom sequences.",
      problemStatement:
        "Static single-point symptom classifiers ignore how infectious illnesses evolve sequentially over multiple days.",
      objective:
        "Pair instantaneous symptom-probability inference with sequential state decoding to model both diagnosis likelihood and stage progression.",
      proposedSolution:
        "Trained a `DiscreteBayesianNetwork` over 10,000 synthetic clinical records covering 8 symptoms across Flu, COVID, and Malaria, and integrated an HMM progression endpoint using Viterbi and Forward algorithms.",
      keyFeatures: [
        "Instant Bayesian Network diagnosis (`/api/diagnose`) via Variable Elimination over 8 clinical symptoms.",
        "Multi-day HMM progression analyzer decoding hidden clinical stages from daily symptom emissions.",
        "CPT inspection summaries and 10,000-record synthetic clinical dataset generation pipeline.",
        "Clean RESTful Flask API and responsive web diagnostic interface.",
      ],
      architectureStages: [
        { label: "Medical Web UI", detail: "Diagnosis & Progression tabs for toggling symptoms and day sequences", layer: "Client" },
        { label: "Flask REST Server", detail: "/api/diagnose and HMM progression endpoints with model preload", layer: "API" },
        { label: "pgmpy + hmmlearn", detail: "Variable Elimination CPT inference & Viterbi/Forward sequence decoding", layer: "AI / Engine" },
      ],
      workflowSteps: [
        "Pre-load or train the Bayesian Network (`saved_model.pkl`) on Flask startup.",
        "Accept binary symptom evidence (`Fever`, `Cough`, `Fatigue`, `LossOfSmell`, etc.) and return posterior disease probabilities.",
        "Accept multi-day symptom sequences in the Progression tab and decode the most likely latent stage trajectory via Viterbi.",
      ],
      implementationDetails: [
        "Accompanied by end-to-end Jupyter notebooks (`Disease_diagnosis.ipynb`, `Model_Training_Pipeline.ipynb`) documenting CPT training and HMM parameterization.",
      ],
      challengesAndDecisions: [
        {
          challenge: "Modeling both static symptom evidence and temporal disease stages cleanly in one app.",
          decision: "Decoupled static inference (`bayesian_model.py`) and temporal stage decoding (`hmm_model.py`) behind dedicated Flask endpoints.",
        },
      ],
      outcomes: [
        "Built a complete dual-PGM diagnostic system with reproducible notebooks and serialized model inference.",
      ],
    },
  },
  {
    slug: "fuzzymind",
    repoName: "FuzzyMind-Fuzzy-Logic-Sentiment-Analysis",
    title: "FuzzyMind",
    subtitle: "Mamdani Fuzzy Inference System for Sentiment Scoring",
    shortDescription:
      "Soft computing sentiment engine built with scikit-fuzzy using 15 expert rules, triangular membership functions, centroid defuzzification, 3D control surfaces, and Streamlit/Gradio/HTML interfaces.",
    category: "Data Science",
    categories: ["Data Science", "Artificial Intelligence"],
    projectType: "ML / Research System",
    featured: false,
    year: "2026",
    status: "Completed",
    technologies: [
      "Python",
      "scikit-fuzzy",
      "Streamlit",
      "Gradio",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Scikit-learn",
    ],
    githubUrl: "https://github.com/Vinay-Yadav-07/FuzzyMind-Fuzzy-Logic-Sentiment-Analysis",
    visualTheme: {
      accent: "amber",
      diagramType: "fuzzy",
      badge: "Mamdani Fuzzy FIS",
    },
    caseStudy: {
      overview:
        "FuzzyMind implements a 15-rule Mamdani Fuzzy Inference System (`scikit-fuzzy`) for nuanced product review sentiment scoring (0–100) rather than rigid binary positive/negative labels. It converts positive word frequency, negative word frequency, and punctuation intensity through triangular membership functions and centroid defuzzification.",
      problemStatement:
        "Binary sentiment classifiers flatten ambiguous, mixed, or mildly critical product reviews into hard 0/1 classes, losing intensity and nuance.",
      objective:
        "Model linguistic uncertainty explicitly using a transparent fuzzy rule base and interactive visualizations.",
      proposedSolution:
        "Built a modular `fuzzy_engine.py` package using `scikit-fuzzy` and exposed it through three interfaces: a full Streamlit analytics dashboard, a Gradio quick-tester, and a lightweight browser HTML UI.",
      keyFeatures: [
        "15-rule Mamdani FIS with triangular (`trimf`) membership functions and Centroid defuzzification.",
        "Three linguistic input dimensions: positive score, negative score, and punctuation intensity.",
        "Streamlit dashboard with 3D FIS control surface plots, membership function graphs, and confusion matrices.",
        "Batch evaluation over Amazon product reviews (`data/reviews_github.csv`) alongside Gradio and static HTML demos.",
      ],
      architectureStages: [
        { label: "Streamlit / Gradio / HTML", detail: "Interactive review scoring, gauge charts, and 3D control surface plots", layer: "Client" },
        { label: "fuzzy_engine.py", detail: "Fuzzification, 15 Mamdani MIN/MAX rules, Centroid defuzzification", layer: "AI / Engine" },
        { label: "Amazon Reviews CSV", detail: "Batch evaluation & confusion matrix comparison against star ratings", layer: "Data" },
      ],
      workflowSteps: [
        "Extract positive word frequency, negative word frequency, and punctuation intensity from review text.",
        "Fuzzify inputs via triangular membership functions and evaluate 15 Mamdani inference rules.",
        "Defuzzify via Centroid method to produce a continuous 0–100 sentiment score.",
      ],
      implementationDetails: [
        "Core inference separated cleanly into `utils/fuzzy_engine.py` so Jupyter notebooks, Streamlit, and Gradio share identical logic.",
      ],
      challengesAndDecisions: [
        {
          challenge: "Making soft-computing rule behavior intuitive to inspect.",
          decision: "Added automated 3D surface plots and membership function visualizations directly inside the Streamlit dashboard.",
        },
      ],
      outcomes: [
        "Delivered a multi-interface fuzzy sentiment engine with complete visualizations and reproducible notebook analysis.",
      ],
    },
  },
  {
    slug: "sky-snap-essence",
    repoName: "Sky-Snap-Essence",
    title: "Sky Snap Essence",
    subtitle: "Cloud Photo Gallery with Quota Tracking & Edge AI Tagging",
    shortDescription:
      "Deployed React + TypeScript + Supabase cloud photo gallery with per-user 500MB storage quota enforcement, private share links, birthday reminders, and OpenAI gpt-4o-mini Supabase Edge Function tagging.",
    category: "Full Stack Development",
    categories: ["Full Stack Development", "Artificial Intelligence"],
    projectType: "Full-Stack Web App",
    featured: false,
    year: "2026",
    status: "Deployed",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Supabase",
      "OpenAI API",
    ],
    githubUrl: "https://github.com/Vinay-Yadav-07/Sky-Snap-Essence",
    liveUrl: "https://cc-sable-seven.vercel.app",
    visualTheme: {
      accent: "cyan",
      diagramType: "cloud",
      badge: "Live on Vercel",
    },
    caseStudy: {
      overview:
        "Sky Snap Essence is a deployed cloud photo gallery built with React, TypeScript, Tailwind CSS, Framer Motion, and Supabase. Each user receives a private, RLS-protected gallery with live 500MB storage quota enforcement, shareable slug links, and an optional OpenAI `gpt-4o-mini` Supabase Edge Function for image tagging.",
      problemStatement:
        "Personal photo sharing apps need strict per-user storage isolation, quota guardrails before upload, and automated metadata tagging without managing heavy backend servers.",
      objective:
        "Build a serverless cloud gallery using Supabase Auth, Postgres RLS, Private Storage, and Deno Edge Functions deployed to Vercel.",
      proposedSolution:
        "Implemented a Vite + React + shadcn/ui client communicating directly with Supabase tables/storage and three Deno Edge Functions (`analyze-image`, `check-birthdays`, `send-birthday-email`), supported by SQL schema migrations.",
      keyFeatures: [
        "Per-user private galleries secured by Supabase Auth and Row-Level Security migrations.",
        "Real-time 500MB storage quota calculator blocking uploads that exceed remaining user allowance.",
        "Shareable image routes (`/share/:slug`) for selective public access.",
        "Deno Supabase Edge Function (`analyze-image`) calling OpenAI `gpt-4o-mini` to generate 3–5 descriptive tags.",
        "Live deployment hosted on Vercel (`https://cc-sable-seven.vercel.app`).",
      ],
      architectureStages: [
        { label: "React + shadcn/ui", detail: "Auth, Dashboard, Albums, UploadSection, GallerySection, SharedImage", layer: "Client" },
        { label: "Supabase Edge Functions", detail: "Deno runtime: analyze-image (gpt-4o-mini), check-birthdays, send-birthday-email", layer: "API" },
        { label: "Supabase Postgres + Storage", detail: "8 SQL migrations, RLS policies, private bucket & signed URLs", layer: "Data" },
      ],
      workflowSteps: [
        "User authenticates with Supabase Auth and uploads photos via `UploadSection`, verified against the 500MB quota.",
        "Image metadata (friend name, birthday, privacy flag, tags) is persisted in Postgres.",
        "Optional Edge Function invokes `gpt-4o-mini` to suggest descriptive photo tags.",
      ],
      implementationDetails: [
        "Includes 8 incremental SQL migrations under `supabase/migrations/` covering `images`, storage policies, `shared_images`, and `face_albums`.",
      ],
      challengesAndDecisions: [
        {
          challenge: "Keeping AI API keys out of the browser bundle while keeping the app serverless.",
          decision: "Moved OpenAI API calls into a Deno Supabase Edge Function (`supabase/functions/analyze-image/index.ts`).",
        },
      ],
      outcomes: [
        "Successfully deployed live on Vercel with Supabase Postgres, Storage, and Edge Functions.",
      ],
    },
  },
  {
    slug: "ai-study-planner",
    repoName: "AI-Study-Planner",
    title: "AI Study Planner",
    subtitle: "Prisma Data Architecture & Next.js 15 Study Planning Scaffold",
    shortDescription:
      "In-progress Next.js 15 + React 19 + Prisma (SQLite) study planner featuring a relational schema for multi-day study plans, checklists, study sessions, calendar events, file uploads, and chat threads.",
    category: "Full Stack Development",
    categories: ["Full Stack Development", "Backend Development"],
    projectType: "Architecture Prototype",
    featured: false,
    year: "2026",
    status: "In Progress",
    technologies: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Prisma",
      "SQLite",
      "Tailwind CSS",
      "Zod",
    ],
    githubUrl: "https://github.com/Vinay-Yadav-07/AI-Study-Planner",
    visualTheme: {
      accent: "indigo",
      diagramType: "schema",
      badge: "In Progress • Schema & Scaffold",
    },
    caseStudy: {
      overview:
        "AI Study Planner is an early-stage Next.js 15 + TypeScript + Prisma project designed to organize multi-day exam preparation, session tracking, and AI study assistance. Currently, the repository contains the relational Prisma/SQLite database schema, initial migration, and configured Next.js 15 + Tailwind v4 frontend dependencies.",
      problemStatement:
        "Students preparing across multiple subjects need unified tracking of daily syllabus checklists, timed study sessions, uploaded study material, and contextual Q&A threads.",
      objective:
        "Establish a normalized relational data model and modern Next.js TypeScript foundation before implementing API routes and UI workflows.",
      proposedSolution:
        "Modeled core entities in `prisma/schema.prisma` (`User`, `StudyPlan`, `PlanDay`, `ChecklistItem`, `StudySession`, `Event`, `UploadedFile`, `ChatThread`), generated the initial SQLite migration (`20251015073956_init`), and configured the Next.js 15 + React 19 + TanStack Query + Recharts workspace.",
      keyFeatures: [
        "Normalized Prisma SQLite schema linking `User` -> `StudyPlan` -> `PlanDay` -> `ChecklistItem`.",
        "Dedicated models for `StudySession` duration tracking, calendar `Event` scheduling, `UploadedFile` references, and `ChatThread` history.",
        "Initial Prisma database migration (`prisma/migrations/20251015073956_init`) committed and reproducible.",
        "Configured Next.js 15.5, React 19, TypeScript, Tailwind CSS v4, Zod, JWT, and Recharts dependencies.",
      ],
      architectureStages: [
        { label: "Next.js 15 + React 19", detail: "App Router scaffold, Geist fonts, Tailwind v4 (UI routes in progress)", layer: "Client" },
        { label: "Prisma ORM + SQLite", detail: "8-model relational schema & initial migration (dev.db)", layer: "Data" },
      ],
      workflowSteps: [
        "Defined relational data boundaries and cascade delete rules across users, plans, daily checklists, and sessions.",
        "Applied initial Prisma migration to generate the local SQLite database (`prisma/dev.db`).",
        "Next planned phase: implement API endpoints for plan generation, session logging, and interactive dashboard views.",
      ],
      implementationDetails: [
        "Honest repository status: `src/app/page.tsx` currently remains at the Next.js starter scaffold while the backend schema and dependency stack are in place.",
      ],
      challengesAndDecisions: [
        {
          challenge: "Structuring flexible daily syllabus topics alongside strict checklist progress.",
          decision: "Combined structured JSON fields (`topics`, `practiceQuestions`) on `PlanDay` with normalized relational `ChecklistItem` rows for granular completion tracking.",
        },
      ],
      outcomes: [
        "Established the relational schema and initial database migration ready for API and UI implementation.",
      ],
    },
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const allProjectCategories: ProjectCategory[] = [
  "Artificial Intelligence",
  "Full Stack Development",
  "Machine Learning",
  "Deep Learning",
  "Automation",
  "Backend Development",
  "Data Science",
];

export const allProjectTypes: ProjectType[] = [
  "Full-Stack AI System",
  "ML / Research System",
  "Full-Stack Web App",
  "Automation Pipeline",
  "Architecture Prototype",
];
