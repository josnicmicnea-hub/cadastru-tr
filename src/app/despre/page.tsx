import type { Metadata } from "next";
import Image from "next/image";
import { CtaButtons } from "@/components/CtaButtons";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Despre",
  description: `${site.legalName} — inginer autorizat ANCPI categoria B, ${site.authorization.series}, cadastru în județul Teleorman.`,
};

export default function DesprePage() {
  return (
    <>
      <PageHero
        eyebrow="Despre"
        title="Despre birou"
        lead="Inginer topograf autorizat, documentații cadastrale pentru proprietari din județul Teleorman."
      />

      <section className="wrap grid gap-10 py-14 lg:grid-cols-2 lg:items-start">
        <Reveal className="space-y-5 text-lg leading-relaxed text-ink-muted">
          <p>
            <strong className="text-ink">{site.personName}</strong> lucrează ca{" "}
            {site.legalName}, cu autorizație ANCPI categoria{" "}
            {site.authorization.category}, seria{" "}
            <strong className="text-ink">{site.authorization.series}</strong>.
          </p>
          <p>
            Activitatea acoperă măsurători topografice, documentații pentru
            intabulare, dezmembrare și alipire, actualizarea imobilelor deja
            înscrise, planuri de situație și trasarea limitelor pe teren.
          </p>
          <p>
            Zona de lucru este județul Teleorman: {site.coverage}. Deplasările
            se stabilesc la programare — aceste localități sunt puncte de
            acoperire, nu sedii separate.
          </p>
          <p>
            CUI {site.cui} · {site.regCom}. Adresa de lucru cu publicul:{" "}
            {site.address.line1}, {site.address.city}.
          </p>
        </Reveal>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Image
            src="/images/apartment-block.jpg"
            alt="Bloc de locuințe — intabulare apartamente în Alexandria"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep/40">
        <div className="wrap py-14">
          <Reveal>
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Ce nu facem pe acest site
            </h2>
            <p className="mt-3 max-w-2xl text-ink-muted">
              Nu emitem certificate energetice și nu facem studii geotehnice.
              Ne ocupăm de cadastru, topografie, scanare laser 3D, documentații
              juridice, consultanță imobiliară, PUD/PUZ și GIS. Dacă
              situația dumneavoastră cere și alte specialități, vă spunem clar
              unde se oprește rolul nostru.
            </p>
          </Reveal>
          <CtaButtons className="mt-8" />
        </div>
      </section>
    </>
  );
}
