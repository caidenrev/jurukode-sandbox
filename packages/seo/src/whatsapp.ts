const DEFAULT_FALLBACK_PHONE = "6285100000000";

export type WhatsAppIntent = "konsultasi" | "paket" | "layanan";

export interface BuildWhatsAppUrlOptions {
  phone?: string;
  brandName: string;
  intent?: WhatsAppIntent;
  itemName?: string;
  customText?: string;
}

/**
 * Normalizes an Indonesian phone string into `62`-prefixed digits,
 * falling back to `6285100000000` when missing or invalid.
 */
export function normalizeIndonesianPhone(phone?: string): string {
  const digits = (phone ?? "").replace(/\D/g, "");
  if (!digits || /^0+$/.test(digits)) {
    return DEFAULT_FALLBACK_PHONE;
  }

  if (digits.startsWith("0062")) {
    const subscriberDigits = digits.replace(/^0062/, "");
    return subscriberDigits
      ? `62${subscriberDigits}`
      : DEFAULT_FALLBACK_PHONE;
  }

  if (digits.startsWith("62")) {
    return digits.length > 2 ? digits : DEFAULT_FALLBACK_PHONE;
  }

  if (digits.startsWith("0")) {
    const subscriberDigits = digits.replace(/^0+/, "");
    return subscriberDigits
      ? `62${subscriberDigits}`
      : DEFAULT_FALLBACK_PHONE;
  }

  return `62${digits}`;
}

/**
 * Builds a `https://wa.me/...` conversion link with an encoded Indonesian
 * free-consultation message.
 */
export function buildWhatsAppUrl(options: BuildWhatsAppUrlOptions): string {
  const {
    phone,
    brandName,
    intent = "konsultasi",
    itemName,
    customText,
  } = options;
  const normalizedPhone = normalizeIndonesianPhone(phone);

  const trimmedCustom = customText?.trim();
  const trimmedItemName = itemName?.trim();
  let message: string;

  if (trimmedCustom) {
    message = trimmedCustom;
  } else if (intent === "paket" && trimmedItemName) {
    message = `Halo ${brandName}, saya ingin konsultasi gratis mengenai paket "${trimmedItemName}".`;
  } else if (intent === "layanan" && trimmedItemName) {
    message = `Halo ${brandName}, saya ingin konsultasi gratis mengenai layanan "${trimmedItemName}".`;
  } else {
    message = `Halo ${brandName}, saya ingin konsultasi gratis mengenai pembuatan sistem/proyek.`;
  }

  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}
