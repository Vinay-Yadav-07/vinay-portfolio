export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Core implementation & querying languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "C"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Modern, accessible web interfaces",
    items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    subtitle: "APIs, auth & workflow services",
    items: ["FastAPI", "Node.js", "Express.js", "Flask", "REST APIs", "Prisma"],
  },
  {
    id: "databases",
    title: "Databases & Vector Stores",
    subtitle: "Relational, document & semantic storage",
    items: ["PostgreSQL (pgvector)", "Supabase", "MongoDB", "MySQL", "SQLite", "ChromaDB"],
  },
  {
    id: "ai-ml",
    title: "AI, NLP & Machine Learning",
    subtitle: "Agentic RAG, fine-tuning & probabilistic ML",
    items: [
      "Retrieval-Augmented Generation",
      "LangGraph",
      "Large Language Models",
      "PyTorch & Transformers",
      "Prompt Engineering",
      "Scikit-learn & XGBoost",
      "BioMistral-7B (QLoRA)",
      "pgmpy (Bayesian Networks)",
    ],
  },
  {
    id: "data-automation",
    title: "Data & Automation",
    subtitle: "Extraction, validation & workflow orchestration",
    items: ["Pandas", "NumPy", "Selenium", "n8n", "BeautifulSoup4", "APScheduler"],
  },
  {
    id: "tools",
    title: "Developer Tools & Testing",
    subtitle: "Version control, CI/CD & verification",
    items: ["Git", "GitHub", "Docker", "pytest", "Vitest", "Playwright", "Streamlit", "VS Code", "Jupyter"],
  },
];
