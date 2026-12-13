import Image from "next/image";
import type { Project } from "@/data/projects";

interface ProjectVisualProps {
  project: Project;
  priority?: boolean;
}

/**
 * Gallery-framed single cover photo per project with no distracting overlay badges.
 */
export function ProjectVisual({ project, priority = false }: ProjectVisualProps) {
  const { coverImage } = project;

  return (
    <div className="p-2.5 pb-0">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-950 dark:border-white/[0.08] dark:bg-[#0c0c10]">
        <Image
          src={coverImage.src}
          alt={coverImage.alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
}
