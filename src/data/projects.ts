export type ProjectCategory =
  | "Software Engineering"
  | "Full-Stack Development"
  | "Artificial Intelligence"
  | "Machine Learning"
  | "Deep Learning"
  | "Data Science"
  | "Automation";

export type ProjectType =
  | "Full-Stack AI System"
  | "ML / Research System"
  | "Full-Stack Web App"
  | "Automation Pipeline";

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
  status: "Completed" | "Research Prototype" | "Deployed";
  cardTechnologies: string[];
  technologies: string[];
  githubUrl: string;
  secondaryRepos?: {
    label: string;
    url: string;
  }[];
  liveUrl?: string;
  coverImage: {
    src: string;
    alt: string;
    isScreenshot: boolean;
  };
  visualTheme: {
    accent: "indigo" | "cyan" | "emerald" | "amber" | "violet";
    badge: string;
    domainLabel: string;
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
    subtitle: "Evidence-Grounded Multi-Agent Research Assistant",
    shortDescription:
      "Full-stack AI research platform combining hybrid pgvector search, multi-agent claim verification, and in-PDF citation highlighting.",
    category: "Artificial Intelligence",
    categories: ["Artificial Intelligence", "Full-Stack Development", "Software Engineering"],
    projectType: "Full-Stack AI System",
    featured: true,
    featuredOrder: 1,
    year: "2026",
    status: "Completed",
    cardTechnologies: ["Next.js", "FastAPI", "LangGraph", "PostgreSQL"],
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
    coverImage: {
      src: "/images/projects/researchmind/cover.jpg",
      alt: "Technical illustration for ResearchMind multi-agent RAG system",
      isScreenshot: false,
    },
    visualTheme: {
      accent: "indigo",
      badge: "NAVONMESH 2026 · 2nd Prize",
      domainLabel: "Multi-Agent RAG & Full-Stack",
    },
    caseStudy: {
      overview:
        "ResearchMind is a full-stack multi-agent RAG platform engineered for academic and scientific literature analysis. Built as a Final Year B.Tech Major Project at VIT Mumbai (Second Prize — Best Project, NAVONMESH 2026), it isolates factual statements into atomic claims verified against uploaded PDFs with verbatim page highlighting.",
      problemStatement:
        "Standard LLMs and naive RAG pipelines suffer from parametric knowledge leakage, unverifiable citations, and overconfident answers when the user's document corpus lacks supporting evidence.",
      objective:
        "Design a verifiable research assistant whose responses originate strictly from workspace papers, gate insufficient evidence before synthesis, verify every claim against retrieved passages, and highlight exact source quotes.",
      proposedSolution:
        "Implemented a LangGraph state-machine pipeline backed by FastAPI and Supabase PostgreSQL/pgvector with Row-Level Security, combining hybrid semantic + keyword retrieval, Reciprocal Rank Fusion, cross-encoder reranking, HITL approval checkpoints, and two-phase NLI + LLM verification.",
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
        "Dual-tier LLM routing using Groq (`gpt-oss-20b`) for low-latency query analysis and Google Gemini for synthesis and judging.",
        "Containerized CPU-only PyTorch Dockerfile with pre-baked Hugging Face model weights and GitHub Actions CI/CD (ruff, mypy, pytest, ESLint, Playwright E2E).",
      ],
      challengesAndDecisions: [
        {
          challenge: "Preventing LLM pretraining knowledge from leaking into answers when corpus evidence is weak.",
          decision: "Introduced a calibrated reranker threshold (0.97), batched sufficiency check, and LangGraph PostgreSQL checkpointing so the graph halts cleanly until the user explicitly permits general knowledge.",
        },
        {
          challenge: "Running embeddings, reranking, and NLI verification cost-effectively without GPU servers.",
          decision: "Benchmarked CPU-optimized models (`bge-small-en-v1.5`, `MiniLM-L-6-v2`, `nli-deberta-v3-xsmall`) and pre-baked weights into the Docker image using CPU-only PyTorch wheels.",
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
      "Academic research prototype predicting 647 discharge medication labels across 3,058 EHR notes via a 7-model ensemble and BioMistral-7B QLoRA.",
    category: "Deep Learning",
    categories: ["Deep Learning", "Machine Learning", "Data Science", "Artificial Intelligence"],
    projectType: "ML / Research System",
    featured: true,
    featuredOrder: 2,
    year: "2026",
    status: "Research Prototype",
    cardTechnologies: ["Python", "PyTorch", "Transformers", "Scikit-learn"],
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
    coverImage: {
      src: "/images/projects/medrec/cover.jpg",
      alt: "Technical illustration for MedRec Ensemble clinical NLP pipeline",
      isScreenshot: false,
    },
    visualTheme: {
      accent: "violet",
      badge: "Academic Research Prototype",
      domainLabel: "Clinical NLP & Deep Learning",
    },
    caseStudy: {
      overview:
        "An academic research prototype (not a clinically validated product) for multilabel discharge medication prediction from Electronic Health Record (EHR) notes over a corpus of 3,058 hospital admissions and a 647-label medication vocabulary. It benchmarks seven classical ML, sequence deep learning, and biomedical transformer models, fuses them via validation-locked ensemble weights, and serves plain-language drug explanations through a decoupled BioMistral-7B QLoRA adapter.",
      problemStatement:
        "Clinical discharge summaries contain dense, domain-specific terminology across hundreds of candidate medications with severe class imbalance, while raw predicted drug names lack patient-friendly explanations.",
      objective:
        "Evaluate classical, recurrent, and biomedical transformer architectures on 647-label EHR prediction, calibrate reproducible ensemble weights on a validation split, and decouple natural-language description generation from prediction scoring.",
      proposedSolution:
        "Trained seven models (XGBoost, Random Forest, Logistic Regression over TF-IDF, BiLSTM, Bio_ClinicalBERT, BioBERT v1.1, and BioMistral) across 2,518 training admissions, locked ensemble weights and threshold (0.325) on 270 validation cases, and served inference plus decoupled BioMistral-7B QLoRA (`checkpoint-58`) descriptions via FastAPI (`live_app.py`).",
      keyFeatures: [
        "3,058-admission EHR working corpus split into 2,518 training, 270 validation, and 270 held-out test records.",
        "Fixed 647-label binary multilabel medication vocabulary (`labels.json`) shared across all seven predictive models.",
        "Validation-locked linear probability ensemble (`w_RF=0.618031`, `w_LR=0.316508`, `w_ClinicalBERT=0.04`, `w_BioBERT=0.016993`, `w_XGB=0.008469`) at decision threshold `0.325`.",
        "Decoupled BioMistral-7B + QLoRA explanation pipeline generating clinical uses and side effects strictly from predicted medication names.",
        "FastAPI inference server (`live_app.py`) with complete empirical audit artifacts (`results/` CSVs, JSON summaries, `.npy` probability matrices).",
      ],
      architectureStages: [
        { label: "EHR Clinical Notes", detail: "3,058 admissions tokenized / TF-IDF vectorized across 647 medication labels", layer: "Data" },
        { label: "7-Model Bank", detail: "LR, Random Forest, XGBoost, BiLSTM, ClinicalBERT, BioBERT, BioMistral", layer: "AI / Engine" },
        { label: "Locked Weighted Ensemble", detail: "Continuous probability fusion + t = 0.325 threshold calibration", layer: "AI / Engine" },
        { label: "FastAPI + BioMistral QLoRA", detail: "live_app.py inference + decoupled patient-friendly medication descriptions", layer: "API" },
      ],
      workflowSteps: [
        "Preprocess EHR discharge notes and map ground truth to the fixed 647-label binary vocabulary.",
        "Train and extract per-label probability matrices independently across all seven models.",
        "Optimize and lock ensemble weights on the 270-case validation split prior to thresholding.",
        "Apply locked threshold `t = 0.325` to output final recommended medication sets.",
        "Pass predicted medication names to the decoupled BioMistral-7B QLoRA adapter / knowledge store for plain-language explanations.",
      ],
      implementationDetails: [
        "Saved per-model `.npy` probability matrices under `model_probabilities/` for reproducible weight search and alignment audits.",
        "Stored locked weights (`FINAL_LOCKED_ENSEMBLE.json`), case-level false positive/negative audits, and comparison tables in `results/`.",
        "Includes explicit academic research prototype disclaimer clarifying outputs do not replace physician judgment.",
      ],
      challengesAndDecisions: [
        {
          challenge: "Preventing generative LLM hallucinations from altering clinical medication predictions.",
          decision: "Decoupled BioMistral-7B QLoRA (`checkpoint-58`) from the scoring stage so it receives only thresholded medication names and never modifies probabilities.",
        },
        {
          challenge: "Combining sparse classical models and dense biomedical transformers across 647 imbalanced labels.",
          decision: "Fused continuous per-label probabilities via validation-locked linear weights before applying the calibrated 0.325 decision boundary.",
        },
      ],
      outcomes: [
        "Logistic Regression achieved the highest individual validation Micro-F1 of 95.15% (Jaccard 90.75%), followed by BioBERT (94.83%) and BiLSTM (94.48%).",
        "Delivered an auditable academic research prototype with full model comparison matrices and patient-friendly explanations.",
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
    title: "AutoNova Lead & Outreach Platform",
    subtitle: "Automated B2B Lead Discovery, Verification & n8n Campaign System",
    shortDescription:
      "End-to-end B2B automation suite combining a FastAPI lead discovery and verification pipeline with a React + Express n8n outreach console.",
    category: "Automation",
    categories: ["Automation", "Software Engineering", "Full-Stack Development"],
    projectType: "Automation Pipeline",
    featured: true,
    featuredOrder: 3,
    year: "2026",
    status: "Completed",
    cardTechnologies: ["Python", "FastAPI", "React", "n8n"],
    technologies: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "BeautifulSoup4",
      "APScheduler",
      "OpenAI API",
      "React",
      "Node.js",
      "Express.js",
      "n8n",
      "Google Sheets API",
      "Docker",
    ],
    githubUrl: "https://github.com/Vinay-Yadav-07/Lead-Generation-System",
    secondaryRepos: [
      {
        label: "Outreach Dashboard & n8n Console Repo",
        url: "https://github.com/Vinay-Yadav-07/AI-Powered-Cold-Email-Outreach-System-Autonova",
      },
    ],
    coverImage: {
      src: "/images/projects/autonova/cover.jpg",
      alt: "Technical illustration for AutoNova B2B lead and outreach pipeline",
      isScreenshot: false,
    },
    visualTheme: {
      accent: "cyan",
      badge: "Internship · AutoNova",
      domainLabel: "Automation & Backend Systems",
    },
    caseStudy: {
      overview:
        "Developed during my AI Automation Internship at AutoNova AI Automation Agency, this unified system spans two complementary modules across GitHub: (1) a Python/FastAPI Lead Discovery, Enrichment & Verification Engine (`Lead-Generation-System`) and (2) a React 19 + Express Cold-Email Outreach & n8n Monitoring Console (`AI-Powered-Cold-Email-Outreach-System-Autonova`).",
      problemStatement:
        "B2B prospecting requires coordinating ICP company discovery, website scraping, multi-provider contact verification, confidence scoring, bulk CSV onboarding, and n8n cold-email sequences without data loss or manual spreadsheet errors.",
      objective:
        "Build modular backend services and operational dashboards that automate lead discovery, verify contact deliverability, score lead quality, and coordinate timezone-safe cold outreach.",
      proposedSolution:
        "Split the architecture cleanly into a FastAPI + SQLAlchemy discovery/verification pipeline (Docker-ready) and an Express + React 19 campaign console backed by Google Sheets persistence and n8n webhook triggers.",
      keyFeatures: [
        "Module 1 (Lead Discovery & Verification): ICP-driven company search (`config/icp.json`), website & directory parsing (`BeautifulSoup4`, `tracxn_scraper.py`, `inc42_parser.py`), Hunter.io / Abstract API / Numverify contact verification, and lead confidence scoring.",
        "Module 1 (Scheduled Outreach): APScheduler campaign delivery constrained to recipient business hours via `timezone_lookup.py`, with safe dry-run simulation when SMTP credentials are absent.",
        "Module 1 (Safe Data Controls): Append-only discovery runs plus single and filtered bulk deletion with cascade cleanup.",
        "Module 2 (Outreach Console): React 19 + Recharts + TanStack Query dashboard for analytics, sequence tracking, activity logs, and unsubscribes.",
        "Module 2 (CSV & n8n Sync): Bulk CSV validation (`csv-parse` + `multer`), Google Sheets persistence, and automatic n8n webhook triggers (`N8N_WEBHOOK_URL`).",
      ],
      architectureStages: [
        { label: "React Operational UIs", detail: "Lead Pipeline SPA (Vite) + Outreach Analytics Console (Recharts & TanStack Query)", layer: "Client" },
        { label: "FastAPI & Express APIs", detail: "Python scraping/verification endpoints + Node/Express CSV, auth & webhook server", layer: "API" },
        { label: "Enrichment & n8n Engine", detail: "BS4 scrapers, OpenAI email writer, Hunter/Abstract/Numverify, APScheduler, n8n", layer: "AI / Engine" },
        { label: "SQLite & Google Sheets", detail: "SQLAlchemy relational tables (Company, Lead, Evidence, OutreachLog) + Sheets sync", layer: "Data" },
      ],
      workflowSteps: [
        "Load Ideal Customer Profile criteria (`config/icp.json`) and discover target companies across search and startup directories.",
        "Crawl corporate pages to extract decision-makers, emails, and supporting evidence into SQLite.",
        "Validate emails and phone numbers via Hunter.io, Abstract API, and Numverify, then compute a lead confidence score.",
        "Import or sync qualified leads via CSV/Google Sheets and trigger automated n8n outreach webhooks or APScheduler sequences.",
        "Monitor campaign analytics, sequence logs, and unsubscribes through the password-protected dashboard.",
      ],
      implementationDetails: [
        "Multi-stage `Dockerfile` and `render.yaml` Blueprint for containerizing the FastAPI + React lead engine.",
        "Detailed engineering docs in `docs/` (`architecture.md`, `api_contract.md`, `database_schema.md`, `pipeline_design.md`).",
        "Constant-time (`crypto.timingSafeEqual`) dashboard credential checks and security headers in the Express outreach server.",
      ],
      challengesAndDecisions: [
        {
          challenge: "Testing outbound email workflows safely without sending live emails during development.",
          decision: "Implemented an automatic dry-run simulation mode in `outreach.py` whenever SMTP credentials are unset, preserving full pipeline telemetry.",
        },
        {
          challenge: "Keeping automated n8n workflows and human operators synchronized on lead state.",
          decision: "Connected the Express dashboard directly to Google Sheets via service-account auth and fired outbound n8n webhooks on new lead imports.",
        },
      ],
      outcomes: [
        "Delivered two complementary repositories covering the full B2B automation lifecycle from scraping and verification to n8n outreach monitoring.",
      ],
    },
  },
  {
    slug: "playagain",
    repoName: "Play_Again",
    title: "PlayAgain",
    subtitle: "Peer-to-Peer Campus Sports Equipment Exchange",
    shortDescription:
      "Full-stack TypeScript marketplace for students to buy, swap, or rent sports gear with JWT auth, Prisma ORM, and 21 Supertest API tests.",
    category: "Full-Stack Development",
    categories: ["Full-Stack Development", "Software Engineering"],
    projectType: "Full-Stack Web App",
    featured: true,
    featuredOrder: 4,
    year: "2026",
    status: "Completed",
    cardTechnologies: ["React", "TypeScript", "Express.js", "Prisma"],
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
    coverImage: {
      src: "/images/projects/playagain/01_landing_page.png",
      alt: "PlayAgain marketplace landing page screenshot",
      isScreenshot: true,
    },
    visualTheme: {
      accent: "emerald",
      badge: "TypeScript Full-Stack",
      domainLabel: "Full-Stack Marketplace",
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
    slug: "udyamsaarthi",
    repoName: "UdyamSaarthi-AI-Driven-Scheme-Matching-for-Marginalized-Entrepreneurs",
    title: "UdyamSaarthi",
    subtitle: "AI Scheme Matching & Channel Partner Locator (SIH 2026)",
    shortDescription:
      "Full-stack platform (SIH26092) matching entrepreneurs to government schemes with rule-based ranking, EMI math, and bilingual Leaflet maps.",
    category: "Full-Stack Development",
    categories: ["Full-Stack Development", "Data Science", "Artificial Intelligence"],
    projectType: "Full-Stack AI System",
    featured: true,
    featuredOrder: 5,
    year: "2026",
    status: "Completed",
    cardTechnologies: ["React", "FastAPI", "SQLite", "Pandas"],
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
    coverImage: {
      src: "/images/projects/udyamsaarthi/cover.jpg",
      alt: "Technical illustration for UdyamSaarthi scheme matching and geospatial locator",
      isScreenshot: false,
    },
    visualTheme: {
      accent: "emerald",
      badge: "SIH26092 · Civic-Tech",
      domainLabel: "Full-Stack & Data Platform",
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
    slug: "wanderlust",
    repoName: "WanderlustProject",
    title: "Wanderlust",
    subtitle: "Full-Stack Travel Stay & Geolocation Listing Platform",
    shortDescription:
      "MVC travel listing web app built with Node.js, Express 5, MongoDB, Passport.js authentication, Mapbox geocoding, and Cloudinary.",
    category: "Full-Stack Development",
    categories: ["Full-Stack Development", "Software Engineering"],
    projectType: "Full-Stack Web App",
    featured: true,
    featuredOrder: 6,
    year: "2026",
    status: "Completed",
    cardTechnologies: ["Node.js", "Express.js", "MongoDB", "Mapbox"],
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
    coverImage: {
      src: "/images/projects/wanderlust/cover.jpg",
      alt: "Technical illustration for Wanderlust travel accommodation platform",
      isScreenshot: false,
    },
    visualTheme: {
      accent: "amber",
      badge: "Node.js + MongoDB MVC",
      domainLabel: "MVC Web Architecture",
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
    slug: "gymguard",
    repoName: "GymGuard-Injury_Risk_Prediction_System",
    title: "GymGuard",
    subtitle: "Bayesian Network Workout Injury Risk Prediction System",
    shortDescription:
      "Probabilistic ML web app using a pgmpy Bayesian Network over biometric and intensity metrics to assess injury risk and recovery plans.",
    category: "Machine Learning",
    categories: ["Machine Learning", "Data Science", "Full-Stack Development"],
    projectType: "ML / Research System",
    featured: false,
    year: "2026",
    status: "Completed",
    cardTechnologies: ["Python", "Flask", "pgmpy", "Scikit-learn"],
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
    coverImage: {
      src: "/images/projects/gymguard/model_evaluation.png",
      alt: "GymGuard Bayesian Network evaluation metrics and charts",
      isScreenshot: true,
    },
    visualTheme: {
      accent: "indigo",
      badge: "Bayesian Network",
      domainLabel: "Probabilistic ML & Analytics",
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
      "Diagnostic ML web app pairing a Bayesian Network for symptom inference with a Hidden Markov Model for multi-day stage forecasting.",
    category: "Machine Learning",
    categories: ["Machine Learning", "Data Science", "Artificial Intelligence"],
    projectType: "ML / Research System",
    featured: false,
    year: "2026",
    status: "Completed",
    cardTechnologies: ["Python", "Flask", "pgmpy", "hmmlearn"],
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
    coverImage: {
      src: "/images/projects/meddiag/cover.jpg",
      alt: "Technical illustration for MedDiag AI Bayesian Network and HMM system",
      isScreenshot: false,
    },
    visualTheme: {
      accent: "violet",
      badge: "Bayesian + HMM",
      domainLabel: "Probabilistic Graphical Models",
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
      "15-rule Mamdani Fuzzy Inference engine scoring review sentiment with 3D control surfaces and Streamlit, Gradio, and HTML UIs.",
    category: "Data Science",
    categories: ["Data Science", "Artificial Intelligence"],
    projectType: "ML / Research System",
    featured: false,
    year: "2026",
    status: "Completed",
    cardTechnologies: ["Python", "scikit-fuzzy", "Pandas", "Streamlit"],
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
    coverImage: {
      src: "/images/projects/fuzzymind/cover.jpg",
      alt: "Technical illustration for FuzzyMind Mamdani Fuzzy Inference System",
      isScreenshot: false,
    },
    visualTheme: {
      accent: "amber",
      badge: "Mamdani Fuzzy FIS",
      domainLabel: "Data Analysis & Soft Computing",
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
    subtitle: "Cloud Photo Gallery with Quota Tracking & Edge Functions",
    shortDescription:
      "Deployed React + TypeScript + Supabase cloud photo gallery with 500MB per-user quota guards, shareable links, and Edge Function AI tagging.",
    category: "Full-Stack Development",
    categories: ["Full-Stack Development", "Software Engineering", "Artificial Intelligence"],
    projectType: "Full-Stack Web App",
    featured: false,
    year: "2026",
    status: "Deployed",
    cardTechnologies: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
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
    coverImage: {
      src: "/images/projects/skysnap/cover.jpg",
      alt: "Technical illustration for Sky Snap Essence cloud photo gallery",
      isScreenshot: false,
    },
    visualTheme: {
      accent: "cyan",
      badge: "Deployed on Vercel",
      domainLabel: "Cloud Full-Stack App",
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
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const allProjectCategories: ProjectCategory[] = [
  "Software Engineering",
  "Full-Stack Development",
  "Artificial Intelligence",
  "Machine Learning",
  "Deep Learning",
  "Data Science",
  "Automation",
];

export const allProjectTypes: ProjectType[] = [
  "Full-Stack AI System",
  "ML / Research System",
  "Full-Stack Web App",
  "Automation Pipeline",
];
