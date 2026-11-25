import Image from "next/image";
import type { Project } from "@/data/projects";

const accentStyles: Record<
  Project["visualTheme"]["accent"],
  { stroke: string; pill: string; glow: string }
> = {
  indigo: {
    stroke: "#818cf8",
    pill: "border-indigo-400/25 bg-indigo-500/10 text-indigo-200",
    glow: "from-indigo-500/15 via-transparent to-sky-500/10",
  },
  cyan: {
    stroke: "#38bdf8",
    pill: "border-sky-400/25 bg-sky-500/10 text-sky-200",
    glow: "from-sky-500/15 via-transparent to-indigo-500/10",
  },
  emerald: {
    stroke: "#34d399",
    pill: "border-emerald-400/25 bg-emerald-500/10 text-emerald-200",
    glow: "from-emerald-500/15 via-transparent to-cyan-500/10",
  },
  amber: {
    stroke: "#fbbf24",
    pill: "border-amber-400/25 bg-amber-500/10 text-amber-200",
    glow: "from-amber-500/12 via-transparent to-orange-500/10",
  },
  violet: {
    stroke: "#a78bfa",
    pill: "border-violet-400/25 bg-violet-500/10 text-violet-200",
    glow: "from-violet-500/15 via-transparent to-indigo-500/10",
  },
};

interface ProjectVisualProps {
  project: Project;
  priority?: boolean;
}

/**
 * Renders an actual repository screenshot when available; otherwise renders an
 * explicit, honest technical architecture schematic (never posing as a screenshot).
 */
export function ProjectVisual({ project, priority = false }: ProjectVisualProps) {
  const theme = accentStyles[project.visualTheme.accent];
  const primaryScreenshot = project.screenshots?.[0];

  if (primaryScreenshot) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-xl border-b border-white/[0.07] bg-[#0c0c10]">
        <Image
          src={primaryScreenshot.src}
          alt={primaryScreenshot.alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/85 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-3 rounded-md border border-white/15 bg-black/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-200 backdrop-blur-sm">
          App Screenshot
        </span>
      </div>
    );
  }

  const stages = project.caseStudy.architectureStages.slice(0, 3);

  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden rounded-t-xl border-b border-white/[0.07] bg-[#0b0b0f] bg-gradient-to-br ${theme.glow} p-4`}
    >
      {/* Subtle blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <span
            className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium tracking-wide ${theme.pill}`}
          >
            {project.visualTheme.badge}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            Architecture Visual
          </span>
        </div>

        {/* Clean schematic nodes */}
        <div className="my-auto grid grid-cols-3 items-center gap-2 pt-2">
          {stages.map((stage, idx) => (
            <div key={stage.label} className="relative flex items-center">
              <div className="w-full rounded-lg border border-white/[0.1] bg-[#121218]/95 p-2.5 shadow-sm">
                <p
                  className="font-mono text-[9px] uppercase tracking-wider"
                  style={{ color: theme.stroke }}
                >
                  {stage.layer}
                </p>
                <p className="mt-1 truncate text-[11px] font-semibold text-zinc-100">
                  {stage.label}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[10px] leading-tight text-zinc-400">
                  {stage.detail}
                </p>
              </div>
              {idx < stages.length - 1 && (
                <div
                  aria-hidden="true"
                  className="mx-0.5 hidden h-[1px] w-2 shrink-0 sm:block"
                  style={{ backgroundColor: theme.stroke, opacity: 0.45 }}
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
          <span className="truncate">{project.repoName}</span>
          <span>{project.status}</span>
        </div>
      </div>
    </div>
  );
}
