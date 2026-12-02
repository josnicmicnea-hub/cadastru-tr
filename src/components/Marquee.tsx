import { services } from "@/lib/site-data";

/** Every work type from every service, in one list for the ribbon. */
const WORDS = services.flatMap((s) => s.tags);

/**
 * A slanted ribbon of work types that loops forever (CSS only).
 * Decorative: the same words are readable in the service cards.
 */
export function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center">
      {WORDS.map((w) => (
        <span key={w} className="flex items-center">
          <span className="accent-italic whitespace-nowrap px-6 font-serif text-[clamp(2rem,7vw,4.5rem)] text-paper">
            {w}
          </span>
          <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-beacon" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="7" />
            <path d="M12 2v20M2 12h20" />
          </svg>
        </span>
      ))}
    </div>
  );

  return (
    <div aria-hidden="true" className="relative z-10 overflow-hidden py-8">
      <div className="surface-ink -mx-6 -rotate-2 py-4 shadow-[0_20px_40px_-20px_rgb(10_13_19/0.6)]">
        <div className="marquee-track">
          {row}
          {row}
        </div>
      </div>
    </div>
  );
}
