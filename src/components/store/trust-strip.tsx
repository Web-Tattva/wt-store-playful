import { Icon } from "@/components/primitives/icon";
import type { StoreConfig } from "@/lib/schema";
import { cn } from "@/lib/utils";

export function TrustStrip({
  items,
  className,
}: {
  items: StoreConfig["trustStrip"];
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-3 rounded-lg border bg-surface/70 p-3.5 text-xs sm:grid-cols-4",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-2 text-muted-foreground">
          <Icon name={item.icon} className="size-4 shrink-0 text-highlight" />
          <span className="leading-snug font-medium text-foreground/90">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
