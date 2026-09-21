"use client";

import { useMemo, useState } from "react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

const categories = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

export default function ProjectsPageClient() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">
      {/* Header */}
      <ScrollReveal>
        <p className="text-accent text-xs font-semibold tracking-[0.4em] uppercase mb-4">
          Full Portfolio
        </p>
      </ScrollReveal>
      <ScrollReveal delay={0.05}>
        <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-4">
          All <span className="text-gradient">Projects</span>
        </h1>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <p className="text-text-secondary text-base max-w-xl mb-12">
          {projects.length} projects — from production platforms to
          open-source tools and experiments. Filter by category to explore.
        </p>
      </ScrollReveal>

      {/* Category filters */}
      <div
        className="flex flex-wrap gap-2 mb-12"
        role="group"
        aria-label="Filter projects by category"
      >
        {categories.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={isActive}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 border ${
                isActive
                  ? "bg-accent border-accent text-white"
                  : "border-border text-text-muted hover:border-accent/40 hover:text-text-secondary"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filteredProjects.length === 0 ? (
        <p className="text-text-secondary text-sm">
          No projects match this filter yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              className="animate-fade-in"
              style={{ animationDelay: `${(i % 6) * 0.06}s` }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
