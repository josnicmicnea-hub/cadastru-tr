import Link from "next/link";
import { site, services, team, getMapsUrl, getWazeUrl } from "@/lib/site-data";
import { PhoneLink } from "./PhoneLink";
import { WhatsAppLink } from "./WhatsAppLink";

/** Site footer with legal identity, hours, and outbound map links (no iframe cookies) */
export function Footer() {
  return (
    <footer className="surface-ink text-paper">
      <div className="wrap grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="font-serif text-3xl font-semibold">
            {site.brand}
            <span className="text-beacon">.</span>
          </p>
          <p className="mt-2 text-sm text-paper/80">{site.legalName}</p>
          <p className="mt-1 text-sm text-paper/70">
            {site.authorization.label} · {site.authorization.series}
          </p>
          <p className="mt-1 text-sm text-paper/70">
            CUI {site.cui} · {site.regCom}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-paper/60">
            Servicii
          </p>
          <ul className="mt-3 space-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/servicii/${s.slug}`}
                  className="text-sm text-paper/90 no-underline hover:text-white"
                >
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-paper/60">
            Contact
          </p>
          <p className="mt-3 text-sm">
            {site.address.line1}
            <br />
            {site.address.city}, jud. {site.address.county}
          </p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            {team.map((person) => (
              <PhoneLink
                key={person.phoneTel}
                tel={person.phoneTel}
                label={`${person.name}, ${person.phoneDisplay}`}
                className="font-semibold text-white no-underline"
              >
                {person.name} · {person.phoneDisplay}
              </PhoneLink>
            ))}
            <WhatsAppLink className="text-paper/90 no-underline hover:text-white" />
            <a
              href={`mailto:${site.email}`}
              className="text-paper/90 no-underline hover:text-white"
            >
              {site.email}
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a
              href={getMapsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-paper/40 underline-offset-2 hover:decoration-white"
            >
              Google Maps
            </a>
            <a
              href={getWazeUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-paper/40 underline-offset-2 hover:decoration-white"
            >
              Waze
            </a>
          </div>
        </div>
      </div>

      {/* Extra bottom padding clears the two call pills plus WhatsApp on small screens */}
      <div className="wrap border-t border-white/10 pt-4 pb-56 text-center text-xs text-paper/50 md:pb-4">
        © {new Date().getFullYear()} {site.legalName}. Cadastru și intabulare · Județul Teleorman.
      </div>
    </footer>
  );
}
