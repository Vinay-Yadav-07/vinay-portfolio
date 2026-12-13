import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { Reveal } from "@/components/motion/Reveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-zinc-200 py-20 dark:border-white/[0.07] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              03 / Experience
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-4xl">
              Industry internships &amp; applied engineering work.
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-12 space-y-8 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-zinc-200 dark:before:bg-white/[0.1] sm:pl-10 sm:before:left-[11px]">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.08}>
              <article className="relative rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300 dark:border-white/[0.08] dark:bg-[#111116] dark:hover:border-white/[0.16] sm:p-7">
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-indigo-600 bg-zinc-50 dark:border-indigo-400 dark:bg-[#09090b] sm:-left-[35px] sm:h-4 sm:w-4"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                </span>

                <div className="flex flex-col justify-between gap-3 border-b border-zinc-200 pb-4 dark:border-white/[0.07] sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                        {exp.role}
                      </h3>
                      <span className="rounded-md border border-indigo-500/25 bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] text-indigo-700 dark:border-indigo-400/25 dark:text-indigo-200">
                        {exp.type}
                      </span>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-300">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.company}</span>
                    </p>
                  </div>

                  <div className="flex flex-col gap-1 text-xs text-zinc-600 dark:text-zinc-400 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 font-mono text-zinc-800 dark:text-zinc-200">
                      <Calendar className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400/80"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-200 pt-4 dark:border-white/[0.07]">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
