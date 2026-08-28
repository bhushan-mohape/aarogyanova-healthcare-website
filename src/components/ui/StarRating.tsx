import { Star } from "lucide-react";
import { cn } from "../../utils/cn";

export function StarRating({ rating = 5, className, size = 16 }: { rating?: number; className?: string; size?: number }) {
  return (
    <div className={cn("flex items-center gap-1", className)} role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? "fill-amber-400 text-amber-400" : "fill-transparent text-charcoal-600/20"}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
