import { getExperiences } from "@/config/experience";
import { Reveal, RuleDraw, SplitHeading } from "@/components/motion";
import { slugOf, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function ExperienceSection({ locale }: { locale: Locale }) {
  const id = slugOf(locale, "experience");
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pb-28 sm:pb-40">
      <div className="wrap">
        <SplitHeading id={`${id}-title`} className="mb-12 sm:mb-20">
          {getDictionary(locale).experience.title}
        </SplitHeading>

        <ol>
          {getExperiences(locale).map((e) => (
            <Reveal as="li" key={`${e.company}-${e.role}-${e.period}`}>
              <RuleDraw />
              <article className="grid gap-6 py-10 md:grid-cols-12 md:gap-8 md:py-14">
                <header className="md:col-span-4">
                  <p className="font-semibold">{e.period}</p>
                  <p className="text-ink-soft">{e.company}</p>
                </header>
                <div className="md:col-span-8">
                  <h3 className="text-[clamp(1.5rem,3.2vw,2.75rem)] font-bold leading-tight tracking-tight">
                    {e.role}
                  </h3>
                  <p className="t-body mt-4">{e.description}</p>
                  <ul className="mt-6 space-y-2">
                    {e.highlights.map((h) => (
                      <li
                        key={h}
                        className="t-body relative pl-6 before:absolute before:left-0 before:content-['—']"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
        <RuleDraw />
      </div>
    </section>
  );
}
