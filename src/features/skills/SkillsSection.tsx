import { getSkillGroups } from "@/config/skills";
import { Reveal, RuleDraw, SplitHeading } from "@/components/motion";
import { slugOf, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function SkillsSection({ locale }: { locale: Locale }) {
  const id = slugOf(locale, "skills");
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pb-28 sm:pb-40">
      <div className="wrap">
        <SplitHeading id={`${id}-title`} className="mb-12 sm:mb-20">
          {getDictionary(locale).skills.title}
        </SplitHeading>

        <div>
          {getSkillGroups(locale).map(({ label, skills }) => (
            <Reveal key={label}>
              <RuleDraw />
              <div className="grid gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10">
                <h3 className="t-label md:col-span-3">{label}</h3>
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
