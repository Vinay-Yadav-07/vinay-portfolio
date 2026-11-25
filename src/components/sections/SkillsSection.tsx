import { skillCategories } from "@/data/skills";
import { Reveal } from "@/components/motion/Reveal";

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-white/[0.07] bg-[#0b0b0f] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-400">
                02 / Technical Skills
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
                Tools &amp; technologies verified in production and projects.
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Every listed technology is backed by internship work or implemented repositories—no
              arbitrary percentage bars.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => (
            <Reveal
              key={category.id}
              delay={idx * 0.04}
              className={
                category.id === "ai-ml" ? "md:col-span-2 lg:col-span-2" : ""
              }
            >
              <div className="flex h-full flex-col rounded-xl border border-white/[0.08] bg-[#111116] p-5 transition-colors hover:border-white/[0.16]">
                <div className="border-b border-white/[0.07] pb-3">
                  <h3 className="text-base font-semibold text-zinc-100">{category.title}</h3>
                  <p className="mt-0.5 text-xs text-zinc-400">{category.subtitle}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-200 transition-colors hover:border-indigo-400/40 hover:bg-indigo-500/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
