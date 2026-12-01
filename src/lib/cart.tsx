import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { PRODUCTS, type Product } from "./products";

export interface CartLine { product: Product; qty: number }
interface CartCtx {
  lines: CartLine[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
}
const Ctx = createContext<CartCtx | null>(null);
const KEY = "riara-cart";

export function cartSubtotal(lines: CartLine[]) {
  return lines.reduce((s, l) => s + l.product.price * l.qty, 0);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw) as Record<string, number>);
    } catch { /* ignore */ }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, loaded]);

  const value = useMemo<CartCtx>(() => {
    const lines: CartLine[] = [];
    for (const [id, qty] of Object.entries(items)) {
      const product = PRODUCTS.find((p) => p.id === id);
      if (product && qty > 0) lines.push({ product, qty });
    }
    return {
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotal: cartSubtotal(lines),
      open,
      setOpen,
      add: (id) => { setItems((s) => ({ ...s, [id]: (s[id] ?? 0) + 1 })); setOpen(true); },
      setQty: (id, qty) => setItems((s) => {
        const n = { ...s };
        if (qty <= 0) delete n[id]; else n[id] = Math.min(qty, 20);
        return n;
      }),
      remove: (id) => setItems((s) => { const n = { ...s }; delete n[id]; return n; }),
    };
  }, [items, open]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
