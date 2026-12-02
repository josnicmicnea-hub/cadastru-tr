import type { FaqItem } from "@/lib/site-data";

type FaqListProps = {
  items: FaqItem[];
};

/**
 * Native details/summary FAQ — works without JS, good for SEO and a11y.
 */
export function FaqList({ items }: FaqListProps) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="cursor-pointer list-none font-serif text-xl font-semibold text-ink sm:text-2xl marker:content-none [&::-webkit-details-marker]:hidden">
            <span className="flex items-start justify-between gap-4">
              {item.question}
              <span
                aria-hidden="true"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-lg text-white transition duration-300 group-open:rotate-45 group-open:bg-beacon"
              >
                +
              </span>
            </span>
          </summary>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
