import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, FlaskConical, Leaf, Plus, Quote, Truck } from "lucide-react";
import { useState } from "react";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import { PRODUCTS, CATEGORIES, type Category } from "@/lib/products";
import { ProductCard } from "@/components/store/ProductCard";
import { Reveal } from "@/components/store/Reveal";
import { Stars } from "@/components/store/Stars";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Riara Professional — Salon-Grade Hair & Skin Care" },
      { name: "description", content: "Shop professional serums, masks, shampoos and skincare trusted by salon experts. Free shipping over ₹999." },
      { property: "og:title", content: "Riara Professional — Salon-Grade Hair & Skin Care" },
      { property: "og:description", content: "Professional formulas trusted by salon experts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const catImage: Record<Category, string> = {
  Haircare: PRODUCTS[1]?.image ?? "",
  Treatments: PRODUCTS[2]?.image ?? "",
  Skincare: PRODUCTS[4]?.image ?? "",
  Styling: PRODUCTS[7]?.image ?? "",
};

const TESTIMONIALS = [
  { name: "Ananya K.", role: "Salon owner, Mumbai", text: "The Bond Repair Serum has become our backbar hero. Clients notice the difference after one visit." },
  { name: "Priya S.", role: "Verified buyer", text: "My colour-treated hair finally feels soft again. The mask smells incredible and a little goes a long way." },
  { name: "Rahul M.", role: "Senior stylist, Bengaluru", text: "Professional results without the heaviness. The finishing spray is genuinely brushable — rare." },
];

const FAQS = [
  { q: "Are Riara products suitable for colour-treated hair?", a: "Yes. Every haircare formula is sulphate-free and pH-balanced to protect colour and keratin treatments." },
  { q: "How long does delivery take?", a: "Orders ship within 24 hours. Metro cities receive them in 2–3 days, other locations in 4–6 days." },
  { q: "Can I return a product?", a: "Unopened products can be returned within 15 days. If something isn't right, our care team will make it right." },
  { q: "Do you offer salon or bulk pricing?", a: "We do. Salon partners get professional sizes and tiered pricing — reach out to care@riaraprofessional.com." },
];

