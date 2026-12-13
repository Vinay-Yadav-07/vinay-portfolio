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
      className="border-b border-zinc-200 bg-zinc-100/60 py-20 dark:border-white/[0.07] dark:bg-[#0b0b0f] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            06 / Achievements &amp; Certifications
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-4xl">
            Honors, competitions &amp; coursework.
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white dark:divide-white/[0.07] dark:border-white/[0.08] dark:bg-[#111116]">
          {achievementsList.map((item, idx) => {
            const Icon = categoryIcons[item.category];
            return (
              <Reveal key={item.id} delay={idx * 0.04}>
                <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:border-indigo-400/25 dark:text-indigo-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                    <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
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
