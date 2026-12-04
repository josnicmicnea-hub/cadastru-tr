import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaButtons } from "@/components/CtaButtons";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { getServiceBySlug, services } from "@/lib/site-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const index = services.findIndex((s) => s.slug === service.slug);
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero eyebrow={`Serviciul ${String(index + 1).padStart(2, "0")} / ${String(services.length).padStart(2, "0")}`} title={service.title} lead={service.hook}>
        <ul className="mt-7 flex flex-wrap gap-2" aria-label="Tipuri de lucrări">
          {service.tags.map((t) => (
            <li key={t} className="chip bg-white">
              {t}
            </li>
          ))}
        </ul>
      </PageHero>

      <article className="wrap py-16 sm:py-24">
        <Reveal className="max-w-3xl space-y-5 text-lg leading-relaxed text-ink-muted">
          <p className="font-serif text-xl leading-snug text-ink sm:text-3xl">{service.summary}</p>
          {service.body.map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
        </Reveal>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          <Reveal className="rounded-[2rem] bg-white/80 p-7 shadow-[0_24px_50px_-36px_rgb(16_20_28/0.5)] ring-1 ring-line">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Când aveți nevoie
            </h2>
            <ul className="mt-4 space-y-3 text-ink-muted [&>li]:relative [&>li]:pl-6 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.6em] [&>li]:before:h-2 [&>li]:before:w-2 [&>li]:before:rounded-full [&>li]:before:bg-beacon">
              {service.whenNeeded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="rounded-[2rem] bg-white/80 p-7 shadow-[0_24px_50px_-36px_rgb(16_20_28/0.5)] ring-1 ring-line">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Acte uzuale
            </h2>
            <ul className="mt-4 space-y-3 text-ink-muted [&>li]:relative [&>li]:pl-6 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.6em] [&>li]:before:h-2 [&>li]:before:w-2 [&>li]:before:rounded-full [&>li]:before:bg-beacon">
              {service.documents.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-muted">
              Lista exactă se confirmă la telefon, după situația dumneavoastră.
            </p>
          </Reveal>

          <Reveal className="rounded-[2rem] bg-white/80 p-7 shadow-[0_24px_50px_-36px_rgb(16_20_28/0.5)] ring-1 ring-line">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Ce primiți
            </h2>
            <ul className="mt-4 space-y-3 text-ink-muted [&>li]:relative [&>li]:pl-6 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.6em] [&>li]:before:h-2 [&>li]:before:w-2 [&>li]:before:rounded-full [&>li]:before:bg-beacon">
              {service.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="surface-ink relative mt-16 overflow-hidden rounded-[2rem] p-8 sm:p-12">
          <h2 className="type-h3">
            Clarificați situația <span className="accent-italic text-beacon">acum</span>
          </h2>
          <p className="mt-3 max-w-2xl text-paper/75">
            {service.offerNote ??
              "Oferta se dă la telefon, după tipul imobilului și actele pe care le aveți. Taxele de la oficiul de cadastru sunt separate de onorariul pentru documentație."}
          </p>
          <CtaButtons onDark className="mt-8" />
        </div>

        <div className="mt-16">
          <h2 className="type-h3 text-ink">
            Alte servicii
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/servicii/${s.slug}`}
                  className="btn btn-secondary"
                >
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </>
  );
}
