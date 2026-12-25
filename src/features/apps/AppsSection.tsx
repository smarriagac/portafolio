import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getApps, playStoreUrl } from "@/config/apps";
import { Reveal, RuleDraw, SplitHeading } from "@/components/motion";
import { fmt, slugOf, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function AppsSection({ locale }: { locale: Locale }) {
  const { apps: t } = getDictionary(locale);
  const id = slugOf(locale, "apps");
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pb-28 sm:pb-40">
      <div className="wrap">
        <SplitHeading id={`${id}-title`} className="mb-4">
          {t.title}
        </SplitHeading>
        <p className="t-body mb-12 sm:mb-20">
          {t.intro}
        </p>

        <ul>
          {getApps(locale).map((app, i) => (
            <Reveal as="li" key={app.slug}>
              <RuleDraw />
              <article className="grid gap-8 py-10 sm:py-14 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-5">
                  <p className="t-label">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-none tracking-tight">
                    {app.name}
                  </h3>
                  <p className="mt-5 max-w-[40ch] text-lg">{app.tagline}</p>
                  <p className="mt-5 text-sm font-semibold">
                    {app.techStack.join(" · ")}
                  </p>
                  {app.packageId ? (
                    <a
                      href={playStoreUrl(app.packageId)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={fmt(t.viewOnPlayAria, { name: app.name })}
                      className="link mt-8 inline-flex items-center gap-2 font-semibold"
                    >
                      {t.viewOnPlay}
                      <ArrowUpRight aria-hidden="true" className="size-5" />
                    </a>
                  ) : (
                    <p className="t-label mt-8">{app.availability}</p>
                  )}
                </div>

                <div
                  role="region"
                  aria-label={fmt(t.screenshotsLabel, { name: app.name })}
                  tabIndex={0}
                  className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4 lg:col-span-7 lg:mx-0 lg:px-0"
                >
                  {app.screenshots.map((s, n) => (
                    <Image
                      key={s.src}
                      src={s.src}
                      alt={s.alt}
                      width={s.width}
                      height={s.height}
                      sizes="(min-width: 1024px) 18rem, 70vw"
                      loading={i === 0 && n < 2 ? "eager" : "lazy"}
                      className="h-auto w-[70vw] max-w-72 shrink-0 snap-start border border-rule sm:w-72"
                    />
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
        <RuleDraw />
      </div>
    </section>
  );
}
