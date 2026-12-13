"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  Brain,
  Download,
  Layers,
  Mail,
  MapPin,
  Workflow,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const domainTabs = [
  {
    id: "fullstack",
    shortLabel: "Full-Stack",
    label: "Full-Stack Development",
    icon: Layers,
    summary:
      "End-to-end web applications, RESTful APIs, authentication, and relational/document schemas built for reliability.",
    focusAreas: ["React & Next.js UIs", "FastAPI & Express APIs", "PostgreSQL / MongoDB / SQLite"],
    stack: ["Java", "Python", "TypeScript", "React", "Next.js", "Node.js"],
  },
  {
    id: "aiml",
    shortLabel: "AI / ML",
    label: "AI / Machine Learning",
    icon: Brain,
    summary:
      "Applied NLP, deep learning ensembles, probabilistic graphical models, and evidence-grounded RAG workflows.",
    focusAreas: ["Model Training & Ensembles", "Grounded RAG Pipelines", "Evaluation & Verification"],
    stack: ["PyTorch", "Transformers", "Scikit-learn", "LangGraph", "LLMs"],
  },
  {
    id: "datascience",
    shortLabel: "Data Science",
    label: "Data Science",
    icon: BarChart3,
    summary:
      "Structured data cleaning, validation pipelines, exploratory analysis, feature engineering, and model benchmarking.",
    focusAreas: ["Cleaning & Validation", "Exploratory Analysis", "Predictive Modeling"],
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Visualization"],
  },
  {
    id: "automation",
    shortLabel: "Automation",
    label: "Automation",
    icon: Workflow,
    summary:
      "Resilient Python scraping pipelines, scheduled workflows, API integrations, and n8n-driven process automation.",
    focusAreas: ["Web & Data Extraction", "API & Webhook Workflows", "Automated Reporting"],
    stack: ["Selenium", "FastAPI", "n8n", "SQLAlchemy", "APScheduler"],
  },
] as const;

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<(typeof domainTabs)[number]["id"]>("fullstack");
  const shouldReduceMotion = useReducedMotion();
  const currentTab = domainTabs.find((t) => t.id === activeTab) ?? domainTabs[0];

  const fadeProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-200 bg-grid-pattern dark:border-white/[0.07]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_65%_50%_at_50%_-10%,rgba(79,70,229,0.1),transparent)] dark:bg-[radial-gradient(ellipse_65%_50%_at_50%_-10%,rgba(99,102,241,0.16),transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <motion.div {...fadeProps} className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 dark:border-indigo-400/25">
              <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              <span className="font-mono text-xs font-medium tracking-wider text-indigo-700 dark:text-indigo-200">
                {profile.heroEyebrow}
              </span>
            </div>

            <h1 className="mt-6 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl lg:leading-[1.1]">
              {profile.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-lg">
              {profile.heroSubheadline}
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Final-year B.Tech Information Technology student at VIT Mumbai (CGPI{" "}
              <span className="font-mono font-medium text-zinc-900 dark:text-zinc-200">9.84</span>)
              with internship experience in software engineering, AI automation, and Python data
              pipelines.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={profile.resumeUrl}
                download={profile.resumeDownloadName}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-100 dark:border-white/[0.14] dark:bg-white/[0.04] dark:text-zinc-100 dark:hover:border-white/25 dark:hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-indigo-600 dark:text-indigo-300" />
                <span>Download Resume</span>
              </a>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.08] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-zinc-200 pt-6 text-sm text-zinc-600 dark:border-white/[0.07] dark:text-zinc-400">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
                <span>LinkedIn</span>
              </a>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                {profile.location}
              </span>
            </div>
          </motion.div>

          {/* Right column: Identity + Balanced 4-Domain Overview */}
          <motion.div
            {...(shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 18 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] as const },
                })}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-white/[0.1] dark:bg-[#111116] dark:shadow-none">
              {/* Identity header */}
              <div className="flex items-center gap-4 border-b border-zinc-200 bg-zinc-50 p-5 dark:border-white/[0.08] dark:bg-[#15151c]">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-white/[0.15] dark:bg-zinc-900">
                  <Image
                    src={profile.portraitUrl}
                    alt="Vinay Yadav, Software Engineer"
                    fill
                    priority
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-indigo-600 dark:text-indigo-300">
                    {profile.title}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                    <span className="rounded bg-indigo-500/10 px-2 py-0.5 font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">
                      CGPI 9.84
                    </span>
                    <span className="rounded bg-zinc-200/70 px-2 py-0.5 dark:bg-white/[0.05]">
                      VIT Mumbai · 2023–2027
                    </span>
                  </div>
                </div>
              </div>

              {/* 4 Balanced Engineering Domains */}
              <div className="p-5">
                <div
                  role="tablist"
                  aria-label="Core engineering domains"
                  className="grid grid-cols-2 gap-1.5 rounded-lg border border-zinc-200 bg-zinc-100 p-1 dark:border-white/[0.07] dark:bg-[#0a0a0e] sm:grid-cols-4"
                >
                  {domainTabs.map((tab) => {
                    const Icon = tab.icon;
                    const isSelected = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-[11px] font-medium transition-colors ${
                          isSelected
                            ? "bg-white text-indigo-700 shadow-xs dark:bg-indigo-500/20 dark:text-indigo-100 dark:shadow-none"
                            : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{tab.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Clean, non-scrolling domain panel */}
                <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-white/[0.07] dark:bg-[#0b0b10]">
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {currentTab.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {currentTab.summary}
                  </p>

                  <ul className="mt-3.5 space-y-1.5 border-t border-zinc-200 pt-3 text-xs text-zinc-700 dark:border-white/[0.06] dark:text-zinc-300">
                    {currentTab.focusAreas.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {currentTab.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Verified Metrics */}
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-zinc-200 pt-4 text-center dark:border-white/[0.07]">
                  <div className="rounded-lg bg-zinc-100/80 px-2 py-2 dark:bg-white/[0.02]">
                    <p className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      9.84
                    </p>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">B.Tech CGPI</p>
                  </div>
                  <div className="rounded-lg bg-zinc-100/80 px-2 py-2 dark:bg-white/[0.02]">
                    <p className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      2
                    </p>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">Internships</p>
                  </div>
                  <div className="rounded-lg bg-zinc-100/80 px-2 py-2 dark:bg-white/[0.02]">
                    <p className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {projects.length}
                    </p>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      Projects Showcased
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
