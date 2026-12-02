import type { Metadata } from "next";
import { CtaButtons } from "@/components/CtaButtons";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { site, workSteps } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Cum lucrăm",
  description:
    "De la telefon la măsurători și depunere la OCPI Teleorman: pașii unei lucrări de cadastru.",
};

export default function CumLucramPage() {
  return (
    <>
      <PageHero
        eyebrow="Proces"
        title="Cum lucrăm"
        lead="Un drum clar: clarificare la telefon, măsurători pe teren, documentație și depunere la oficiul de cadastru."
      />

      <section className="wrap py-14">
        <Reveal className="space-y-8" staggerChildren=".process-step">
          {workSteps.map((step, i) => (
            <div
              key={step.title}
              className="process-step grid gap-4 border-b border-line pb-8 sm:grid-cols-[5rem_1fr]"
            >
              <span className="font-serif text-4xl font-semibold text-plan">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {step.title}
                </h2>
                <p className="mt-2 max-w-2xl text-lg text-ink-muted">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-12 max-w-3xl rounded-[2rem] bg-white/80 p-7 shadow-[0_24px_50px_-36px_rgb(16_20_28/0.5)] ring-1 ring-line">
          <h2 className="font-serif text-xl font-semibold text-ink">
            Despre termenele oficiului
          </h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            Termenele de recepție și înscriere la Oficiul de Cadastru și
            Publicitate Imobiliară Teleorman sunt stabilite de ANCPI și curg
            pentru dosarul complet. Ele pot diferi între tipuri de lucrări și se
            pot actualiza. Pentru programul de ghișeu și contactul oficiului,
            consultați pagina oficială{" "}
            <a
              href={site.ocpiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-plan underline underline-offset-2"
            >
              OCPI Teleorman
            </a>
            .
          </p>
          <p className="mt-3 leading-relaxed text-ink-muted">
            Noi pregătim documentația și vă spunem ce urmează după depunere.
            Oferta de preț pentru munca noastră este separată de taxele oficiului.
          </p>
        </Reveal>

        <div className="mt-12">
          <CtaButtons />
        </div>
      </section>
    </>
  );
}
