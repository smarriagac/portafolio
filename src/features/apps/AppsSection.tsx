import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { playStoreUrl, publishedApps } from "@/config/apps";
import { Reveal, RuleDraw, SplitHeading } from "@/components/motion";

export function AppsSection() {
  return (
    <section id="apps" aria-labelledby="apps-title" className="pb-28 sm:pb-40">
      <div className="wrap">
        <SplitHeading id="apps-title" className="mb-4">
          Apps y plataformas
        </SplitHeading>
        <p className="t-body mb-12 sm:mb-20">
          Tres apps Flutter publicadas en Google Play y una plataforma web de transporte público.
        </p>

        <ul>
          {publishedApps.map((app, i) => (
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
                      aria-label={`${app.name} — ver en Google Play`}
                      className="link mt-8 inline-flex items-center gap-2 font-semibold"
                    >
                      Ver en Google Play
                      <ArrowUpRight aria-hidden="true" className="size-5" />
                    </a>
                  ) : (
                    <p className="t-label mt-8">{app.availability}</p>
                  )}
                </div>

                <div
                  role="region"
                  aria-label={`Capturas de ${app.name}`}
                  tabIndex={0}
                  className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4 lg:col-span-7 lg:mx-0 lg:px-0"
                >
                  {app.screenshots.map((s, n) => (
                    <Image
                      key={s.src}
                      src={s.src}
                      alt={s.alt}
                      width={540}
                      height={960}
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
