"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import {
  allProjectCategories,
  allProjectTypes,
  type Project,
  type ProjectCategory,
  type ProjectType,
} from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

interface ProjectLibraryClientProps {
  projects: Project[];
}

type SortOption = "featured" | "az" | "tech-count";

export function ProjectLibraryClient({ projects }: ProjectLibraryClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "All">("All");
  const [selectedType, setSelectedType] = useState<ProjectType | "All">("All");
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
        project.repoName.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));

      const matchesCategory =
        selectedCategory === "All" ||
        project.category === selectedCategory ||
        project.categories.includes(selectedCategory);

      const matchesType =
        selectedType === "All" || project.projectType === selectedType;

      const matchesTech =
        selectedTech === "All" || project.technologies.includes(selectedTech);

      return matchesSearch && matchesCategory && matchesType && matchesTech;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "az") return a.title.localeCompare(b.title);
      if (sortBy === "tech-count") return b.technologies.length - a.technologies.length;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99);
    });
  }, [projects, searchQuery, selectedCategory, selectedType, selectedTech, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedType !== "All" ||
    selectedTech !== "All" ||
    sortBy !== "featured";

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedType("All");
    setSelectedTech("All");
    setSortBy("featured");
  };

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#111116] p-4 sm:p-6">
        <div className="grid gap-4 md:grid-cols-12">
          {/* Search */}
          <div className="md:col-span-5">
            <label htmlFor="project-search" className="block text-xs font-medium text-zinc-400">
              Search projects
            </label>
            <div className="relative mt-1.5">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, stack, or keyword..."
                className="w-full rounded-lg border border-white/[0.1] bg-[#0a0a0e] py-2 pl-9 pr-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Technology filter */}
          <div className="md:col-span-3">
            <label htmlFor="tech-filter" className="block text-xs font-medium text-zinc-400">
              Technology
            </label>
            <select
              id="tech-filter"
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-white/[0.1] bg-[#0a0a0e] px-3 py-2 text-sm text-zinc-100 focus:border-indigo-400 focus:outline-none"
            >
              <option value="All">All Technologies</option>
              {allTechnologies.map((tech) => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
          </div>

          {/* Project Type filter */}
          <div className="md:col-span-2">
            <label htmlFor="type-filter" className="block text-xs font-medium text-zinc-400">
              Project Type
            </label>
            <select
              id="type-filter"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as ProjectType | "All")}
              className="mt-1.5 w-full rounded-lg border border-white/[0.1] bg-[#0a0a0e] px-3 py-2 text-sm text-zinc-100 focus:border-indigo-400 focus:outline-none"
            >
              <option value="All">All Types</option>
              {allProjectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="md:col-span-2">
            <label htmlFor="sort-select" className="block text-xs font-medium text-zinc-400">
              Sort By
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="mt-1.5 w-full rounded-lg border border-white/[0.1] bg-[#0a0a0e] px-3 py-2 text-sm text-zinc-100 focus:border-indigo-400 focus:outline-none"
            >
              <option value="featured">Featured First</option>
              <option value="az">Name (A–Z)</option>
              <option value="tech-count">Stack Breadth</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-4">
          <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Category:
          </span>
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              selectedCategory === "All"
                ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-100"
                : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-zinc-100"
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
                    ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-100"
                    : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between text-sm text-zinc-400">
        <p>
          Showing <span className="font-mono font-medium text-zinc-100">{filteredProjects.length}</span>{" "}
          of <span className="font-mono">{projects.length}</span> verified projects
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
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
        <div className="rounded-2xl border border-white/[0.08] bg-[#111116] px-6 py-16 text-center">
          <p className="text-base font-semibold text-zinc-100">
            No matching projects found
          </p>
          <p className="mt-2 text-sm text-zinc-400">
            Try clearing your search term or selecting a broader technology or category filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-400"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Filters</span>
          </button>
        </div>
      )}
    </div>
  );
}
