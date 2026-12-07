import type { Metadata } from "next";
import { CtaButtons } from "@/components/CtaButtons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { TeamList } from "@/components/TeamList";
import { PhoneLink } from "@/components/PhoneLink";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import {
  site,
  team,
  getMapsUrl,
  getWazeUrl,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.brand}: ${team.map((person) => person.phoneDisplay).join(" și ")}, ${site.address.line1}, ${site.address.city}. Program ${site.hoursShort}.`,
};

export default function ContactPage() {
  return (
    <>
      <JsonLd />
      <PageHero
        eyebrow="Contact"
        title="Contact"
        lead="Sunați sau scrieți pe WhatsApp. Spuneți pe scurt tipul imobilului și ce vreți să faceți."
        showCta={false}
      />

      <section className="wrap grid gap-10 py-14 lg:grid-cols-2">
        <div className="space-y-8">
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink">
              Telefon și mesaje
            </h2>
            <div className="mt-3 flex flex-col gap-3 text-lg">
              {/* Both direct lines, same people as the list further down */}
              {team.map((person) => (
                <PhoneLink
                  key={person.phoneTel}
                  tel={person.phoneTel}
                  label={`${person.name}, ${person.phoneDisplay}`}
                  showIcon
                  className="font-semibold text-signal no-underline"
                >
                  <span>
                    <span className="block text-sm font-medium text-ink-muted">{person.name}</span>
                    {person.phoneDisplay}
                  </span>
                </PhoneLink>
              ))}
              <WhatsAppLink className="font-semibold text-plan no-underline" />
              <a
                href={`mailto:${site.email}`}
                className="text-ink-muted no-underline hover:text-ink"
              >
                {site.email}
              </a>
              <a
                href={site.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-muted no-underline hover:text-ink"
              >
                Facebook
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-xl font-semibold text-ink">
              Adresă
            </h2>
            <p className="mt-3 text-ink-muted">
              {site.address.line1}
              <br />
              {site.address.city}, jud. {site.address.county}
              <br />
              {site.address.postalCode}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={getMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Deschide în Google Maps
              </a>
              <a
                href={getWazeUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Navighează cu Waze
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-xl font-semibold text-ink">
              Program
            </h2>
            <ul className="mt-3 max-w-sm space-y-2">
              {site.hours.map((h) => (
                <li
                  key={h.days}
                  className="flex justify-between gap-4 border-b border-line py-2 text-sm"
                >
                  <span>{h.days}</span>
                  <span className="font-semibold">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <CtaButtons />
        </div>

        {/* Map-free visual panel: directions without third-party cookie iframe */}
        <div className="flex flex-col justify-between rounded-[2rem] bg-paper-deep/70 p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-ink-muted">
              Identitate
            </p>
            <p className="mt-3 font-serif text-2xl font-semibold text-ink">
              {site.legalName}
            </p>
            <p className="mt-2 text-ink-muted">
              {site.authorization.label}
              <br />
              Seria {site.authorization.series}
              <br />
              CUI {site.cui} · {site.regCom}
            </p>
          </div>
          <p className="mt-10 text-sm leading-relaxed text-ink-muted">
            {site.rating.source}: {site.rating.value} din 5, pe baza a{" "}
            {site.rating.count} recenzii. Acoperim {site.coverage}.
          </p>
        </div>
      </section>

      <section className="wrap pb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink">Oameni</h2>
        <p className="mt-3 max-w-2xl text-ink-muted">
          Puteți suna biroul sau direct persoana care vă preia lucrarea.
        </p>
        <div className="mt-6">
          <TeamList />
        </div>
      </section>
    </>
  );
}
