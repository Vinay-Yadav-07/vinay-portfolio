import { ArrowDown, ArrowRight } from "lucide-react";
import type { ArchitectureStage } from "@/data/projects";

interface ArchitectureDiagramProps {
  stages: ArchitectureStage[];
  workflowSteps: string[];
}

const layerColors: Record<ArchitectureStage["layer"], string> = {
  Client: "border-sky-400/30 bg-sky-500/10 text-sky-200",
  API: "border-indigo-400/30 bg-indigo-500/10 text-indigo-200",
  "AI / Engine": "border-violet-400/30 bg-violet-500/10 text-violet-200",
  Data: "border-emerald-400/30 bg-emerald-500/10 text-emerald-200",
};

/**
 * Interactive-style layered architecture and data-flow diagram derived directly
 * from the verified repository structure.
 */
export function ArchitectureDiagram({ stages, workflowSteps }: ArchitectureDiagramProps) {
  return (
    <div className="space-y-8">
      {/* Layered Architecture Flow */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#0e0e13] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
          <h3 className="text-sm font-semibold text-zinc-100">System Architecture Layers</h3>
          <span className="font-mono text-[11px] text-zinc-500">End-to-End Component Stack</span>
        </div>

        <div className="mt-6 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
          {stages.map((stage, idx) => (
            <div key={stage.label} className="flex flex-1 flex-col items-center gap-3 lg:flex-row">
              <div className="w-full flex-1 rounded-xl border border-white/[0.1] bg-[#14141b] p-4">
                <span
                  className={`inline-block rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    layerColors[stage.layer]
                  }`}
                >
                  {stage.layer}
                </span>
                <p className="mt-2.5 text-sm font-semibold text-zinc-100">{stage.label}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{stage.detail}</p>
              </div>

              {idx < stages.length - 1 && (
                <div aria-hidden="true" className="flex shrink-0 items-center justify-center text-zinc-500">
                  <ArrowDown className="h-4 w-4 lg:hidden" />
                  <ArrowRight className="hidden h-4 w-4 lg:block" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step-by-step Execution / Data Flow */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#0e0e13] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
          <h3 className="text-sm font-semibold text-zinc-100">Execution &amp; Data Workflow</h3>
          <span className="font-mono text-[11px] text-zinc-500">
            {workflowSteps.length} verified stages
          </span>
        </div>

        <ol className="mt-5 space-y-3">
          {workflowSteps.map((step, idx) => (
            <li
              key={step}
              className="flex items-start gap-3.5 rounded-xl border border-white/[0.06] bg-[#13131a] px-4 py-3"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-indigo-400/30 bg-indigo-500/15 font-mono text-xs font-semibold text-indigo-200">
                {idx + 1}
              </span>
              <p className="text-sm leading-relaxed text-zinc-300">{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
