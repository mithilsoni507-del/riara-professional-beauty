import { Plus } from "lucide-react";
import { useCart } from "@/lib/cart";
import { discountPct, formatPrice, type Product } from "@/lib/products";
import { Stars } from "./Stars";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const off = discountPct(product);
  return (
    <article className="group flex h-full flex-col">
      <div className="relative overflow-hidden rounded-sm bg-secondary">
        <img src={product.image} alt={product.name} width={1024} height={1024} loading="lazy" decoding="async"
          className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {off > 0 && <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary-foreground">−{off}%</span>}
          {product.badge && <span className="rounded-full bg-background/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-foreground">{product.badge}</span>}
        </div>
        <button type="button" onClick={() => add(product.id)} aria-label={`Add ${product.name} to bag`}
          className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 rounded-full bg-primary py-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground shadow-lg transition-all duration-300 hover:bg-rose focus-visible:translate-y-0 focus-visible:opacity-100 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <Plus className="size-4" /> Add to bag
        </button>
      </div>
      <div className="mt-4 flex flex-1 flex-col gap-1.5">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{product.category} · {product.size}</p>
        <h3 className="font-display text-xl leading-tight">{product.name}</h3>
        <Stars rating={product.rating} reviews={product.reviews} />
        <p className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="font-semibold">{formatPrice(product.price)}</span>
          {product.compareAt && <s className="text-sm text-muted-foreground">{formatPrice(product.compareAt)}</s>}
        </p>
      </div>
    </article>
  );
}
