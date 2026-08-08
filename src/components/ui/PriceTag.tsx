import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface PriceTagProps {
  price: number;
  compareAtPrice?: number;
  className?: string;
  size?: "sm" | "lg";
}

export function PriceTag({ price, compareAtPrice, className, size = "sm" }: PriceTagProps) {
  return (
    <div className={cn("flex items-baseline gap-2", className)}>
      <span
        className={cn("font-display font-medium tabular-nums text-paper", size === "lg" ? "text-2xl" : "text-base")}
      >
        {formatPrice(price)}
      </span>
      {compareAtPrice && (
        <span className="text-sm tabular-nums text-paper-dim line-through">{formatPrice(compareAtPrice)}</span>
      )}
    </div>
  );
}
