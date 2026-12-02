type IconProps = { className?: string };

/** Phone glyph for the round mobile action and header control */
export function PhoneIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path
        d="M8.5 4.8c.3-.7 1-1.1 1.7-.9l1.6.4c.6.2 1 .7 1.1 1.4l.4 2.1c.1.6-.1 1.2-.6 1.6l-1.1.9a12.5 12.5 0 0 0 4.1 4.1l.9-1.1c.4-.5 1-.7 1.6-.6l2.1.4c.7.1 1.2.5 1.4 1.1l.4 1.6c.2.7-.2 1.4-.9 1.7l-1.5.7c-.8.3-1.6.4-2.4.2C12.4 18.2 5.8 11.6 5.2 6.7c-.2-.8-.1-1.6.2-2.4l.6-1.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** WhatsApp glyph, drawn in currentColor so the button color stays independent */
export function WhatsAppIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12.04 3C7.31 3 3.5 6.7 3.5 11.3c0 1.46.4 2.88 1.16 4.13L3.4 21l5.72-1.22a8.7 8.7 0 0 0 2.92.5c4.73 0 8.54-3.7 8.54-8.3S16.77 3 12.04 3Zm4.86 11.72c-.2.57-1.17 1.08-1.63 1.15-.42.06-.95.09-1.54-.1-.35-.1-.8-.26-1.38-.51-2.43-1.05-4.01-3.5-4.13-3.66-.12-.17-.99-1.32-.99-2.52 0-1.2.63-1.79.85-2.03.22-.24.48-.3.64-.3h.46c.15 0 .35-.06.55.42.2.48.69 1.66.75 1.78.06.12.1.26.02.42-.08.17-.12.27-.24.41-.12.15-.25.33-.36.44-.12.12-.24.24-.1.47.14.24.62 1.02 1.33 1.65.91.81 1.68 1.07 1.92 1.19.24.12.38.1.52-.06.14-.17.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.14 1.15Z" />
    </svg>
  );
}
