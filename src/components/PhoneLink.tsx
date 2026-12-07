import { site } from "@/lib/site-data";

type PhoneLinkProps = {
  className?: string;
  children?: React.ReactNode;
  /** When true, prefix a phone glyph. Parent supplies the color. */
  showIcon?: boolean;
  /** Defaults to the firm line so existing single-number calls keep working */
  tel?: string;
  /** Spoken name for the link, usually the person plus their number */
  label?: string;
};

/**
 * Always-visible tel: link — never delayed by animation so a call stays one tap.
 */
export function PhoneLink({
  className = "",
  children,
  showIcon = false,
  tel = site.phoneTel,
  label = site.phoneDisplay,
}: PhoneLinkProps) {
  return (
    <a href={`tel:${tel}`} className={className} aria-label={`Sună ${label}`}>
      {showIcon ? <span aria-hidden="true">📞 </span> : null}
      {children ?? label}
    </a>
  );
}
