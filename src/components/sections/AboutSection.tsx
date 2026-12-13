import Image from "next/image";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";

const focusHighlights = [
  { label: "Degree", value: "B.Tech IT (2023–2027), CGPI 9.84" },
  { label: "Experience", value: "AI Automation & Data Science Internships" },
  { label: "Focus", value: "Full-Stack, Backend, AI/ML, Data & Automation" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-zinc-200/80 bg-[#f8f9fc] py-20 dark:border-white/[0.07] dark:bg-[#09090b] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            01 / About Me
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-zinc-100 sm:text-4xl">
            Software engineering foundation across applications, data, and AI.
          </h2>
        </Reveal>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Portrait */}
          <Reveal className="lg:col-span-4" delay={0.05}>
            <div className="card-elevated overflow-hidden rounded-2xl border border-zinc-200 bg-white p-2 dark:border-white/[0.08] dark:bg-[#111116]">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900">
                <Image
                  src={profile.portraitUrl}
                  alt="Portrait of Vinay Yadav"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </Reveal>

          {/* Concise Recruiter-Friendly Summary */}
          <Reveal className="space-y-7 lg:col-span-8" delay={0.1}>
            <div className="space-y-4 text-base leading-[1.75] text-zinc-700 dark:text-zinc-300 sm:text-[1.05rem]">
              {profile.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <dl className="grid gap-5 rounded-2xl border border-zinc-200/80 bg-white p-5 dark:border-white/[0.08] dark:bg-[#111116] sm:grid-cols-3">
              {focusHighlights.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-zinc-950 dark:text-zinc-100">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
