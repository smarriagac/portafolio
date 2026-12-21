import { skillsByCategory } from "@/config/skills";
import { Reveal, RuleDraw, SplitHeading } from "@/components/motion";

export function SkillsSection() {
  return (
    <section id="habilidades" aria-labelledby="habilidades-title" className="pb-28 sm:pb-40">
      <div className="wrap">
        <SplitHeading id="habilidades-title" className="mb-12 sm:mb-20">
          Habilidades
        </SplitHeading>

        <div>
          {Object.entries(skillsByCategory).map(([category, skills]) => (
            <Reveal key={category}>
              <RuleDraw />
              <div className="grid gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10">
                <h3 className="t-label md:col-span-3">{category}</h3>
                <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[clamp(1.5rem,3.4vw,3rem)] font-semibold leading-tight tracking-tight md:col-span-9">
                  {skills.map((s) => (
                    <li key={s.name}>{s.name}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <RuleDraw />
      </div>
    </section>
  );
}
