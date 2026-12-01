import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { CATEGORIES } from "@/lib/products";
import { Logo } from "./Logo";

export function Header() {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { document.body.style.overflow = menu ? "hidden" : ""; }, [menu]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false); setMenu(false);
    void navigate({ to: "/shop", search: { q, cat: "", sort: "featured" } });
  };

  const nav = (
    <>
      <Link to="/shop" search={{ q: "", cat: "", sort: "featured" }} className="nav-link">Shop all</Link>
      {CATEGORIES.slice(0, 3).map((c) => (
        <Link key={c} to="/shop" search={{ q: "", cat: c, sort: "featured" }} className="nav-link">{c}</Link>
      ))}
      <Link to="/" hash="about" className="nav-link">Our story</Link>
    </>
  );

  return (
    <>
      <div className="bg-primary px-4 py-2 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-primary-foreground">
        Free shipping over ₹999 · <span className="text-gold">Salon-exclusive formulas</span>
      </div>
      <header className={`sticky top-0 z-40 border-b transition-[background-color,box-shadow] duration-300 ${scrolled ? "border-border bg-background/90 shadow-sm backdrop-blur-md" : "border-transparent bg-background"}`}>
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:h-20 sm:px-6">
          <div className="flex items-center gap-6">
            <button type="button" className="icon-btn lg:hidden" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)}><Menu className="size-5" /></button>
            <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">{nav}</nav>
          </div>
          <Link to="/" aria-label="Riara Professional home"><Logo /></Link>
          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <button type="button" className="icon-btn" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen((v) => !v)}><Search className="size-5" /></button>
            <button type="button" className="icon-btn hidden sm:inline-flex" aria-label="Account"><User className="size-5" /></button>
            <button type="button" className="icon-btn relative" aria-label={`Open bag, ${count} items`} onClick={() => setOpen(true)}>
              <ShoppingBag className="size-5" />
              {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-rose text-[10px] font-bold text-primary-foreground">{count}</span>}
            </button>
          </div>
        </div>
        {searchOpen && (
          <form onSubmit={submit} className="border-t border-border bg-background px-4 py-4 animate-in fade-in slide-in-from-top-2">
            <div className="mx-auto flex max-w-2xl items-center gap-3 border-b border-foreground/30 pb-2">
              <Search className="size-4 text-muted-foreground" />
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search serums, masks, shampoo…" aria-label="Search products"
                className="w-full bg-transparent py-1 text-base outline-hidden placeholder:text-muted-foreground" />
              <button type="submit" className="text-xs font-semibold uppercase tracking-[0.18em]">Search</button>
            </div>
          </form>
        )}
      </header>

      {menu && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-foreground/40 animate-in fade-in" onClick={() => setMenu(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col gap-8 bg-background p-6 animate-in slide-in-from-left">
            <div className="flex items-center justify-between">
              <Logo className="items-start" />
              <button type="button" className="icon-btn" aria-label="Close menu" onClick={() => setMenu(false)}><X className="size-5" /></button>
            </div>
            <nav aria-label="Mobile" className="flex flex-col gap-5 font-display text-2xl" onClick={() => setMenu(false)}>
              {nav}
              <Link to="/shop" search={{ q: "", cat: "Styling", sort: "featured" }} className="nav-link">Styling</Link>
            </nav>
            <form onSubmit={submit} className="mt-auto flex items-center gap-2 border-b border-foreground/30 pb-2">
              <Search className="size-4 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search products" className="w-full bg-transparent outline-hidden" />
            </form>
          </div>
        </div>
      )}
    </>
  );
}
