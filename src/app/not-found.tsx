import Link from "next/link";
import { CtaButtons } from "@/components/CtaButtons";

export default function NotFound() {
  return (
    <section className="wrap py-20">
      <h1 className="font-serif text-4xl font-semibold text-ink">
        Pagina nu a fost găsită
      </h1>
      <p className="mt-4 max-w-xl text-lg text-ink-muted">
        Linkul poate fi greșit sau pagina a fost mutată. Întoarceți-vă la
        pagina principală sau sunați-ne direct.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block text-sm font-semibold text-plan no-underline hover:underline"
      >
        ← Acasă
      </Link>
      <CtaButtons className="mt-8" />
    </section>
  );
}
