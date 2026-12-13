import { Award, BadgeCheck, BookOpen, Trophy } from "lucide-react";
import { achievementsList, type AchievementItem } from "@/data/education";
import { Reveal } from "@/components/motion/Reveal";

const categoryIcons: Record<AchievementItem["category"], typeof Trophy> = {
  Award: Trophy,
  Academic: Award,
  Competition: BookOpen,
  Certification: BadgeCheck,
};

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="border-b border-zinc-200/80 bg-white py-20 dark:border-white/[0.07] dark:bg-[#09090b] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            06 / Achievements &amp; Certifications
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-zinc-100 sm:text-4xl">
            Honors, competitions &amp; coursework.
          </h2>
        </Reveal>

        <div className="card-elevated mt-10 divide-y divide-zinc-200/80 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white dark:divide-white/[0.07] dark:border-white/[0.08] dark:bg-[#111116]">
          {achievementsList.map((item, idx) => {
            const Icon = categoryIcons[item.category];
            return (
              <Reveal key={item.id} delay={idx * 0.04}>
                <div className="flex flex-col gap-3 p-5 transition-colors hover:bg-[#f8f9fc] dark:hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-50 text-indigo-600 dark:border-indigo-400/25 dark:bg-indigo-500/10 dark:text-indigo-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-100">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                    <span className="rounded-full border border-zinc-200 bg-[#f8f9fc] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                      {item.category}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">{item.issuer}</span>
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
