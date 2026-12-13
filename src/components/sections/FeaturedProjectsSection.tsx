import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProjects, projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";

export function FeaturedProjectsSection() {
  return (
    <section
      id="projects"
      className="border-b border-zinc-200/80 bg-white py-20 dark:border-white/[0.07] dark:bg-[#09090b] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                04 / Featured Projects
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-zinc-100 sm:text-4xl">
                Selected projects across software, AI &amp; automation.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Six representative projects spanning full-stack engineering, multi-agent AI,
                clinical deep learning, and backend automation. Open any case study for full
                architecture details.
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-50 px-4 py-2.5 text-sm font-medium text-indigo-700 transition-colors hover:border-indigo-500/50 hover:bg-indigo-100 dark:border-indigo-400/35 dark:bg-indigo-500/15 dark:text-indigo-200 dark:hover:border-indigo-400/60 dark:hover:bg-indigo-500/25 dark:hover:text-white"
            >
              <span>All {projects.length} Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.05}>
              <ProjectCard project={project} priority={idx < 3} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
