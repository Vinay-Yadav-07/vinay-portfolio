export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "autonova",
    role: "AI Automation Intern",
    company: "AutoNova AI Automation Agency",
    period: "May 2026 – July 2026",
    location: "Remote / Mumbai",
    type: "Internship",
    summary:
      "Engineered AI-driven B2B lead generation, contact verification, and personalized cold email outreach systems.",
    highlights: [
      "Developed AI-powered lead generation and cold email automation workflows using Python, FastAPI, AI APIs, and n8n.",
      "Built backend services for automated lead discovery, multi-source contact verification, lead scoring, and AI-driven email personalisation.",
      "Integrated external APIs, Google Sheets persistence, and webhook-triggered workflows, contributing to end-to-end testing and debugging.",
    ],
    technologies: ["Python", "FastAPI", "AI APIs", "n8n", "React", "Express.js", "SQLite"],
  },
  {
    id: "microcom",
    role: "Data Science Intern",
    company: "MicroCom Data Centre",
    period: "January 2026 – March 2026",
    location: "Mumbai",
    type: "Internship",
    summary:
      "Built automated web extraction and Pandas data processing pipelines for financial and credit-rating intelligence.",
    highlights: [
      "Developed Python and Selenium WebDriver automation scripts to extract structured financial and credit-rating data from external websites.",
      "Built Pandas-based data pipelines for cleaning, schema validation, transformation, and automated Excel report generation.",
      "Improved extraction reliability through structured error handling, retry controls, and automated data integrity checks.",
    ],
    technologies: ["Python", "Selenium WebDriver", "Pandas", "Data Pipelines", "Excel Automation"],
  },
];
