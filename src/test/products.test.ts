import { describe, expect, it } from "vitest";
import { PRODUCTS, filterProducts, discountPct } from "@/lib/products";
import { cartSubtotal } from "@/lib/cart";

describe("store rules", () => {
  it("filters by category and search", () => {
    expect(filterProducts(PRODUCTS, "", "Skincare", "featured").every((p) => p.category === "Skincare")).toBe(true);
    expect(filterProducts(PRODUCTS, "argan", "", "featured").map((p) => p.id)).toContain("argan-oil");
    expect(filterProducts(PRODUCTS, "zzz", "", "featured")).toHaveLength(0);
  });
  it("sorts by price ascending", () => {
    const r = filterProducts(PRODUCTS, "", "", "price-asc");
    expect(r[0]!.price).toBeLessThanOrEqual(r[r.length - 1]!.price);
  });
  it("computes discount and subtotal", () => {
    const p = PRODUCTS[0]!;
    expect(discountPct({ ...p, price: 75, compareAt: 100 })).toBe(25);
    expect(cartSubtotal([{ product: { ...p, price: 100 }, qty: 3 }])).toBe(300);
  });
});
