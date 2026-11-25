import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <span className="font-mono text-xs uppercase tracking-widest text-indigo-400">
        404 / Not Found
      </span>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-zinc-400">
        The requested route or project case study does not exist. Explore the portfolio homepage
        or full project library instead.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Home</span>
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-sm font-medium text-zinc-200 hover:border-white/25"
        >
          <span>Browse Projects</span>
        </Link>
      </div>
    </div>
  );
}
