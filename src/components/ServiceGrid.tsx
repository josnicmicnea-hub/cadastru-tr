import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { PhoneLink } from "@/components/PhoneLink";
import { services, servicesIntro, team } from "@/lib/site-data";

type ServiceGridProps = {
  /** Page h1 on /servicii, h2 on the homepage */
  headingLevel?: "h1" | "h2";
  className?: string;
};

/**
 * Service categories as numbered cards with work-type chips.
 * Only the first card spans two columns. With seven services the call tile
 * fills the last cell of the 3-column grid (2 + 6 + 1).
 */
export function ServiceGrid({ headingLevel = "h2", className = "" }: ServiceGridProps) {
  const Heading = headingLevel;

  return (
    <section
      aria-labelledby="servicii-titlu"
      className={`surface-sand relative overflow-hidden ${className}`}
    >
      <div aria-hidden="true" className="plan-grid absolute inset-0 [mask-image:linear-gradient(180deg,black,transparent_70%)]" />
      <div className="wrap relative py-20 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="type-eyebrow text-beacon">{servicesIntro.eyebrow}</p>
            <Heading id="servicii-titlu" className="type-h2 mt-4 text-ink">
              {servicesIntro.title}
              <br />
              <span className="accent-italic text-plan">{servicesIntro.titleAccent}</span>
            </Heading>
          </div>
          <p className="type-lead text-ink-muted lg:pb-2">{servicesIntro.lead}</p>
        </div>

        <Reveal
          className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          staggerChildren=".svc-card"
        >
          {services.map((s, i) => {
            const featured = i === 0;
            const wide = featured;
            return (
              <Link
                key={s.slug}
                href={`/servicii/${s.slug}`}
                className={`svc-card group relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-7 no-underline transition-transform duration-500 ease-[var(--ease-out)] hover:-translate-y-1 sm:p-8 ${
                  wide ? "md:col-span-2" : ""
                } ${
                  featured
                    ? "surface-ink"
                    : "bg-white/80 shadow-[0_24px_50px_-36px_rgb(16_20_28/0.5)] ring-1 ring-line backdrop-blur"
                }`}
              >
                {featured ? (
                  <div aria-hidden="true" className="plan-grid-light absolute inset-0" />
                ) : null}
                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`font-serif text-5xl font-semibold leading-none sm:text-6xl ${
                        featured ? "text-beacon" : "text-plan/90"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-[-45deg] ${
                        featured ? "bg-beacon text-white" : "bg-ink text-white"
                      }`}
                    >
                      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                  <h3 className={`type-h3 mt-6 ${featured ? "text-paper" : "text-ink"}`}>{s.title}</h3>
                  <p
                    className={`mt-3 leading-relaxed ${
                      featured ? "max-w-2xl text-paper/75" : "text-ink-muted"
                    }`}
                  >
                    {s.summary}
                  </p>
                </div>
                <ul className="relative mt-7 flex flex-wrap gap-2" aria-label={`Lucrări ${s.shortTitle}`}>
                  {s.tags.map((t) => (
                    <li key={t} className={featured ? "chip chip-dark" : "chip"}>
                      {t}
                    </li>
                  ))}
                </ul>
              </Link>
            );
          })}
          <div className="svc-card flex flex-col justify-between rounded-[2rem] bg-beacon p-7 text-white sm:p-8 md:col-span-2 lg:col-span-1">
            <p className="type-h3">Nu știți ce lucrare vă trebuie?</p>
            <div className="mt-6">
              <p className="text-white/85">Spuneți-ne situația la telefon. Vă spunem ce documentație se potrivește.</p>
              <div className="mt-5 flex flex-col items-start gap-2">
                {team.map((person) => (
                  <PhoneLink
                    key={person.phoneTel}
                    tel={person.phoneTel}
                    label={`${person.name}, ${person.phoneDisplay}`}
                    className="btn btn-light"
                  >
                    {person.name} · {person.phoneDisplay}
                  </PhoneLink>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
