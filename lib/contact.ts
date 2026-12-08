/**
 * Contact links.
 *
 * The WhatsApp escape hatch appears in three places — the nav, the closing
 * CTA and the floating button — so the link is built in one place. The number
 * is still the placeholder until the real line is provisioned; see
 * NEXT_PUBLIC_WHATSAPP_NUMBER in .env.example.
 */
export function whatsappUrl(message?: string): string {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "85200000000";
  const base = `https://wa.me/${number}`;
  return message
    ? `${base}?text=${encodeURIComponent(message)}`
    : base;
}
