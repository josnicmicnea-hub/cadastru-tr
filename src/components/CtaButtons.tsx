import { team } from "@/lib/site-data";
import { PhoneLink } from "./PhoneLink";
import { WhatsAppLink } from "./WhatsAppLink";

type CtaButtonsProps = {
  className?: string;
  /** Light pills, for use on the dark hero */
  onDark?: boolean;
};

/** Both direct lines, plus WhatsApp on the firm number. Rounded, same height. */
export function CtaButtons({ className = "", onDark = false }: CtaButtonsProps) {
  const callClass = onDark ? "btn btn-light" : "btn btn-primary";

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {team.map((person) => (
        <PhoneLink
          key={person.phoneTel}
          tel={person.phoneTel}
          label={`${person.name}, ${person.phoneDisplay}`}
          className={callClass}
        >
          {person.name} · {person.phoneDisplay}
        </PhoneLink>
      ))}
      <WhatsAppLink className={onDark ? "btn btn-light" : "btn btn-secondary"}>WhatsApp</WhatsAppLink>
    </div>
  );
}
