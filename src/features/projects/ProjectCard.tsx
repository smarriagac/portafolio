"use client";

import { type HTMLAttributes, forwardRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/* ── Props ──────────────────────────────────────────────── */

export interface ProjectCardProps extends HTMLAttributes<HTMLElement> {
  project: Project;
  index: number;
}

/* ── Component ──────────────────────────────────────────── */

export const ProjectCard = forwardRef<HTMLElement, ProjectCardProps>(
  ({ project, index, className, ...props }, ref) => {
    const { title, description, techStack, image, demoUrl, githubUrl } = project;

    return (
      <article
        ref={ref}
        className={cn(
          "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-500 hover:shadow-xl hover:-translate-y-1",
          className,
        )}
        {...props}
      >
        {/* Index number */}
        <div className="pointer-events-none absolute top-4 right-4 z-10 select-none">
          <span className="font-heading text-[clamp(2rem,5vw,3rem)] font-bold leading-none text-border/40 transition-colors duration-300 group-hover:text-primary/20">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Image with overlay */}
        <div className="relative aspect-[16/10] overflow-hidden bg-surface-alt">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-all duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-surface/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
          <h3 className="font-heading text-lg font-semibold leading-snug tracking-tight">
            {title}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-text-secondary/80">
            {description}
          </p>

          {/* Tech tags */}
          <div className="mt-auto flex flex-wrap gap-2 pt-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-full border border-border bg-surface-alt/50 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-text-secondary/70"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-6 pt-2">
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-text-secondary/60 transition-colors hover:text-primary"
              >
                Demo
                <span className="inline-block transition-transform duration-200 group-hover/link:translate-x-0.5">→</span>
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-text-secondary/60 transition-colors hover:text-text"
              >
                GitHub
                <span className="inline-block transition-transform duration-200 group-hover/link:translate-x-0.5">→</span>
              </a>
            )}
          </div>
        </div>
      </article>
    );
  },
);

ProjectCard.displayName = "ProjectCard";
