import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, Phone, Youtube } from "lucide-react";
import { CATEGORIES } from "@/lib/products";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4">
        <div className="space-y-4">
          <Logo className="items-start" />
          <p className="max-w-xs text-sm text-primary-foreground/70">Salon-grade hair and skin care, formulated with professionals for results you can see.</p>
          <div className="flex gap-3">
            {[{ I: Instagram, l: "Instagram" }, { I: Facebook, l: "Facebook" }, { I: Youtube, l: "YouTube" }].map(({ I, l }) => (
              <a key={l} href="#" aria-label={l} className="grid size-10 place-items-center rounded-full border border-primary-foreground/20 transition-colors hover:border-gold hover:text-gold"><I className="size-4" /></a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="footer-h">Shop</h3>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            {CATEGORIES.map((c) => <li key={c}><Link to="/shop" search={{ q: "", cat: c, sort: "featured" }} className="hover:text-gold">{c}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="footer-h">Help</h3>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            <li><Link to="/" hash="faq" className="hover:text-gold">FAQ</Link></li>
            <li><a href="#" className="hover:text-gold">Shipping & returns</a></li>
            <li><a href="#" className="hover:text-gold">Salon partners</a></li>
          </ul>
        </div>
        <div>
          <h3 className="footer-h">Contact</h3>
          <ul className="space-y-3 text-sm text-primary-foreground/70">
            <li className="flex items-center gap-2"><Phone className="size-4 text-gold" /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><Mail className="size-4 text-gold" /> care@riaraprofessional.com</li>
            <li>Mon–Sat, 10am–7pm IST</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 px-4 py-6 text-center text-xs text-primary-foreground/50">© 2026 Riara Professional. All rights reserved.</div>
    </footer>
  );
}
