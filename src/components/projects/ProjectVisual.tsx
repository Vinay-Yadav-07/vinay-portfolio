import Image from "next/image";
import { Brain, Code2, Cpu, Database, Globe, Workflow } from "lucide-react";
import type { Project } from "@/data/projects";

const accentStyles: Record<
  Project["visualTheme"]["accent"],
  { gradient: string; badge: string; iconBg: string }
> = {
  indigo: {
    gradient: "from-indigo-500/20 via-[#101017] to-sky-500/10",
    badge: "border-indigo-400/25 bg-indigo-500/15 text-indigo-200",
    iconBg: "border-indigo-400/30 bg-indigo-500/15 text-indigo-300",
  },
  cyan: {
    gradient: "from-sky-500/20 via-[#101017] to-indigo-500/10",
    badge: "border-sky-400/25 bg-sky-500/15 text-sky-200",
    iconBg: "border-sky-400/30 bg-sky-500/15 text-sky-300",
  },
  emerald: {
    gradient: "from-emerald-500/18 via-[#101017] to-cyan-500/10",
    badge: "border-emerald-400/25 bg-emerald-500/15 text-emerald-200",
    iconBg: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
  },
  amber: {
    gradient: "from-amber-500/16 via-[#101017] to-orange-500/10",
    badge: "border-amber-400/25 bg-amber-500/15 text-amber-200",
    iconBg: "border-amber-400/30 bg-amber-500/15 text-amber-300",
  },
  violet: {
    gradient: "from-violet-500/20 via-[#101017] to-indigo-500/10",
    badge: "border-violet-400/25 bg-violet-500/15 text-violet-200",
    iconBg: "border-violet-400/30 bg-violet-500/15 text-violet-300",
  },
};

function CategoryIcon({
  category,
  className,
}: {
  category: Project["category"];
  className?: string;
}) {
  switch (category) {
    case "Artificial Intelligence":
      return <Brain className={className} />;
    case "Deep Learning":
    case "Machine Learning":
      return <Cpu className={className} />;
    case "Data Science":
      return <Database className={className} />;
    case "Automation":
      return <Workflow className={className} />;
    case "Full-Stack Development":
      return <Globe className={className} />;
    default:
      return <Code2 className={className} />;
  }
}

interface ProjectVisualProps {
  project: Project;
  priority?: boolean;
}

/**
 * Displays a genuine application screenshot when available; otherwise displays
 * a clean, minimal visual thumbnail without dense architecture boxes.
 */
export function ProjectVisual({ project, priority = false }: ProjectVisualProps) {
  const theme = accentStyles[project.visualTheme.accent];
  const primaryScreenshot = project.screenshots?.[0];

  if (primaryScreenshot) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.07] bg-[#0c0c10]">
        <Image
          src={primaryScreenshot.src}
          alt={primaryScreenshot.alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/70 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden border-b border-white/[0.07] bg-gradient-to-br ${theme.gradient} p-5`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="relative flex items-center justify-between gap-2">
        <span
          className={`rounded-md border px-2.5 py-0.5 font-mono text-[10px] font-medium ${theme.badge}`}
        >
          {project.visualTheme.badge}
        </span>
      </div>

      <div className="relative flex items-center gap-3.5">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${theme.iconBg}`}
        >
          <CategoryIcon category={project.category} className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            {project.visualTheme.domainLabel}
          </p>
          <p className="mt-0.5 text-base font-semibold text-zinc-100">{project.title}</p>
        </div>
      </div>
    </div>
  );
}
