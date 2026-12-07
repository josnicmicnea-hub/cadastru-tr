import { team } from "@/lib/site-data";

/**
 * Authorized people with their own phone and email.
 * Header, footer, and call buttons use the same two numbers.
 */
export function TeamList() {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {team.map((person) => (
        <li
          key={person.email}
          className="rounded-[2rem] bg-white/80 p-7 shadow-[0_24px_50px_-36px_rgb(16_20_28/0.5)] ring-1 ring-line"
        >
          <h3 className="font-serif text-2xl font-semibold text-ink">{person.name}</h3>
          <p className="mt-2 text-ink-muted">{person.authorization}</p>
          <div className="mt-4 flex flex-col gap-1">
            <a
              href={`tel:${person.phoneTel}`}
              className="font-semibold text-signal no-underline"
            >
              {person.phoneDisplay}
            </a>
            <a
              href={`mailto:${person.email}`}
              className="text-ink-muted no-underline hover:text-ink"
            >
              {person.email}
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
