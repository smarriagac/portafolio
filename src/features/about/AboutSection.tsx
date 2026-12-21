import { getPersonal } from "@/config/personal";
import { ScrubText } from "@/components/motion";
import { slugOf, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function AboutSection({ locale }: { locale: Locale }) {
  const id = slugOf(locale, "about");
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-28 sm:py-40">
      <div className="wrap grid gap-8 md:grid-cols-12">
        <h2 id={`${id}-title`} className="t-label md:col-span-3">
          {getDictionary(locale).about.title}
        </h2>
        <ScrubText className="md:col-span-9">{getPersonal(locale).bio}</ScrubText>
      </div>
    </section>
  );
}
