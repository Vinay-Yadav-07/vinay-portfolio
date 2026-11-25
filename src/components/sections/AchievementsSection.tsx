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
      className="border-b border-white/[0.07] bg-[#0b0b0f] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-400">
              06 / Achievements &amp; Certifications
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
              Recognitions, honors &amp; technical coursework.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {achievementsList.map((item, idx) => {
            const Icon = categoryIcons[item.category];
            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-xl border border-white/[0.08] bg-[#111116] p-5 transition-colors hover:border-white/[0.16]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold leading-snug text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-indigo-300">{item.issuer}</p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
