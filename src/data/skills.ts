export interface SkillDomain {
  id: string;
  title: string;
  focus: string;
  core: string[];
  additional: string[];
}

export const skillDomains: SkillDomain[] = [
  {
    id: "software-fullstack",
    title: "Software Engineering & Full-Stack",
    focus: "Application development, backend APIs, database design & clean architecture.",
    core: [
      "Java",
      "Python",
      "JavaScript",
      "TypeScript",
      "SQL",
      "C",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
    ],
    additional: [
      "HTML5 & CSS3",
      "Tailwind CSS",
      "MongoDB",
      "MySQL",
      "SQLite",
      "Supabase",
      "Prisma",
      "Git & GitHub",
    ],
  },
  {
    id: "ai-ml",
    title: "Artificial Intelligence & Machine Learning",
    focus: "AI-powered applications, retrieval pipelines, NLP, and model evaluation.",
    core: [
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "LangGraph",
      "PyTorch",
      "Transformers",
      "Scikit-learn",
      "Prompt Engineering",
    ],
    additional: [
      "LangChain",
      "ChromaDB",
      "OpenAI / Gemini / Groq APIs",
      "XGBoost",
      "TensorFlow / Keras",
      "BioMistral-7B (QLoRA)",
      "pgmpy",
    ],
  },
  {
    id: "data-science",
    title: "Data Science & Data Engineering",
    focus: "Data cleaning, feature engineering, predictive modeling & evaluation.",
    core: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Data Cleaning & Preprocessing",
      "Exploratory Data Analysis",
      "Model Evaluation",
    ],
    additional: [
      "Feature Engineering",
      "Data Visualization (Matplotlib, Seaborn, Recharts)",
      "Data Automation Pipelines",
      "Jupyter Notebook",
      "Streamlit",
    ],
  },
  {
    id: "automation-backend",
    title: "Automation & Backend Systems",
    focus: "Web automation, structured data extraction, API integrations & workflows.",
    core: [
      "Python Automation",
      "Selenium WebDriver",
      "FastAPI",
      "n8n Workflow Automation",
      "REST APIs",
      "SQLAlchemy",
      "SQLite",
    ],
    additional: [
      "BeautifulSoup4",
      "APScheduler",
      "External API Integrations",
      "Docker",
      "pytest & Vitest",
    ],
  },
];
