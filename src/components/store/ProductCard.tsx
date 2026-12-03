import { useState } from "react";
import { Plus, X } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [detailsOpen, setDetailsOpen] = useState(false);
  return (
    <article className="group flex h-full flex-col">
      <div className="relative overflow-hidden rounded-sm bg-secondary">
        <button type="button" onClick={() => setDetailsOpen(true)} className="block w-full text-left" aria-label={`View details for ${product.name}`}>
          <img src={product.image} alt={product.name} width={1024} height={1024} loading="lazy" decoding="async"
            className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        </button>
        <button type="button" onClick={() => add(product.id)} aria-label={`Add ${product.name} to bag`}
          className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 rounded-full bg-primary py-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground shadow-lg transition-all duration-300 hover:bg-rose focus-visible:translate-y-0 focus-visible:opacity-100 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <Plus className="size-4" /> Add to bag
        </button>
      </div>
      <div className="mt-4 flex flex-1 flex-col gap-1.5">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{product.category} · {product.size}</p>
        <button type="button" onClick={() => setDetailsOpen(true)} className="text-left font-display text-xl leading-tight hover:text-rose">{product.name}</button>
        <p className="mt-auto flex items-baseline gap-2 pt-1"><span className="font-semibold">{formatPrice(product.price)}</span></p>
        <button type="button" onClick={() => setDetailsOpen(true)} className="mt-2 text-left text-xs font-semibold uppercase tracking-widest text-rose underline underline-offset-4">View product details</button>
      </div>
      {detailsOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/60 p-4" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setDetailsOpen(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby={`details-${product.id}`} className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm bg-background p-5 shadow-2xl sm:p-8">
            <button type="button" onClick={() => setDetailsOpen(false)} aria-label="Close product details" className="absolute right-4 top-4 rounded-full p-2 hover:bg-secondary"><X className="size-5" /></button>
            <div className="grid gap-6 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <div className="space-y-4">
                <img src={product.image} alt={product.name} className="aspect-[4/5] w-full rounded-sm bg-secondary object-cover" />
                <img src={product.infoGraphic} alt={`${product.name} product information and benefits`} className="w-full rounded-sm object-contain" loading="lazy" />
              </div>
              <div className="space-y-4 pt-2">
                <p className="eyebrow">{product.category} · {product.size}</p>
                <h2 id={`details-${product.id}`} className="font-display text-3xl">{product.name}</h2>
                <p className="text-xl font-semibold">{formatPrice(product.price)}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
                <div><h3 className="mb-2 text-sm font-semibold uppercase tracking-wider">Ingredients that make it unique</h3><ul className="space-y-2">{product.ingredients.map((item) => <li key={item.name} className="text-sm"><strong>{item.name}:</strong> <span className="text-muted-foreground">{item.benefit}</span></li>)}</ul></div>
                <div><h3 className="mb-1 text-sm font-semibold uppercase tracking-wider">Who is it for?</h3><p className="text-sm text-muted-foreground">{product.targets}</p><p className="mt-1 text-sm text-muted-foreground">{product.hairType}</p></div>
                <div><h3 className="mb-1 text-sm font-semibold uppercase tracking-wider">How to use</h3><p className="text-sm text-muted-foreground">{product.howToUse}</p></div>
                <div><h3 className="mb-1 text-sm font-semibold uppercase tracking-wider">When to use</h3><p className="text-sm text-muted-foreground">{product.whenToUse}</p></div>
                <div><h3 className="mb-1 text-sm font-semibold uppercase tracking-wider">Benefits</h3><ul className="space-y-2">{product.featureBenefits.map((item) => <li key={item.title} className="text-sm"><strong>{item.title}:</strong> <span className="text-muted-foreground">{item.description}</span></li>)}</ul></div>
                <button type="button" onClick={() => { add(product.id); setDetailsOpen(false); }} className="btn-primary w-full"><Plus className="mr-2 inline size-4" /> Add to bag</button>
              </div>
            </div>
          </section>
        </div>
      )}
    </article>
  );
}
