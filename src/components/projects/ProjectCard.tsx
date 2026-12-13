import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const displayedTech = project.cardTechnologies.slice(0, 4);

  return (
    <article className="card-elevated group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/30 dark:border-white/[0.08] dark:bg-[#111116] dark:hover:border-white/[0.2] dark:hover:bg-[#14141b]">
      <Link href={`/projects/${project.slug}`} className="block focus-visible:outline-none">
        <ProjectVisual project={project} priority={priority} />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-300">
            {project.category}
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
              project.status === "Deployed"
                ? "border-emerald-500/25 bg-emerald-50 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-200"
                : project.status === "Research Prototype"
                  ? "border-violet-500/25 bg-violet-50 text-violet-700 dark:border-violet-400/25 dark:bg-violet-500/10 dark:text-violet-200"
                  : "border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
            }`}
          >
            {project.status}
          </span>
        </div>

        <Link href={`/projects/${project.slug}`} className="mt-2.5 block">
          <h3 className="text-lg font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-200">
            {project.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.shortDescription}
        </p>

        {/* Maximum 3-4 key technologies */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {displayedTech.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-zinc-200/80 bg-[#f8f9fc] px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Clean action row */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-200/80 pt-4 dark:border-white/[0.07]">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-300 dark:hover:text-indigo-200"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo of ${project.title}`}
                className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-700 transition-colors hover:border-emerald-500/50 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-200 dark:hover:border-emerald-400/50"
              >
                <ExternalLink className="h-3 w-3" />
                <span>Live</span>
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${project.title}`}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
            >
              <GitHubIcon className="h-3 w-3" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
