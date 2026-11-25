"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Cpu,
  Download,
  Layers,
  Mail,
  MapPin,
  Workflow,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { profile } from "@/data/profile";

const workspaceTabs = [
  {
    id: "ai",
    label: "AI & RAG",
    icon: Cpu,
    title: "Evidence-Grounded Multi-Agent Pipeline",
    snippet: `graph.add_node("query_analyzer", analyze_intent)
graph.add_node("hybrid_retrieval", pgvector_fts_rrf)
graph.add_node("sufficiency_gate", check_evidence_score)
graph.add_node("claim_verifier", nli_deberta_judge)`,
    meta: "LangGraph · pgvector · DeBERTa NLI · FastAPI",
  },
  {
    id: "fullstack",
    label: "Full-Stack",
    icon: Layers,
    title: "Type-Safe Web & API Architecture",
    snippet: `export async function GET(req: NextRequest) {
  const session = await verifySupabaseJWT(req);
  const items = await prisma.listing.findMany({
    where: { status: "AVAILABLE" },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ items });
}`,
    meta: "Next.js 16 · React 19 · TypeScript · Prisma",
  },
  {
    id: "automation",
    label: "Automation",
    icon: Workflow,
    title: "B2B Discovery & Data Pipelines",
    snippet: `companies = discover_companies(icp_config)
enriched = verify_contacts(companies, providers=["hunter", "abstract"])
scored = score_confidence(enriched)
schedule_outreach(scored, respect_timezone=True)`,
    meta: "Python · FastAPI · Selenium · Pandas · n8n",
  },
] as const;

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<(typeof workspaceTabs)[number]["id"]>("ai");
  const shouldReduceMotion = useReducedMotion();
  const currentTab = workspaceTabs.find((t) => t.id === activeTab) ?? workspaceTabs[0];

  const fadeProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.07] bg-grid-pattern"
    >
      {/* Subtle top radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_65%_50%_at_50%_-10%,rgba(99,102,241,0.18),transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Value proposition */}
          <motion.div {...fadeProps} className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="font-mono text-xs font-medium tracking-wider text-indigo-200">
                {profile.heroEyebrow}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {profile.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
              {profile.heroSubheadline}
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              {profile.brandTagline} Final-year B.Tech IT student at VIT Mumbai (CGPI{" "}
              <span className="font-mono text-zinc-200">9.84</span>) with industry internship
              experience in AI automation and Python data pipelines.
            </p>

            {/* Primary CTA group */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-400"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={profile.resumeUrl}
                download={profile.resumeDownloadName}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-indigo-300" />
                <span>Download Resume</span>
              </a>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Social & Location strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.07] pt-6 text-sm text-zinc-400">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-zinc-300" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-zinc-300" />
                <span>LinkedIn</span>
              </a>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                {profile.location}
              </span>
            </div>
          </motion.div>

          {/* Right column: Portrait + Interactive Engineering Workspace */}
          <motion.div
            {...(shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 18 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const },
                })}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#101015]/95 shadow-2xl">
              {/* Identity header with real portrait */}
              <div className="flex items-center gap-4 border-b border-white/[0.08] bg-[#14141b] p-4 sm:p-5">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/[0.15] bg-zinc-900">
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
                  <p className="truncate text-base font-semibold text-zinc-100">
                    {profile.name}
                  </p>
                  <p className="truncate text-xs text-indigo-300">{profile.title}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-zinc-400">
                    <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-zinc-200">
                      CGPI 9.84
                    </span>
                    <span className="rounded bg-white/[0.05] px-1.5 py-0.5">
                      VIT Mumbai &apos;27
                    </span>
                  </div>
                </div>
              </div>

              {/* Interactive Focus Switcher */}
              <div className="p-4 sm:p-5">
                <div
                  role="tablist"
                  aria-label="Engineering focus areas"
                  className="grid grid-cols-3 gap-1.5 rounded-lg border border-white/[0.07] bg-[#0a0a0e] p-1"
                >
                  {workspaceTabs.map((tab) => {
                    const Icon = tab.icon;
                    const isSelected = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
                          isSelected
                            ? "bg-indigo-500/20 text-indigo-200"
                            : "text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-zinc-200">{currentTab.title}</p>
                    <span className="font-mono text-[10px] text-zinc-500">architecture</span>
                  </div>

                  <pre className="mt-2.5 overflow-x-auto rounded-lg border border-white/[0.07] bg-[#08080b] p-3.5 font-mono text-[11px] leading-relaxed text-zinc-300">
                    <code>{currentTab.snippet}</code>
                  </pre>

                  <p className="mt-3 font-mono text-[11px] text-zinc-400">{currentTab.meta}</p>
                </div>

                {/* Verified snapshot metrics */}
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-4 text-center">
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2 py-2">
                    <p className="font-mono text-sm font-semibold text-zinc-100">9.84</p>
                    <p className="text-[10px] text-zinc-400">B.Tech CGPI</p>
                  </div>
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2 py-2">
                    <p className="font-mono text-sm font-semibold text-zinc-100">2</p>
                    <p className="text-[10px] text-zinc-400">Internships</p>
                  </div>
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2 py-2">
                    <p className="font-mono text-sm font-semibold text-zinc-100">12</p>
                    <p className="text-[10px] text-zinc-400">Built Projects</p>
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
