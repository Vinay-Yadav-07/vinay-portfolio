import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectLibraryClient } from "@/components/projects/ProjectLibraryClient";

export const metadata: Metadata = {
  title: "Projects Library",
  description:
    "Explore all curated Full-Stack, AI/RAG, Machine Learning, Deep Learning, and Automation projects built by Vinay Yadav.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#09090b] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="mt-6 border-b border-white/[0.08] pb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-400">
            Complete Project Library
          </span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            Curated Engineering &amp; AI Projects
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Every project below was audited directly from source code on GitHub—excluding lab
            practicals, starter scripts, and empty repositories. Filter by category, technology,
            or system type to explore each architecture in depth.
          </p>
        </div>

        <div className="mt-10">
          <ProjectLibraryClient projects={projects} />
        </div>
      </div>
    </div>
  );
}
