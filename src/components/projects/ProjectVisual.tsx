import Image from "next/image";
import type { Project } from "@/data/projects";

interface ProjectVisualProps {
  project: Project;
  priority?: boolean;
}

/**
 * Displays the single cover photo for a project card, labeling genuine
 * application screenshots distinctly from technical cover illustrations.
 */
export function ProjectVisual({ project, priority = false }: ProjectVisualProps) {
  const { coverImage } = project;

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-zinc-200 bg-zinc-900 dark:border-white/[0.07] dark:bg-[#0c0c10]">
      <Image
        src={coverImage.src}
        alt={coverImage.alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
      <span className="absolute bottom-2.5 left-2.5 rounded-md border border-white/15 bg-black/65 px-2 py-0.5 font-mono text-[10px] tracking-wide text-zinc-200 backdrop-blur-xs">
        {coverImage.isScreenshot ? "App Screenshot" : project.visualTheme.badge}
      </span>
    </div>
  );
}
