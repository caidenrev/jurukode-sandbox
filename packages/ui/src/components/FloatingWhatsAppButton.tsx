import { buildWhatsAppUrl } from "@jurukode/seo";
import { WhatsAppIcon } from "./WhatsAppIcon";

export interface FloatingWhatsAppButtonProps {
  whatsappPhone?: string;
  brandName: string;
  label?: string;
  customText?: string;
}

/**
 * Fixed bottom-right WhatsApp free consultation pill.
 */
export function FloatingWhatsAppButton({
  whatsappPhone,
  brandName,
  label = "Konsultasi Gratis",
  customText,
}: FloatingWhatsAppButtonProps) {
  const href = buildWhatsAppUrl({
    phone: whatsappPhone,
    brandName,
    intent: "konsultasi",
    customText,
  });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} via WhatsApp`}
      className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-full bg-[var(--brand-accent,#145CF2)] px-4 py-3 text-[11px] font-semibold tracking-[0.02em] text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[var(--brand-accent-hover,#0F4CD1)]"
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
