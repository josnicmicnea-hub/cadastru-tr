import { CtaButtons } from "./CtaButtons";

type PageHeroProps = {
  title: string;
  lead: string;
  /** Small label above the title */
  eyebrow?: string;
  showCta?: boolean;
  children?: React.ReactNode;
};

/** Shared interior page hero: warm paper, plan grid, big serif title */
export function PageHero({ title, lead, eyebrow, showCta = true, children }: PageHeroProps) {
  return (
    <section className="surface-paper relative overflow-hidden">
      <div aria-hidden="true" className="plan-grid absolute inset-0 [mask-image:linear-gradient(180deg,black,transparent_85%)]" />
      <div className="wrap relative py-16 sm:py-24">
        {eyebrow ? <p className="type-eyebrow text-beacon">{eyebrow}</p> : null}
        <h1 className="type-h2 mt-4 max-w-4xl text-ink">{title}</h1>
        <p className="type-lead mt-6 text-ink-muted">{lead}</p>
        {children}
        {showCta ? <CtaButtons className="mt-9" /> : null}
      </div>
    </section>
  );
}