function Index() {
  const best = PRODUCTS.filter((p) => p.bestseller);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-8 sm:px-6 md:grid-cols-2 md:py-20">
          <div className="order-2 space-y-6 md:order-1 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <p className="eyebrow">The professional edit</p>
            <h1 className="font-display text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">Salon results,<br /><em className="text-rose">every single day.</em></h1>
            <p className="max-w-md text-base text-muted-foreground sm:text-lg">High-performance hair and skin care, developed with stylists and trusted in over 2,000 salons.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/shop" search={{ q: "", cat: "", sort: "featured" }} className="btn-primary">Shop now <ArrowRight className="size-4" /></Link>
              <Link to="/shop" search={{ q: "", cat: "Treatments", sort: "featured" }} className="btn-outline">Treatments</Link>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <Stars rating={4.9} />
              <span className="text-xs text-muted-foreground">from 12,000+ reviews</span>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative overflow-hidden rounded-t-[200px] rounded-b-sm">
              <img src={hero} alt="Model with glossy hair holding a hair serum" width={1280} height={1536} fetchPriority="high" className="hero-img aspect-[4/5] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits strip */}
      <section aria-label="Why Riara" className="overflow-hidden border-y border-border bg-background py-4">
        <div className="marquee flex w-max gap-12 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-12" aria-hidden={k === 1}>
              {["Sulphate & paraben free", "Salon tested", "Cruelty free", "Free shipping over ₹999", "Dermatologist approved", "Made in India"].map((t) => (
                <span key={t} className="flex items-center gap-12">{t}<span className="text-gold">✦</span></span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <Reveal className="mb-10 text-center"><p className="eyebrow">Shop by ritual</p><h2 className="mt-3 font-display text-4xl sm:text-5xl">Featured categories</h2></Reveal>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c} delay={i * 90}>
              <Link to="/shop" search={{ q: "", cat: c, sort: "featured" }} className="group relative block overflow-hidden rounded-sm">
                <img src={catImage[c]} alt="" width={1024} height={1024} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-foreground/60 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-primary-foreground">
                  <span className="font-display text-2xl sm:text-3xl">{c}</span>
                  <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mb-10 flex items-end justify-between gap-4">
            <div><p className="eyebrow">Most loved</p><h2 className="mt-3 font-display text-4xl sm:text-5xl">Bestsellers</h2></div>
            <Link to="/shop" search={{ q: "", cat: "", sort: "featured" }} className="nav-link shrink-0 text-xs font-semibold uppercase tracking-[0.18em]">View all</Link>
          </Reveal>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {best.map((p, i) => <Reveal key={p.id} delay={i * 90}><ProductCard product={p} /></Reveal>)}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto grid max-w-7xl scroll-mt-24 items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2 md:gap-20">
        <Reveal><img src={about} alt="Stylist applying treatment in a salon" width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full rounded-sm object-cover" /></Reveal>
        <Reveal delay={120} className="space-y-6">
          <p className="eyebrow">Our story</p>
          <h2 className="font-display text-4xl leading-tight sm:text-5xl">Born behind the chair, made for your mirror.</h2>
          <p className="text-muted-foreground">Riara Professional began in a small Mumbai salon, where our founders mixed treatments for clients who wanted more than a quick fix. Today, every formula is still co-created and tested with working stylists before it reaches you.</p>
          <dl className="grid grid-cols-3 gap-4 border-t border-border pt-6">
            {[["2,000+", "Partner salons"], ["98%", "See results in 2 weeks"], ["0", "Sulphates or parabens"]].map(([n, l]) => (
              <div key={l}><dt className="sr-only">{l}</dt><dd className="font-display text-3xl text-rose sm:text-4xl">{n}</dd><dd className="mt-1 text-xs text-muted-foreground">{l}</dd></div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Benefits */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 md:grid-cols-4">
          {[
            { I: FlaskConical, t: "Pro formulas", d: "Salon-strength actives" },
            { I: Leaf, t: "Clean & kind", d: "Vegan, cruelty free" },
            { I: Award, t: "Stylist approved", d: "Tested in real salons" },
            { I: Truck, t: "Fast delivery", d: "Ships in 24 hours" },
          ].map(({ I, t, d }, i) => (
            <Reveal key={t} delay={i * 80} className="flex flex-col items-center gap-3 text-center">
              <I className="size-7 text-gold" strokeWidth={1.25} />
              <p className="font-display text-xl">{t}</p>
              <p className="text-xs text-primary-foreground/60">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <Reveal className="mb-12 text-center"><p className="eyebrow">Kind words</p><h2 className="mt-3 font-display text-4xl sm:text-5xl">Loved by pros & clients</h2></Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <figure className="flex h-full flex-col gap-5 rounded-sm border border-border bg-card p-8 transition-shadow duration-300 hover:shadow-lg">
                <Quote className="size-6 text-rose" />
                <blockquote className="font-display text-xl leading-snug">"{t.text}"</blockquote>
                <figcaption className="mt-auto"><Stars rating={5} /><p className="mt-2 text-sm font-semibold">{t.name}</p><p className="text-xs text-muted-foreground">{t.role}</p></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <Newsletter />
      <Faq />
    </>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  return (
    <section className="bg-accent py-20">
      <Reveal className="mx-auto max-w-2xl px-4 text-center">
        <p className="eyebrow">The Riara circle</p>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">Get 10% off your first order</h2>
        <p className="mt-4 text-muted-foreground">Expert hair rituals, early access to launches and members-only offers.</p>
        {done ? (
          <p className="mt-8 font-display text-2xl text-rose" role="status">Welcome! Check your inbox for your code.</p>
        ) : (
          <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row" noValidate onSubmit={(e) => {
            e.preventDefault();
            if (!/^\S+@\S+\.\S+$/.test(email)) { setErr("Please enter a valid email address."); return; }
            setErr(""); setDone(true);
          }}>
            <label htmlFor="nl-email" className="sr-only">Email address</label>
            <input id="nl-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" aria-invalid={!!err} aria-describedby={err ? "nl-err" : undefined}
              className="flex-1 rounded-full border border-border bg-background px-6 py-3.5 text-sm outline-hidden focus:border-rose" />
            <button type="submit" className="btn-primary">Subscribe</button>
          </form>
        )}
        {err && <p id="nl-err" className="mt-3 text-sm text-destructive">{err}</p>}
      </Reveal>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-20 sm:px-6">
      <Reveal className="mb-10 text-center"><p className="eyebrow">Questions</p><h2 className="mt-3 font-display text-4xl sm:text-5xl">Frequently asked</h2></Reveal>
      <div className="divide-y divide-border border-y border-border">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <h3>
                <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left font-medium">
                  {f.q}
                  <Plus className={`size-5 shrink-0 text-rose transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                </button>
              </h3>
              <div id={`faq-${i}`} className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden text-sm text-muted-foreground"><span className="block pb-5">{f.a}</span></p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
