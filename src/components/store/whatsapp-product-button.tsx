import { MessageCircle } from "lucide-react";

import { formatPrice, whatsappProductUrl } from "@/lib/format";
import { cn } from "@/lib/utils";

export function WhatsAppProductButton({
  whatsappDigits,
  template,
  productTitle,
  variantLabel,
  sku,
  price,
  currencyLocale,
  currency,
  label,
  externalLabel,
  className,
}: {
  whatsappDigits: string;
  template: string;
  productTitle: string;
  variantLabel: string;
  sku: string;
  price: number;
  currencyLocale: string;
  currency: string;
  label: string;
  externalLabel?: string;
  className?: string;
}) {
  const href = whatsappProductUrl(whatsappDigits, template, {
    product: productTitle,
    variant: variantLabel,
    sku,
    price: formatPrice(price, currencyLocale, currency),
  });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-whatsapp/30 bg-whatsapp/10 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-whatsapp hover:text-whatsapp-foreground",
        className,
      )}
    >
      <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
      {externalLabel ? <span className="sr-only">{externalLabel}</span> : null}
    </a>
  );
}
