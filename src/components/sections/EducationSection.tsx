import { GraduationCap } from "lucide-react";
import { educationList } from "@/data/education";
import { Reveal } from "@/components/motion/Reveal";

export function EducationSection() {
  return (
    <section id="education" className="border-b border-white/[0.07] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-400">
              05 / Education
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
              Academic background.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {educationList.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111116] p-6 transition-colors hover:border-white/[0.16]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-xs text-zinc-400">{edu.period}</span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-zinc-100">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-300">{edu.degree}</p>
                  {edu.notes && (
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">{edu.notes}</p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <span className="text-xs text-zinc-500">{edu.location}</span>
                  <span className="rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-200">
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
