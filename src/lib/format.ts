/**
 * Client-safe formatting & WhatsApp product link helpers.
 */

export function formatPrice(amount: number, locale = "en-IN", currency = "INR"): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function whatsappProductUrl(
  whatsappDigits: string,
  template: string,
  vars: { product: string; variant: string; sku: string; price: string },
): string {
  const text = template
    .replaceAll("{product}", vars.product)
    .replaceAll("{variant}", vars.variant)
    .replaceAll("{sku}", vars.sku)
    .replaceAll("{price}", vars.price);
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(text)}`;
}
