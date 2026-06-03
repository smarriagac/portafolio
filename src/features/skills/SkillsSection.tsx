"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { FadeInView } from "@/components/animations/FadeInView";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { skillsByCategory } from "@/config/skills";

/* ── Props ──────────────────────────────────────────────── */

export interface SkillsSectionProps extends HTMLAttributes<HTMLElement> {}

/* ── Level badge ────────────────────────────────────────── */

function LevelDot({ level }: { level: number }) {
  const dots = Math.round((level / 100) * 5);
  return (
    <div className="flex items-center gap-[3px]" role="img" aria-label={`Nivel: ${level}%`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={cn(
            "inline-block h-[3px] w-[3px] rounded-full transition-colors duration-300",
            i < dots ? "bg-primary" : "bg-border",
          )}
        />
      ))}
    </div>
  );
}

/* ── Component ──────────────────────────────────────────── */

export const SkillsSection = forwardRef<HTMLElement, SkillsSectionProps>(
  ({ className, ...props }, ref) => {
    const categories = Object.entries(skillsByCategory);

    return (
      <Section
        ref={ref}
        id="habilidades"
        title="Habilidades"
        subtitle="Tecnologías y herramientas"
        number="02"
        className={cn(className)}
        {...props}
      >
        <FadeInView>
          <StaggerContainer className="grid gap-6 md:grid-cols-2">
            {categories.map(([category, skills]) => (
              <div
                key={category}
                className="group rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                <h3 className="mb-6 font-heading text-base font-semibold tracking-tight text-text">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group/skill flex flex-col gap-1.5 rounded-xl border border-border/60 bg-surface-alt/30 px-4 py-3 transition-all duration-200 hover:border-primary/30 hover:bg-primary/5"
                    >
                      <span className="text-sm font-medium text-text">
                        {skill.name}
                      </span>
                      {skill.level && (
                        <LevelDot level={skill.level} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </StaggerContainer>
        </FadeInView>
      </Section>
    );
  },
);

SkillsSection.displayName = "SkillsSection";
