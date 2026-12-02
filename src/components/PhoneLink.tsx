import { site } from "@/lib/site-data";

type PhoneLinkProps = {
  className?: string;
  children?: React.ReactNode;
  /** When true, use signal (call) color styling intent via className from parent */
  showIcon?: boolean;
};

/**
 * Always-visible tel: link — never delayed by animation so conversion stays instant.
 */
export function PhoneLink({ className = "", children, showIcon = false }: PhoneLinkProps) {
  return (
    <a href={`tel:${site.phoneTel}`} className={className} aria-label={`Sună ${site.phoneDisplay}`}>
      {showIcon ? <span aria-hidden="true">📞 </span> : null}
      {children ?? site.phoneDisplay}
    </a>
  );
}
