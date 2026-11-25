import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Layers,
  Star,
  Wrench,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { getProjectBySlug, projects } from "@/data/projects";
import { fetchRepoMetadata } from "@/lib/github";
import { ArchitectureDiagram } from "@/components/case-study/ArchitectureDiagram";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSlug =
    slug === "autonova-outreach-dashboard" ? "autonova-lead-generation" : slug;
  const project = getProjectBySlug(resolvedSlug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  if (slug === "autonova-outreach-dashboard") {
    redirect("/projects/autonova-lead-generation");
  }
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const repoMeta = await fetchRepoMetadata(project.repoName);
  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : null;

  return (
    <article className="min-h-screen bg-[#09090b] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb back link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Projects</span>
        </Link>

        {/* Header */}
        <header className="mt-6 border-b border-white/[0.08] pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 font-mono text-xs text-indigo-200">
              {project.category}
            </span>
            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-300">
              {project.projectType}
            </span>
            <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-400">
              {project.status}
            </span>
            {repoMeta && (
              <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300">
                <Star className="h-3 w-3 text-amber-300" />
                {repoMeta.stars} GitHub {repoMeta.stars === 1 ? "Star" : "Stars"}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg text-indigo-200/90 sm:text-xl">{project.subtitle}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-300">
            {project.caseStudy.overview}
          </p>

          {/* Action links */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-400"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View Repository</span>
            </a>

            {project.secondaryRepos?.map((repo) => (
              <a
                key={repo.url}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{repo.label}</span>
              </a>
            ))}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-4 py-2.5 text-sm font-medium text-emerald-200 transition-colors hover:border-emerald-400/60"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open Live Demo</span>
              </a>
            )}

            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
              <GitBranch className="h-3.5 w-3.5" />
              {project.repoName}
            </span>
          </div>
        </header>

        {/* Verified Metrics Banner (when available in repo) */}
        {project.caseStudy.metrics && project.caseStudy.metrics.length > 0 && (
          <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.caseStudy.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/[0.08] bg-[#111116] p-4"
              >
                <p className="font-mono text-xs text-zinc-400">{metric.label}</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-indigo-200">
                  {metric.value}
                </p>
                {metric.context && (
                  <p className="mt-1 text-xs text-zinc-500">{metric.context}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Screenshots Gallery (if genuine screenshots exist in repo) */}
        {project.screenshots && project.screenshots.length > 0 && (
          <section className="mt-12 space-y-4">
            <h2 className="text-xl font-semibold text-zinc-100">
              Application Screenshots &amp; Diagnostics
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#111116]"
                >
                  <div className="relative aspect-[16/10] w-full bg-zinc-950">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="border-t border-white/[0.07] px-4 py-3 text-xs text-zinc-400">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Problem, Objective, Proposed Solution */}
        <section className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-white/[0.08] bg-[#111116] p-6">
            <span className="font-mono text-xs uppercase tracking-wider text-indigo-400">
              Problem Statement
            </span>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {project.caseStudy.problemStatement}
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-[#111116] p-6">
            <span className="font-mono text-xs uppercase tracking-wider text-indigo-400">
              Objective
            </span>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {project.caseStudy.objective}
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-[#111116] p-6">
            <span className="font-mono text-xs uppercase tracking-wider text-indigo-400">
              Proposed Solution
            </span>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {project.caseStudy.proposedSolution}
            </p>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="mt-12 rounded-2xl border border-white/[0.08] bg-[#111116] p-6">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-indigo-400" />
            <h2 className="text-lg font-semibold text-zinc-100">Technology Stack</h2>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* System Architecture & Data Flow */}
        <section className="mt-12 space-y-4">
          <h2 className="text-xl font-semibold text-zinc-100">
            System Architecture &amp; Workflow
          </h2>
          <ArchitectureDiagram
            stages={project.caseStudy.architectureStages}
            workflowSteps={project.caseStudy.workflowSteps}
          />
        </section>

        {/* Key Features & Implementation Details */}
        <section className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.08] bg-[#111116] p-6">
            <h2 className="text-lg font-semibold text-zinc-100">Key Features</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
              {project.caseStudy.keyFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#111116] p-6">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-indigo-400" />
              <h2 className="text-lg font-semibold text-zinc-100">Implementation Details</h2>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
              {project.caseStudy.implementationDetails.map((detail) => (
                <li key={detail} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Challenges & Engineering Decisions */}
        <section className="mt-12 space-y-4">
          <h2 className="text-xl font-semibold text-zinc-100">
            Technical Challenges &amp; Engineering Decisions
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {project.caseStudy.challengesAndDecisions.map((item) => (
              <div
                key={item.challenge}
                className="rounded-xl border border-white/[0.08] bg-[#111116] p-6"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-amber-300">
                  Challenge
                </p>
                <p className="mt-2 text-sm font-medium text-zinc-100">{item.challenge}</p>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-emerald-300">
                  Engineering Decision
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{item.decision}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Outcomes */}
        <section className="mt-12 rounded-2xl border border-indigo-400/20 bg-indigo-500/[0.06] p-6">
          <h2 className="text-lg font-semibold text-zinc-100">Results &amp; Outcomes</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-200">
            {project.caseStudy.outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-300"
                />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Project navigation"
          className="mt-14 grid gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group rounded-xl border border-white/[0.08] bg-[#111116] p-4 transition-colors hover:border-white/20"
            >
              <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400">
                <ArrowLeft className="h-3.5 w-3.5" /> Previous Case Study
              </span>
              <p className="mt-1 font-semibold text-zinc-100 group-hover:text-indigo-200">
                {prevProject.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group rounded-xl border border-white/[0.08] bg-[#111116] p-4 text-right transition-colors hover:border-white/20"
            >
              <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400">
                Next Case Study <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <p className="mt-1 font-semibold text-zinc-100 group-hover:text-indigo-200">
                {nextProject.title}
              </p>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
