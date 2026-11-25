import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProjects, projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";

export function FeaturedProjectsSection() {
  return (
    <section
      id="projects"
      className="border-b border-white/[0.07] bg-[#0b0b0f] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-400">
                04 / Featured Projects
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
                Selected projects across software, AI &amp; automation.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
                Six representative projects spanning full-stack engineering, multi-agent AI,
                clinical deep learning, and backend automation. Open any case study for full
                architecture details.
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-indigo-400/35 bg-indigo-500/15 px-4 py-2.5 text-sm font-medium text-indigo-200 transition-colors hover:border-indigo-400/60 hover:bg-indigo-500/25 hover:text-white"
            >
              <span>All {projects.length} Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
