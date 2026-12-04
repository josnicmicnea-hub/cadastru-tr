import Image from "next/image";
import Link from "next/link";
import { CtaButtons } from "@/components/CtaButtons";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Marquee } from "@/components/Marquee";
import { ServiceGrid } from "@/components/ServiceGrid";
import { HeroShell } from "@/components/motion/HeroShell";
import { ParallaxPhoto } from "@/components/motion/ParallaxPhoto";
import { ProcessRail } from "@/components/motion/ProcessRail";
import { StoryStage } from "@/components/motion/StoryStage";
import {
  site,
  services,
  storyBeats,
  workSteps,
  homeFaqs,
  getMapsUrl,
  getWazeUrl,
} from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      <JsonLd />

      <HeroShell>
        <div className="hero-photo absolute inset-[-12%] will-change-transform">
          <Image
            src="/images/hero-field.jpg"
            alt="Teren agricol din Teleorman, măsurat pentru cadastru"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_13_19/0.35)_0%,rgb(10_13_19/0.55)_45%,rgb(10_13_19/0.85)_100%)]" />
        <div aria-hidden="true" className="plan-grid-light absolute inset-0" />

        <div className="hero-copy wrap relative flex min-h-[calc(100svh-var(--header-h))] flex-col justify-end pb-16 pt-16">
          <p className="type-eyebrow flex-wrap text-beacon">
            <span>{site.authorization.label}</span>
            <span className="whitespace-nowrap">{site.authorization.series}</span>
          </p>
          <h1 className="type-hero mt-5 max-w-5xl text-white">
            Casa e a ta.
            <br />
            <span className="accent-italic text-beacon">Și în acte?</span>
          </h1>
          <p className="type-lead mt-6 text-white/85">
            Cadastru, topografie și scanare laser 3D în județul Teleorman.
            Vânzarea, moștenirea sau creditul nu se mai opresc din cauza actelor.
          </p>
          <CtaButtons onDark className="mt-9" />

          <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-6 border-t border-white/20 pt-6 text-white sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Google</dt>
              <dd className="mt-1 font-serif text-3xl">
                {site.rating.value}
                <span className="text-lg text-white/60"> / 5</span>
                <span className="block font-sans text-sm text-white/60">{site.rating.count} recenzii</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Servicii</dt>
              <dd className="mt-1 font-serif text-3xl">{services.length} domenii</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Program</dt>
              <dd className="mt-1 font-serif text-xl leading-snug">L–V 09–18 · S–D 10–14</dd>
            </div>
          </dl>
        </div>
      </HeroShell>

      <ServiceGrid />

      <Marquee />

      <StoryStage beats={storyBeats} />

      <ProcessRail steps={workSteps} />

      <section className="surface-paper">
        <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="type-eyebrow text-beacon">Întrebări</p>
            <h2 className="type-h2 mt-4 text-ink">
              Ce ne întreabă
              <br />
              <span className="accent-italic text-plan">oamenii des</span>
            </h2>
            <Link href="/intrebari-frecvente" className="btn btn-secondary mt-8">
              Toate întrebările
            </Link>
          </div>
          <FaqList items={homeFaqs} />
        </div>
      </section>

      <section className="surface-ink relative overflow-hidden">
        <div aria-hidden="true" className="plan-grid-light absolute inset-0" />
        <div className="wrap relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-2">
          <div>
            <p className="type-eyebrow text-beacon">Biroul</p>
            <h2 className="type-h2 mt-4">
              Program și
              <br />
              <span className="accent-italic text-beacon">locație</span>
            </h2>
            <p className="type-lead mt-6 text-paper/80">
              {site.address.line1}
              <br />
              {site.address.city}, jud. {site.address.county}
            </p>
            <ul className="mt-8 max-w-sm">
              {site.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4 border-b border-white/15 py-3">
                  <span className="text-paper/75">{h.days}</span>
                  <span className="font-semibold">{h.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={getMapsUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                Google Maps
              </a>
              <a href={getWazeUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
                Waze
              </a>
            </div>
          </div>
          <ParallaxPhoto
            src="/images/office-desk.jpg"
            alt="Documente cadastrale pregătite pe birou"
            className="arch aspect-[4/5] max-h-[38rem] ring-[6px] ring-paper/10"
          />
        </div>
      </section>
    </>
  );
}
