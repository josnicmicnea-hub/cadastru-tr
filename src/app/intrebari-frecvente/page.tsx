import type { Metadata } from "next";
import { CtaButtons } from "@/components/CtaButtons";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Întrebări frecvente",
  description:
    "Răspunsuri despre cadastru, intabulare, acte necesare, program, costuri și acoperirea în județul Teleorman.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Întrebări"
        title="Întrebări frecvente"
        lead="Răspunsuri scurte înainte să sunați — și un telefon când situația dumneavoastră e mai particulară."
        showCta={false}
      />

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <FaqList items={faqs} />
        <div className="mt-12">
          <p className="mb-4 text-ink-muted">
            Nu ați găsit răspunsul? Spuneți-ne pe scurt cazul — vă îndrumăm.
          </p>
          <CtaButtons />
        </div>
      </section>
    </>
  );
}
