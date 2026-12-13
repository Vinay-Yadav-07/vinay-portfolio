import { BarChart3, Brain, Code2, Workflow } from "lucide-react";
import { skillDomains } from "@/data/skills";
import { Reveal } from "@/components/motion/Reveal";

const domainIcons = {
  "software-fullstack": Code2,
  "ai-ml": Brain,
  "data-science": BarChart3,
  "automation-backend": Workflow,
} as const;

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-zinc-200/80 bg-white py-20 dark:border-white/[0.07] dark:bg-[#09090b] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                02 / Technical Skills
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-zinc-100 sm:text-4xl">
                Balanced capabilities across four engineering areas.
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400">
              Verified through internships and implemented repositories—separating core skills from
              supporting tools.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {skillDomains.map((domain, idx) => {
            const Icon = domainIcons[domain.id as keyof typeof domainIcons] ?? Code2;
            return (
              <Reveal key={domain.id} delay={idx * 0.05}>
                <div className="card-elevated flex h-full flex-col rounded-2xl border border-zinc-200/90 bg-white p-6 transition-colors hover:border-zinc-300 dark:border-white/[0.08] dark:bg-[#111116] dark:hover:border-white/[0.16]">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-50 text-indigo-600 dark:border-indigo-400/25 dark:bg-indigo-500/10 dark:text-indigo-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
                        {domain.title}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                        {domain.focus}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4 border-t border-zinc-200/80 pt-4 dark:border-white/[0.07]">
                    <div>
                      <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                        Core Skills
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {domain.core.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-zinc-200 bg-[#f8f9fc] px-2.5 py-1 font-mono text-xs font-medium text-zinc-900 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-zinc-100"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        Supporting Technologies
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {domain.additional.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-zinc-200/70 bg-white px-2.5 py-1 font-mono text-xs text-zinc-600 dark:border-white/[0.06] dark:bg-white/[0.02] dark:text-zinc-400"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
