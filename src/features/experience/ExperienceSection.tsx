"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { FadeInView } from "@/components/animations/FadeInView";
import { experiences } from "@/config/experience";
import { Card3DTilt } from "@/components/3d/Card3DTilt";
import { Briefcase, Calendar } from "lucide-react";

export interface ExperienceSectionProps extends HTMLAttributes<HTMLElement> {}

export const ExperienceSection = forwardRef<
  HTMLElement,
  ExperienceSectionProps
>(({ className, ...props }, ref) => {
  return (
    <Section
      ref={ref}
      id="experiencia"
      title="Experiencia"
      subtitle="Trayectoria profesional"
      number="03"
      className={cn("relative z-10", className)}
      {...props}
    >
      <FadeInView>
        <div className="relative">
          {/* Central Glowing Cyber Line */}
          <div className="absolute left-[15px] top-2 h-[calc(100%-1rem)] w-[2px] bg-gradient-to-b from-primary via-accent to-pink/40 md:left-1/2 md:-translate-x-px" />

          <ol className="space-y-16">
            {experiences.map((exp, i) => (
              <li key={i} className="relative">
                <div className="flex flex-col md:flex-row md:items-center">
                  
                  {/* Timeline Node Icon & Date */}
                  <div className="relative z-20 flex items-center gap-4 pb-4 md:w-1/2 md:flex-row-reverse md:pb-0">
                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface border border-primary shadow-[0_0_15px_rgba(0,240,255,0.3)] md:mx-auto">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-25" />
                      <Briefcase className="h-4.5 w-4.5 text-primary" />
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-alt px-3.5 py-1.5 backdrop-blur-md shadow-xs">
                      <Calendar className="h-3.5 w-3.5 text-accent" />
                      <span className="text-xs font-mono font-bold text-accent">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  {/* 3D Theme-Aware Card Container */}
                  <div className={cn("md:w-1/2 mt-2 md:mt-0", i % 2 === 0 ? "md:pl-8" : "md:pr-8")}>
                    <Card3DTilt maxTilt={6} scale={1.01} glare={true}>
                      <div className="relative rounded-2xl border border-border bg-surface-alt/90 p-7 backdrop-blur-xl shadow-lg transition-all duration-300">
                        <h3 className="font-heading text-xl font-bold text-text tracking-tight">
                          {exp.company}
                        </h3>
                        <p className="mt-1 text-sm font-bold text-primary">
                          {exp.role}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-text-secondary font-medium">
                          {exp.description}
                        </p>

                        {exp.highlights && exp.highlights.length > 0 && (
                          <ul className="mt-4 space-y-2 border-t border-border pt-4">
                            {exp.highlights.map((h, j) => (
                              <li key={j} className="flex items-start gap-2.5 text-xs text-text-secondary font-medium">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </Card3DTilt>
                  </div>

                </div>
              </li>
            ))}
          </ol>
        </div>
      </FadeInView>
    </Section>
  );
});

ExperienceSection.displayName = "ExperienceSection";
