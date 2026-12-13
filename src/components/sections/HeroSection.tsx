"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  Brain,
  CheckCircle2,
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
      className="relative overflow-hidden border-b border-zinc-200/80 bg-white bg-grid-pattern dark:border-white/[0.07] dark:bg-[#09090b]"
    >
      {/* Tasteful ambient radial mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-15%,rgba(79,70,229,0.1),transparent)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_-15%,rgba(99,102,241,0.18),transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <motion.div {...fadeProps} className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-indigo-500/20 bg-indigo-50 px-3.5 py-1.5 dark:border-indigo-400/25 dark:bg-indigo-500/10">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-wider text-indigo-700 dark:text-indigo-200">
                {profile.heroEyebrow}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-zinc-50 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Building intelligent applications and solving real-world problems through{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-300 dark:to-sky-400">
                software, AI and data.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-lg">
              {profile.heroSubheadline}
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Final-year B.Tech Information Technology student at VIT Mumbai (CGPI{" "}
              <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-200">
                9.84
              </span>
              ) with industry internship experience in software engineering, AI automation, and
              Python data pipelines.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={profile.resumeUrl}
                download={profile.resumeDownloadName}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-900 shadow-xs transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/[0.14] dark:bg-white/[0.04] dark:text-zinc-100 dark:shadow-none dark:hover:border-white/25 dark:hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-indigo-600 dark:text-indigo-300" />
                <span>Download Resume</span>
              </a>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.05] dark:hover:text-white"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-zinc-200/80 pt-6 text-sm text-zinc-600 dark:border-white/[0.07] dark:text-zinc-400">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
                <span>LinkedIn</span>
              </a>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                {profile.location}
              </span>
            </div>
          </motion.div>

          {/* Right column: Elevated Identity + Balanced 4-Domain Card */}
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
            <div className="card-elevated overflow-hidden rounded-2xl border border-zinc-200/90 bg-white dark:border-white/[0.1] dark:bg-[#111116]">
              {/* Identity header */}
              <div className="flex items-center gap-4 border-b border-zinc-200/80 bg-[#f8f9fc] p-5 dark:border-white/[0.08] dark:bg-[#15151c]">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 ring-2 ring-indigo-500/15 dark:border-white/[0.15] dark:bg-zinc-900 dark:ring-indigo-400/20">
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
                  <p className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium leading-snug text-indigo-600 dark:text-indigo-300">
                    {profile.title}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                    <span className="rounded-md bg-indigo-500/10 px-2 py-0.5 font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">
                      CGPI 9.84
                    </span>
                    <span className="rounded-md bg-zinc-200/70 px-2 py-0.5 dark:bg-white/[0.06]">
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
                  className="grid grid-cols-2 gap-1 rounded-xl border border-zinc-200 bg-zinc-100/90 p-1 dark:border-white/[0.07] dark:bg-[#0a0a0e] sm:grid-cols-4"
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
                        className={`relative flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors ${
                          isSelected
                            ? "text-indigo-700 dark:text-indigo-100"
                            : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="hero-domain-pill"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-white shadow-xs dark:bg-indigo-500/20 dark:shadow-none"
                          />
                        )}
                        <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                        <span className="relative z-10 truncate">{tab.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated domain details */}
                <div className="mt-4 min-h-[196px] rounded-xl border border-zinc-200/80 bg-[#f8f9fc] p-4 dark:border-white/[0.07] dark:bg-[#0b0b10]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentTab.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                    >
                      <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                        {currentTab.label}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {currentTab.summary}
                      </p>

                      <ul className="mt-3.5 space-y-1.5 border-t border-zinc-200/80 pt-3 text-xs text-zinc-700 dark:border-white/[0.06] dark:text-zinc-300">
                        {currentTab.focusAreas.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {currentTab.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Clean hairline metrics strip */}
                <div className="mt-4 grid grid-cols-3 divide-x divide-zinc-200 border-t border-zinc-200/80 pt-4 text-center dark:divide-white/[0.08] dark:border-white/[0.07]">
                  <div className="px-2">
                    <p className="font-mono text-base font-semibold text-zinc-950 dark:text-zinc-100">
                      9.84
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">B.Tech CGPI</p>
                  </div>
                  <div className="px-2">
                    <p className="font-mono text-base font-semibold text-zinc-950 dark:text-zinc-100">
                      2
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Internships</p>
                  </div>
                  <div className="px-2">
                    <p className="font-mono text-base font-semibold text-zinc-950 dark:text-zinc-100">
                      {projects.length}
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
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
