import { getWhatsAppUrl } from "@/lib/site-data";

type WhatsAppLinkProps = {
  className?: string;
  children?: React.ReactNode;
  message?: string;
};

/** Opens WhatsApp with a prefilled Romanian cadastru message */
export function WhatsAppLink({ className = "", children, message }: WhatsAppLinkProps) {
  return (
    <a
      href={getWhatsAppUrl(message)}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrie pe WhatsApp"
    >
      {children ?? "WhatsApp"}
    </a>
  );
}
