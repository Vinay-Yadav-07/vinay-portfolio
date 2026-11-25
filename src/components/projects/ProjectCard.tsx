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
  const displayedTech = project.technologies.slice(0, 5);
  const extraCount = project.technologies.length - displayedTech.length;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#111116] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.18] hover:bg-[#14141b]">
      <Link href={`/projects/${project.slug}`} className="block focus-visible:outline-none">
        <ProjectVisual project={project} priority={priority} />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium text-indigo-300">
            {project.category}
          </span>
          <span
            className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${
              project.status === "In Progress"
                ? "border-amber-400/25 bg-amber-500/10 text-amber-200"
                : project.status === "Deployed"
                  ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-200"
                  : "border-white/10 bg-white/[0.04] text-zinc-300"
            }`}
          >
            {project.status}
          </span>
        </div>

        <Link href={`/projects/${project.slug}`} className="mt-2.5 block">
          <h3 className="text-lg font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-indigo-200">
            {project.title}
          </h3>
          <p className="mt-0.5 text-xs font-medium text-zinc-400">{project.subtitle}</p>
        </Link>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
          {project.shortDescription}
        </p>

        {/* Tech tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {displayedTech.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-500">
              +{extraCount}
            </span>
          )}
        </div>

        {/* Action row */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-indigo-300 transition-colors hover:text-indigo-200"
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
                className="inline-flex items-center gap-1 rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-200 transition-colors hover:border-emerald-400/50"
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
              className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
            >
              <GitHubIcon className="h-3 w-3" />
              <span>Code</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
