"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import {
  allProjectCategories,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

interface ProjectLibraryClientProps {
  projects: Project[];
}

type StatusFilter = "All" | Project["status"];
type SortOption = "featured" | "az" | "tech-count";

export function ProjectLibraryClient({ projects }: ProjectLibraryClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "All">("All");
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>("All");
  const [selectedTech, setSelectedTech] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const allTechnologies = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = projects.filter((project) => {
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));

      const matchesCategory =
        selectedCategory === "All" ||
        project.category === selectedCategory ||
        project.categories.includes(selectedCategory);

      const matchesStatus =
        selectedStatus === "All" || project.status === selectedStatus;

      const matchesTech =
        selectedTech === "All" || project.technologies.includes(selectedTech);

      return matchesSearch && matchesCategory && matchesStatus && matchesTech;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "az") return a.title.localeCompare(b.title);
      if (sortBy === "tech-count") return b.technologies.length - a.technologies.length;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99);
    });
  }, [projects, searchQuery, selectedCategory, selectedStatus, selectedTech, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedStatus !== "All" ||
    selectedTech !== "All" ||
    sortBy !== "featured";

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedStatus("All");
    setSelectedTech("All");
    setSortBy("featured");
  };

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="card-elevated rounded-2xl border border-zinc-200/90 bg-white p-4 dark:border-white/[0.08] dark:bg-[#111116] sm:p-6">
        <div className="grid gap-4 md:grid-cols-12">
          {/* Search */}
          <div className="md:col-span-5">
            <label
              htmlFor="project-search"
              className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
            >
              Search projects
            </label>
            <div className="relative mt-1.5">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, stack, or keyword..."
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-[#0a0a0e] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400"
              />
            </div>
          </div>

          {/* Technology filter */}
          <div className="md:col-span-3">
            <label
              htmlFor="tech-filter"
              className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
            >
              Technology
            </label>
            <select
              id="tech-filter"
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-[#0a0a0e] dark:text-zinc-100 dark:focus:border-indigo-400"
            >
              <option value="All">All Technologies</option>
              {allTechnologies.map((tech) => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
          </div>

          {/* Status filter */}
          <div className="md:col-span-2">
            <label
              htmlFor="status-filter"
              className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
            >
              Status
            </label>
            <select
              id="status-filter"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as StatusFilter)}
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-[#0a0a0e] dark:text-zinc-100 dark:focus:border-indigo-400"
            >
              <option value="All">All Statuses</option>
              <option value="Completed">Completed</option>
              <option value="Deployed">Deployed</option>
              <option value="Research Prototype">Research Prototype</option>
            </select>
          </div>

          {/* Sort */}
          <div className="md:col-span-2">
            <label
              htmlFor="sort-select"
              className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
            >
              Sort By
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-[#0a0a0e] dark:text-zinc-100 dark:focus:border-indigo-400"
            >
              <option value="featured">Featured First</option>
              <option value="az">Name (A–Z)</option>
              <option value="tech-count">Stack Breadth</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-zinc-200 pt-4 dark:border-white/[0.07]">
          <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Category:
          </span>
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              selectedCategory === "All"
                ? "border-indigo-500/50 bg-indigo-500/15 text-indigo-700 dark:border-indigo-400/50 dark:bg-indigo-500/20 dark:text-indigo-100"
                : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-400 dark:hover:text-zinc-100"
            }`}
          >
            All ({projects.length})
          </button>
          {allProjectCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-indigo-500/50 bg-indigo-500/15 text-indigo-700 dark:border-indigo-400/50 dark:bg-indigo-500/20 dark:text-indigo-100"
                    : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
        <p>
          Showing{" "}
          <span className="font-mono font-medium text-zinc-950 dark:text-zinc-100">
            {filteredProjects.length}
          </span>{" "}
          of <span className="font-mono">{projects.length}</span> verified projects
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {/* Responsive Project Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} priority={idx < 3} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-zinc-200 bg-white px-6 py-16 text-center dark:border-white/[0.08] dark:bg-[#111116]">
          <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            No matching projects found
          </p>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Try clearing your search term or selecting a broader technology or category filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Filters</span>
          </button>
        </div>
      )}
    </div>
  );
}
