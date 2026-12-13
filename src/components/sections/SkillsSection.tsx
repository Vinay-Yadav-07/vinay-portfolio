import { skillDomains } from "@/data/skills";
import { Reveal } from "@/components/motion/Reveal";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-zinc-200 bg-zinc-100/60 py-20 dark:border-white/[0.07] dark:bg-[#0b0b0f] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                02 / Technical Skills
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-4xl">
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
          {skillDomains.map((domain, idx) => (
            <Reveal key={domain.id} delay={idx * 0.05}>
              <div className="flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#111116]">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {domain.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{domain.focus}</p>

                <div className="mt-5 space-y-4 border-t border-zinc-200 pt-4 dark:border-white/[0.07]">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                      Core Skills
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {domain.core.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 font-mono text-xs text-zinc-900 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-zinc-100"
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
                          className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-600 dark:border-white/[0.06] dark:bg-white/[0.02] dark:text-zinc-400"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
