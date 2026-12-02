import { site, getWhatsAppUrl } from "@/lib/site-data";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

/**
 * Mobile contact: two round actions, bottom-right.
 * Replaces the full-width bar. Hidden from md up, where the header shows the number.
 */
export function FloatingContact() {
  return (
    <div
      className="fixed z-50 flex flex-col gap-3 md:hidden"
      style={{
        right: "max(1rem, env(safe-area-inset-right))",
        bottom: "max(1rem, env(safe-area-inset-bottom))",
      }}
    >
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Scrie pe WhatsApp"
        className="grid h-14 w-14 place-items-center rounded-full bg-ink text-white shadow-[0_12px_28px_rgba(16,20,28,0.28)]"
      >
        <WhatsAppIcon />
      </a>
      <a
        href={`tel:${site.phoneTel}`}
        aria-label={`Sună ${site.phoneDisplay}`}
        className="grid h-14 w-14 place-items-center rounded-full bg-ink text-white shadow-[0_12px_28px_rgba(16,20,28,0.28)]"
      >
        <PhoneIcon />
      </a>
    </div>
  );
}
