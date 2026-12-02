import { PhoneLink } from "./PhoneLink";
import { WhatsAppLink } from "./WhatsAppLink";
import { site } from "@/lib/site-data";

type CtaButtonsProps = {
  className?: string;
  /** Light pills, for use on the dark hero */
  onDark?: boolean;
};

/** Pill call + WhatsApp. Rounded, same height, no hard rectangles. */
export function CtaButtons({ className = "", onDark = false }: CtaButtonsProps) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <PhoneLink className={onDark ? "btn btn-light" : "btn btn-primary"}>
        Sună acum · {site.phoneDisplay}
      </PhoneLink>
      <WhatsAppLink className={onDark ? "btn btn-light" : "btn btn-secondary"}>
        WhatsApp
      </WhatsAppLink>
    </div>
  );
}
