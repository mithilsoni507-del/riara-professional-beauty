import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

const FREE = 999;

export function CartDrawer() {
  const { lines, open, setOpen, subtotal, setQty, remove, count } = useCart();
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, setOpen]);
  if (!open) return null;
  const left = Math.max(0, FREE - subtotal);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div className="absolute inset-0 bg-foreground/40 animate-in fade-in" onClick={() => setOpen(false)} />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-background shadow-2xl animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h2 className="font-display text-2xl">Your bag <span className="text-base text-muted-foreground">({count})</span></h2>
          <button type="button" className="icon-btn" aria-label="Close bag" onClick={() => setOpen(false)}><X className="size-5" /></button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-secondary"><ShoppingBag className="size-6 text-rose" /></span>
            <p className="font-display text-2xl">Your bag is empty</p>
            <p className="text-sm text-muted-foreground">Discover salon-grade care loved by 2,000+ professionals.</p>
            <Link to="/shop" search={{ q: "", cat: "", sort: "featured" }} onClick={() => setOpen(false)} className="btn-primary mt-2">Shop bestsellers</Link>
          </div>
        ) : (
          <>
            <div className="border-b border-border px-6 py-4 text-sm">
              <p>{left > 0 ? <>You're <strong>{formatPrice(left)}</strong> away from free shipping</> : <strong className="text-rose">You've unlocked free shipping ✓</strong>}</p>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-secondary"><div className="h-full bg-rose transition-all duration-500" style={{ width: `${Math.min(100, (subtotal / FREE) * 100)}%` }} /></div>
            </div>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {lines.map(({ product: p, qty }) => (
                <li key={p.id} className="grid grid-cols-[80px_minmax(0,1fr)] gap-4 py-5">
                  <img src={p.image} alt="" width={80} height={100} loading="lazy" className="aspect-[4/5] w-20 rounded-sm object-cover" />
                  <div className="flex min-w-0 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0"><p className="truncate font-medium">{p.name}</p><p className="text-xs text-muted-foreground">{p.size}</p></div>
                      <button type="button" aria-label={`Remove ${p.name}`} onClick={() => remove(p.id)} className="shrink-0 text-muted-foreground transition-colors hover:text-destructive"><Trash2 className="size-4" /></button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center rounded-full border border-border">
                        <button type="button" aria-label="Decrease quantity" onClick={() => setQty(p.id, qty - 1)} className="grid size-8 place-items-center"><Minus className="size-3.5" /></button>
                        <span className="w-6 text-center text-sm" aria-live="polite">{qty}</span>
                        <button type="button" aria-label="Increase quantity" onClick={() => setQty(p.id, qty + 1)} className="grid size-8 place-items-center"><Plus className="size-3.5" /></button>
                      </div>
                      <span className="font-semibold">{formatPrice(p.price * qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-border px-6 py-5">
              <div className="flex justify-between text-base"><span>Subtotal</span><span className="font-semibold">{formatPrice(subtotal)}</span></div>
              <p className="mt-1 text-xs text-muted-foreground">Taxes and shipping calculated at checkout.</p>
              <button type="button" className="btn-primary mt-4 w-full">Checkout · {formatPrice(subtotal)}</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
