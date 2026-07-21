"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { FadeInView } from "@/components/animations/FadeInView";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { skillsByCategory } from "@/config/skills";
import { Card3DTilt } from "@/components/3d/Card3DTilt";
import { Cpu, Smartphone, Layers, Wrench } from "lucide-react";

export interface SkillsSectionProps extends HTMLAttributes<HTMLElement> {}

function LevelBar({ level }: { level: number }) {
  return (
    <div
      className="w-full bg-slate-800/80 dark:bg-white/10 rounded-full h-2 overflow-hidden mt-2 border border-white/10"
      role="img"
      aria-label={`Nivel: ${level}%`}
    >
      <div
        className="h-full bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 rounded-full transition-all duration-700 shadow-[0_0_10px_rgba(0,240,255,0.6)]"
        style={{ width: `${level}%` }}
      />
    </div>
  );
}

const categoryIcons: Record<string, React.ReactNode> = {
  "Desarrollo Móvil": <Smartphone className="h-5 w-5 text-cyan-400" />,
  "Electrónica & Hardware": <Cpu className="h-5 w-5 text-emerald-400" />,
  "Arquitectura & Backend": <Layers className="h-5 w-5 text-amber-400" />,
  "Frontend": <Layers className="h-5 w-5 text-cyan-400" />,
  "Lenguajes": <Cpu className="h-5 w-5 text-emerald-400" />,
  "Herramientas": <Wrench className="h-5 w-5 text-pink-400" />,
};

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
        className={cn("relative z-10", className)}
        {...props}
      >
        <FadeInView>
          <StaggerContainer className="grid gap-8 md:grid-cols-2">
            {categories.map(([category, skills]) => (
              <Card3DTilt key={category} maxTilt={8} scale={1.02} glare={true}>
                <div className="h-full rounded-2xl border border-border bg-surface-alt/90 p-7 backdrop-blur-xl transition-all duration-300 shadow-md">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface border border-border">
                      {categoryIcons[category] || <Cpu className="h-5 w-5 text-primary" />}
                    </div>
                    <h3 className="font-heading text-lg font-bold text-text tracking-tight">
                      {category}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group/skill flex flex-col justify-between gap-1.5 rounded-xl border border-border bg-surface p-4 transition-all duration-200 hover:border-primary/50 hover:bg-primary/10 hover:-translate-y-1 shadow-sm"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-text group-hover/skill:text-primary transition-colors">
                            {skill.name}
                          </span>
                          {skill.level && (
                            <span className="text-xs font-mono font-extrabold text-cyan-400 dark:text-cyan-300">
                              {skill.level}%
                            </span>
                          )}
                        </div>
                        {skill.level && <LevelBar level={skill.level} />}
                      </div>
                    ))}
                  </div>
                </div>
              </Card3DTilt>
            ))}
          </StaggerContainer>
        </FadeInView>
      </Section>
    );
  }
);

SkillsSection.displayName = "SkillsSection";
