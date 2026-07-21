"use client";

import { type HTMLAttributes, forwardRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";
import { Card3DTilt } from "@/components/3d/Card3DTilt";
import { ExternalLink, Code2, Smartphone, ArrowUpRight, Sparkles } from "lucide-react";

export interface ProjectCardProps extends HTMLAttributes<HTMLElement> {
  project: Project;
  index?: number;
}

const gradientPresets = [
  "from-purple-600 via-pink-600 to-rose-500",
  "from-amber-500 via-orange-600 to-red-600",
  "from-teal-500 via-cyan-600 to-blue-600",
  "from-indigo-600 via-purple-600 to-pink-500",
  "from-emerald-500 via-teal-600 to-cyan-500",
  "from-blue-600 via-indigo-600 to-violet-600",
];

export const ProjectCard = forwardRef<HTMLElement, ProjectCardProps>(
  ({ project, index = 0, className, ...props }, ref) => {
    const { title, description, techStack, image, demoUrl, githubUrl } = project;
    const gradient = gradientPresets[index % gradientPresets.length];

    return (
      <Card3DTilt maxTilt={8} scale={1.02} glare={true} className="h-full">
        <article
          ref={ref}
          className={cn(
            "group relative flex h-full flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-surface-alt backdrop-blur-xl transition-all duration-500 shadow-md hover:shadow-2xl hover:border-primary/50",
            className
          )}
          {...props}
        >
          {/* Top Accent Gradient Line */}
          <div className={cn("h-1.5 w-full bg-gradient-to-r", gradient)} />

          {/* Header Preview Area */}
          <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-surface">
            {/* Background Glow */}
            <div className={cn("absolute inset-0 bg-gradient-to-br opacity-75 transition-opacity duration-500 group-hover:opacity-100", gradient)} />

            {/* Micro Pattern Overlay */}
            <div
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage: "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
                backgroundSize: "16px 16px",
              }}
            />

            {/* Floating Index Pill */}
            <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-4 z-20">
              <span className="flex items-center gap-0.5 rounded-full border border-white/30 bg-black/50 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-mono font-black text-white backdrop-blur-md shadow-sm">
                <span>#</span>{String(index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Floating Category Pill */}
            <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-4 z-20">
              <span className="flex items-center gap-1 rounded-full border border-white/20 bg-black/50 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-[11px] font-mono font-bold text-white backdrop-blur-md">
                <Smartphone className="h-3 w-3 text-cyan-300" />
                <span className="hidden xs:inline">Mobile App</span>
                <span className="xs:hidden">App</span>
              </span>
            </div>

            {/* Responsive 3D Smartphone Frame Mockup */}
            <div className="absolute inset-x-4 sm:inset-x-8 bottom-0 top-10 sm:top-12 flex items-end justify-center">
              <div className="relative w-[170px] xs:w-[200px] sm:w-[220px] md:w-[240px] h-full rounded-t-2xl border-x-4 border-t-4 border-slate-900/90 bg-slate-950 shadow-2xl transition-transform duration-500 group-hover:translate-y-[-6px] group-hover:scale-105 overflow-hidden">
                
                {/* Camera Notch */}
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 z-30 h-2 w-12 sm:w-16 rounded-full bg-slate-900" />
                
                {/* Screen Image Preview */}
                <div className="relative w-full h-full pt-3 sm:pt-4">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover object-top opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                </div>

              </div>
            </div>
          </div>

          {/* Content Body */}
          <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <h3 className="font-heading text-lg sm:text-xl font-bold tracking-tight text-text transition-colors duration-300 group-hover:text-primary">
                  {title}
                </h3>
                <Sparkles className="h-4 w-4 text-primary shrink-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              <p className="line-clamp-3 text-xs sm:text-sm leading-relaxed text-text-secondary font-medium">
                {description}
              </p>
            </div>

            <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-border">
              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-md sm:rounded-lg border border-border bg-surface px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-xs font-mono font-bold text-text-secondary transition-colors hover:border-primary/40 hover:text-text"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                {demoUrl ? (
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg sm:rounded-xl bg-primary hover:bg-primary-hover px-3.5 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-bold text-white transition-all duration-200 shadow-sm hover:shadow-md"
                  >
                    <ExternalLink className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    Demo
                  </a>
                ) : (
                  <span className="text-[10px] sm:text-xs font-mono text-text-secondary/60">
                    Flutter App
                  </span>
                )}

                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg sm:rounded-xl border border-border bg-surface px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-bold text-text transition-all duration-200 hover:border-primary hover:text-primary hover:bg-primary/5"
                  >
                    <Code2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    GitHub
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>

          </div>
        </article>
      </Card3DTilt>
    );
  }
);

ProjectCard.displayName = "ProjectCard";
