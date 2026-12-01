import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, SearchX } from "lucide-react";
import { CATEGORIES, PRODUCTS, filterProducts, type SortKey } from "@/lib/products";
import { ProductCard } from "@/components/store/ProductCard";
import { Reveal } from "@/components/store/Reveal";

const SORTS: { v: SortKey; l: string }[] = [
  { v: "featured", l: "Featured" },
  { v: "rating", l: "Top rated" },
  { v: "price-asc", l: "Price: low to high" },
  { v: "price-desc", l: "Price: high to low" },
];

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>) => {
    const sort = typeof s["sort"] === "string" && SORTS.some((x) => x.v === s["sort"]) ? (s["sort"] as SortKey) : "featured";
    return {
      q: typeof s["q"] === "string" ? s["q"] : "",
      cat: typeof s["cat"] === "string" ? s["cat"] : "",
      sort,
    };
  },
  head: () => ({
    meta: [
      { title: "Shop All — Riara Professional" },
      { name: "description", content: "Browse Riara Professional haircare, treatments, skincare and styling. Filter by category and sort by price or rating." },
      { property: "og:title", content: "Shop All — Riara Professional" },
      { property: "og:description", content: "Salon-grade hair and skin care." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

function Shop() {
  const { q, cat, sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  const results = filterProducts(PRODUCTS, q, cat, sort);
  const set = (patch: Partial<{ q: string; cat: string; sort: SortKey }>) =>
    void navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="mb-10 text-center">
        <p className="eyebrow">{cat || "The collection"}</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl">{cat ? cat : "Shop all"}</h1>
      </header>

      <div className="mb-8 flex flex-col gap-4 border-y border-border py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0 lg:pb-0" role="group" aria-label="Filter by category">
          {["", ...CATEGORIES].map((c) => (
            <button key={c || "all"} type="button" aria-pressed={cat === c} onClick={() => set({ cat: c })}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground"}`}>
              {c || "All"}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
          <label className="flex min-w-0 items-center gap-2 rounded-full border border-border bg-card px-4">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <span className="sr-only">Search products</span>
            <input value={q} onChange={(e) => set({ q: e.target.value })} placeholder="Search products" className="w-full min-w-0 bg-transparent py-2.5 text-sm outline-hidden lg:w-52" />
          </label>
          <label className="sr-only" htmlFor="sort">Sort by</label>
          <select id="sort" value={sort} onChange={(e) => set({ sort: e.target.value as SortKey })}
            className="rounded-full border border-border bg-card px-4 py-2.5 text-sm outline-hidden">
            {SORTS.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
          </select>
        </div>
      </div>

      <p className="mb-6 text-sm text-muted-foreground" aria-live="polite">{results.length} {results.length === 1 ? "product" : "products"}</p>

      {results.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-20 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-secondary"><SearchX className="size-6 text-rose" /></span>
          <h2 className="font-display text-3xl">No products found</h2>
          <p className="max-w-sm text-sm text-muted-foreground">We couldn't find anything matching{q ? ` "${q}"` : ""}. Try a different word or browse all products.</p>
          <Link to="/shop" search={{ q: "", cat: "", sort: "featured" }} className="btn-primary mt-2">Clear filters</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {results.map((p, i) => <Reveal key={p.id} delay={(i % 4) * 70}><ProductCard product={p} /></Reveal>)}
        </div>
      )}
    </div>
  );
}
