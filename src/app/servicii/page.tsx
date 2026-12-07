import type { Metadata } from "next";
import { CtaButtons } from "@/components/CtaButtons";
import { Marquee } from "@/components/Marquee";
import { ServiceGrid } from "@/components/ServiceGrid";

export const metadata: Metadata = {
  title: "Servicii de cadastru, topografie și identificare terenuri",
  description:
    "Cadastru și carte funciară, topografie și măsurători, identificare și trasare terenuri, documentații juridice, consultanță imobiliară, planuri urbanistice PUD/PUZ, GIS și certificate energetice în județul Teleorman.",
};

export default function ServiciiPage() {
  return (
    <>
      <ServiceGrid headingLevel="h1" />
      <Marquee />
      <section className="surface-paper">
        <div className="wrap flex flex-col items-start gap-6 py-20 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="type-eyebrow text-beacon">Ofertă</p>
            <h2 className="type-h3 mt-4 max-w-xl text-ink">
              Prețul se stabilește la telefon, după tipul imobilului și actele pe care le aveți.
            </h2>
          </div>
          <CtaButtons />
        </div>
      </section>
    </>
  );
}
