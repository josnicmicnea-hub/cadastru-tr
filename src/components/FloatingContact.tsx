import { team, getWhatsAppUrl } from "@/lib/site-data";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

/**
 * Mobile contact: WhatsApp plus one labeled call button per person.
 * Hidden from md up, where the header shows both numbers.
 */
export function FloatingContact() {
  return (
    <div
      className="floating-contact fixed z-50 flex flex-col items-end gap-2 md:hidden"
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
      {team.map((person) => (
        <a
          key={person.phoneTel}
          href={`tel:${person.phoneTel}`}
          aria-label={`Sună ${person.name} la ${person.phoneDisplay}`}
          className="btn btn-primary !h-auto !min-h-12 px-4 py-2 text-sm shadow-[0_12px_28px_rgba(16,20,28,0.28)]"
        >
          <PhoneIcon className="h-4 w-4 shrink-0" />
          <span className="text-left leading-tight">
            <span className="block text-[0.65rem] font-medium opacity-80">{person.name}</span>
            {person.phoneDisplay}
          </span>
        </a>
      ))}
    </div>
  );
}
