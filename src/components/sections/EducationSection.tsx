import { Award, GraduationCap } from "lucide-react";
import { educationList } from "@/data/education";
import { Reveal } from "@/components/motion/Reveal";

export function EducationSection() {
  const vit = educationList[0];

  return (
    <section id="education" className="border-b border-white/[0.07] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-400">
            05 / Education
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            Engineering education.
          </h2>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-10 rounded-2xl border border-white/[0.09] bg-[#111116] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-zinc-400">
                      {vit.period} · {vit.location}
                    </p>
                    <h3 className="text-xl font-semibold text-zinc-100">{vit.institution}</h3>
                  </div>
                </div>
                <p className="pt-1 text-base text-zinc-300">{vit.degree}</p>
              </div>

              <div className="shrink-0 rounded-xl border border-indigo-400/30 bg-indigo-500/10 px-6 py-4 text-left md:text-right">
                <p className="font-mono text-xs uppercase tracking-wider text-indigo-300">
                  Current {vit.scoreLabel}
                </p>
                <p className="mt-1 font-mono text-3xl font-semibold text-white">
                  {vit.scoreValue}
                  <span className="ml-1 text-base font-normal text-zinc-400">/ 10</span>
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/[0.07] pt-5 text-sm text-zinc-400">
              {vit.highlights.map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Award className="h-4 w-4 shrink-0 text-indigo-400" />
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
