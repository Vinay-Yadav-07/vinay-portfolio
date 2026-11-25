import Image from "next/image";
import { Award, Briefcase, Code2, Cpu } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";

const pillarIcons = [Code2, Cpu, Briefcase];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-white/[0.07] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-400">
              01 / About Me
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
              Engineering reliable full-stack systems &amp; grounded AI.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Portrait & Academic Highlight Card */}
          <Reveal className="lg:col-span-4" delay={0.05}>
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111116]">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-zinc-900">
                <Image
                  src={profile.portraitUrl}
                  alt="Portrait of Vinay Yadav"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111116] via-transparent to-transparent" />
              </div>

              <div className="space-y-3 p-5">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                  <div>
                    <p className="text-sm font-semibold text-zinc-100">{profile.name}</p>
                    <p className="text-xs text-zinc-400">{profile.location}</p>
                  </div>
                  <span className="rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-medium text-indigo-200">
                    2027 Grad
                  </span>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-zinc-300">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                  <span>
                    Second Prize — Best Project at NAVONMESH 2026 &amp; Top 5 Finalist at
                    CodeSprint (CSI-VIT).
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editorial Bio + Three Pillars */}
          <div className="space-y-8 lg:col-span-8">
            <Reveal delay={0.1}>
              <div className="space-y-4 text-base leading-relaxed text-zinc-300">
                {profile.about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="grid gap-4 sm:grid-cols-3">
                {profile.about.pillars.map((pillar, index) => {
                  const Icon = pillarIcons[index] ?? Code2;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-xl border border-white/[0.08] bg-[#111116] p-5 transition-colors hover:border-white/[0.16]"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="mt-4 text-sm font-semibold text-zinc-100">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
