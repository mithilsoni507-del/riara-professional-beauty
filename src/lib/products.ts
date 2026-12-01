import serum from "@/assets/p-serum.jpg";
import shampoo from "@/assets/p-shampoo.jpg";
import mask from "@/assets/p-mask.jpg";
import oil from "@/assets/p-oil.jpg";
import cream from "@/assets/p-cream.jpg";
import conditioner from "@/assets/p-conditioner.jpg";
import cleanser from "@/assets/p-cleanser.jpg";
import spray from "@/assets/p-spray.jpg";

export type Category = "Haircare" | "Treatments" | "Skincare" | "Styling";
export const CATEGORIES: Category[] = ["Haircare", "Treatments", "Skincare", "Styling"];

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: Category;
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  image: string;
  size: string;
  badge?: string;
  bestseller?: boolean;
}

export const PRODUCTS: Product[] = [
  { id: "bond-serum", name: "Bond Repair Serum", tagline: "Overnight strength for fragile strands", category: "Treatments", price: 1499, compareAt: 1899, rating: 4.9, reviews: 1284, image: serum, size: "30 ml", badge: "Bestseller", bestseller: true },
  { id: "keratin-shampoo", name: "Keratin Smooth Shampoo", tagline: "Sulphate-free salon cleanse", category: "Haircare", price: 899, rating: 4.8, reviews: 962, image: shampoo, size: "500 ml", bestseller: true },
  { id: "repair-mask", name: "Deep Repair Hair Mask", tagline: "Argan & keratin intensive", category: "Treatments", price: 1199, compareAt: 1499, rating: 4.9, reviews: 1530, image: mask, size: "250 ml", bestseller: true },
  { id: "argan-oil", name: "Pure Argan Hair Oil", tagline: "Weightless shine, zero frizz", category: "Haircare", price: 1099, rating: 4.7, reviews: 811, image: oil, size: "50 ml", badge: "New", bestseller: true },
  { id: "renewal-cream", name: "Radiant Renewal Cream", tagline: "72-hour barrier moisture", category: "Skincare", price: 1699, compareAt: 1999, rating: 4.8, reviews: 644, image: cream, size: "50 ml" },
  { id: "silk-conditioner", name: "Silk Protein Conditioner", tagline: "Detangles, softens, seals", category: "Haircare", price: 849, rating: 4.6, reviews: 503, image: conditioner, size: "200 ml" },
  { id: "rose-cleanser", name: "Rose Gel Cleanser", tagline: "Gentle daily pH-balanced wash", category: "Skincare", price: 749, rating: 4.7, reviews: 389, image: cleanser, size: "200 ml" },
  { id: "hold-spray", name: "Flex Hold Finishing Spray", tagline: "Salon hold, brushable finish", category: "Styling", price: 949, compareAt: 1149, rating: 4.6, reviews: 277, image: spray, size: "300 ml", badge: "Pro pick" },
];

export const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const discountPct = (p: Product) => (p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0);

export type SortKey = "featured" | "price-asc" | "price-desc" | "rating";
export function filterProducts(list: Product[], q: string, cat: string, sort: SortKey): Product[] {
  const term = q.trim().toLowerCase();
  const out = list.filter(
    (p) =>
      (cat === "" || p.category === cat) &&
      (term === "" || `${p.name} ${p.tagline} ${p.category}`.toLowerCase().includes(term)),
  );
  if (sort === "price-asc") out.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") out.sort((a, b) => b.price - a.price);
  else if (sort === "rating") out.sort((a, b) => b.rating - a.rating);
  return out;
}
