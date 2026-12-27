"use client";

import { useState } from "react";
import ProjectCard from "@/components/projects/ProjectCard";
import type { Project, ProjectFilterCategory } from "@/data/projects";
import { cn } from "@/lib/cn";

type FilterOption = "All" | ProjectFilterCategory;

const FILTER_TABS: FilterOption[] = [
  "All",
  "Full-Stack",
  "SaaS",
  "E-Commerce",
];

type AllProjectsGridProps = {
  projects: Project[];
};

export default function AllProjectsGrid({ projects }: AllProjectsGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) =>
          project.filterCategories.includes(activeFilter),
        );

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-10 flex flex-wrap items-center justify-center gap-2.5 sm:mb-12"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab;
          const count =
            tab === "All"
              ? projects.length
              : projects.filter((p) => p.filterCategories.includes(tab)).length;

          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(tab)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm",
                isActive
                  ? "border-[#00eeff] bg-[#00eeff] text-[#1f242d] shadow-[0_0_16px_rgba(0,238,255,0.25)]"
                  : "border-white/10 bg-white/[0.03] text-[#cbd5e1] hover:border-[#00eeff]/50 hover:bg-[#00eeff]/10 hover:text-[#00eeff]",
              )}
            >
              <span>{tab}</span>
              <span
                className={cn(
                  "text-[11px]",
                  isActive ? "text-[#1f242d]/80" : "text-[#9ca3af]",
                )}
              >
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            id={project.id}
            name={project.name}
            description={project.description}
            image={project.image}
            category={project.category}
            technologies={project.technologies}
            liveUrl={project.liveUrl}
            githubClientUrl={project.githubClientUrl}
          />
        ))}
      </div>
    </>
  );
}
