import { bio } from "@/config/personal";
import { ScrubText } from "@/components/motion";

export function AboutSection() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-title" className="py-28 sm:py-40">
      <div className="wrap grid gap-8 md:grid-cols-12">
        <h2 id="sobre-mi-title" className="t-label md:col-span-3">
          Sobre mí
        </h2>
        <ScrubText className="md:col-span-9">{bio}</ScrubText>
      </div>
    </section>
  );
}
