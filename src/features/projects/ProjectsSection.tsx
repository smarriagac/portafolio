"use client";

import { useState, type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { FadeInView } from "@/components/animations/FadeInView";
import { ProjectFilter } from "@/features/projects/ProjectFilter";
import { ProjectCard } from "@/features/projects/ProjectCard";
import { projects } from "@/config/projects";

/* ── Helpers ────────────────────────────────────────────── */

const FILTER_CATEGORIES = ["Todos", "Flutter", "Angular"];

function getFilteredProjects(category: string) {
  if (category === "Todos") return projects;
  return projects.filter((p) => p.techStack.includes(category));
}

/* ── Props ──────────────────────────────────────────────── */

export interface ProjectsSectionProps extends HTMLAttributes<HTMLElement> {}

/* ── Component ──────────────────────────────────────────── */

export const ProjectsSection = forwardRef<HTMLElement, ProjectsSectionProps>(
  ({ className, ...props }, ref) => {
    const [activeFilter, setActiveFilter] = useState("Todos");
    const filtered = getFilteredProjects(activeFilter);

    return (
      <Section
        ref={ref}
        id="proyectos"
        title="Proyectos"
        subtitle="Trabajos destacados"
        number="01"
        className={cn(className)}
        {...props}
      >
        <FadeInView>
          {/* Filter */}
          <div className="mb-10">
            <ProjectFilter
              categories={FILTER_CATEGORIES}
              active={activeFilter}
              onFilterChange={setActiveFilter}
            />
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project, i) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={i}
                />
              ))}
            </div>
          ) : (
            <p className="py-16 text-center text-sm text-text-secondary/60">
              No hay proyectos que coincidan con ese filtro.
            </p>
          )}
        </FadeInView>
      </Section>
    );
  },
);

ProjectsSection.displayName = "ProjectsSection";
