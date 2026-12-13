import { Award, GraduationCap } from "lucide-react";
import { educationList } from "@/data/education";
import { Reveal } from "@/components/motion/Reveal";

export function EducationSection() {
  const vit = educationList[0];

  return (
    <section
      id="education"
      className="border-b border-zinc-200/80 bg-[#f8f9fc] py-20 dark:border-white/[0.07] dark:bg-[#0d0d12] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            05 / Education
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-zinc-100 sm:text-4xl">
            Engineering education.
          </h2>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="card-elevated mt-10 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white dark:border-white/[0.09] dark:bg-[#111116]">
            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:flex-row md:items-center">
              <div className="space-y-2">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-50 text-indigo-600 dark:border-indigo-400/25 dark:bg-indigo-500/10 dark:text-indigo-300">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {vit.period} · {vit.location}
                    </p>
                    <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
                      {vit.institution}
                    </h3>
                  </div>
                </div>
                <p className="pt-1 text-base text-zinc-700 dark:text-zinc-300">{vit.degree}</p>
              </div>

              <div className="shrink-0 rounded-2xl border border-indigo-500/25 bg-indigo-50/80 px-7 py-4 text-left dark:border-indigo-400/30 dark:bg-indigo-500/10 md:text-right">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  Current {vit.scoreLabel}
                </p>
                <p className="mt-1 font-mono text-3xl font-semibold text-zinc-950 dark:text-white">
                  {vit.scoreValue}
                  <span className="ml-1 text-base font-normal text-zinc-500 dark:text-zinc-400">
                    / 10
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-2 border-t border-zinc-200/80 bg-[#f8f9fc]/70 px-6 py-4 text-sm text-zinc-600 dark:border-white/[0.07] dark:bg-white/[0.02] dark:text-zinc-400 sm:px-8">
              {vit.highlights.map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Award className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
