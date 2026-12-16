"use client";

import type { ProductVariant } from "@/lib/schema";
import { cn } from "@/lib/utils";

export function VariantPicker({
  variants,
  selectedId,
  onSelect,
  label,
}: {
  variants: ProductVariant[];
  selectedId: string;
  onSelect: (variant: ProductVariant) => void;
  label: string;
}) {
  return (
    <div className="space-y-2.5">
      <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">{label}</p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {variants.map((variant) => {
          const active = variant.id === selectedId;
          return (
            <button
              key={variant.id}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={!variant.inStock}
              onClick={() => onSelect(variant)}
              className={cn(
                "min-h-10 rounded-md border px-3.5 py-2 text-left text-xs font-medium transition-colors",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary/60",
                !variant.inStock && "cursor-not-allowed opacity-45 line-through",
              )}
            >
              {variant.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
