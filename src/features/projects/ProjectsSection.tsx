import { ArrowUpRight } from "lucide-react";
import { getProjects } from "@/config/projects";
import { Reveal, RuleDraw, SplitHeading } from "@/components/motion";
import { fmt, slugOf, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function ProjectsSection({ locale }: { locale: Locale }) {
  const { projects: t } = getDictionary(locale);
  const id = slugOf(locale, "projects");
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pb-28 sm:pb-40">
      <div className="wrap">
        <SplitHeading id={`${id}-title`} className="mb-12 sm:mb-20">
          {t.title}
        </SplitHeading>

        <ul>
          {getProjects(locale).map((p) => (
            <Reveal as="li" key={p.slug}>
              <RuleDraw />
              <a
                href={p.githubUrl ?? p.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={fmt(t.viewCodeAria, { title: p.title })}
                className="row relative grid gap-4 px-0 py-8 sm:grid-cols-12 sm:-mx-4 sm:gap-6 sm:px-4 sm:py-10"
              >
                <span className="row-fill" aria-hidden="true" />
                <div className="sm:col-span-8">
                  <h3 className="text-[clamp(1.75rem,4.4vw,4rem)] font-bold leading-none tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-4 max-w-[52ch] text-base opacity-70">
                    {p.description}
                  </p>
                </div>
                <p className="text-sm font-semibold sm:col-span-3 sm:pt-2">
                  {p.techStack.join(" · ")}
                </p>
                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden size-7 justify-self-end sm:col-span-1 sm:block"
                />
              </a>
            </Reveal>
          ))}
        </ul>
        <RuleDraw />
      </div>
    </section>
  );
}
