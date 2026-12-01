import { Star } from "lucide-react";
export function Stars({ rating, reviews }: { rating: number; reviews?: number }) {
  return (
    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <span className="flex text-gold" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} className="size-3.5" fill={i < Math.round(rating) ? "currentColor" : "none"} strokeWidth={1.5} />
        ))}
      </span>
      <span className="sr-only">Rated {rating} out of 5</span>
      <span aria-hidden>{rating.toFixed(1)}</span>
      {reviews !== undefined && <span>({reviews.toLocaleString("en-IN")})</span>}
    </div>
  );
}
