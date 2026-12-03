import serum from "@/assets/Hairserum.jpg";
import serumGraphic from "@/assets/hairserum-graphic.jpg";
import shampoo from "@/assets/Shampoo.jpg";
import shampooGraphic from "@/assets/Shampoo-graphic.jpg";
import mask from "@/assets/Hairmask.jpg";
import maskGraphic from "@/assets/hairmask-graphic.jpg";

export type Category = "Haircare" | "Treatments";
export const CATEGORIES: Category[] = ["Haircare", "Treatments"];

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: Category;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  infoGraphic: string;
  size: string;
  badge?: string;
  bestseller?: boolean;
  description: string;
  ingredients: { name: string; benefit: string }[];
  targets: string;
  hairType: string;
  howToUse: string;
  whenToUse: string;
  featureBenefits: { title: string; description: string }[];
}

export const PRODUCTS: Product[] = [
  {
    id: "after-care-shampoo",
    name: "Riara Professional After Care Shampoo",
    tagline: "A gentle, nourishing, and cleansing formula specially designed to restore, protect, and strengthen hair while reviving natural shine.",
    category: "Haircare",
    price: 1800,
    rating: 0,
    reviews: 0,
    image: shampoo,
    infoGraphic: shampooGraphic,
    size: "250 ml",
    bestseller: true,
    description: "A gentle, nourishing, and cleansing formula specially designed to restore, protect, and strengthen hair while reviving natural shine.",
    ingredients: [
      { name: "Moroccan Argan Oil", benefit: "Deeply conditions and moisturizes to fight frizz, leaving hair soft, smooth, and more manageable." },
      { name: "Avocado Oil", benefit: "Deeply moisturizes and conditions the scalp and hair, reinforcing hair follicles." },
      { name: "Rosemary Oil", benefit: "Restores the scalp's moisture, promotes healthy growth, and prevents hair fall." },
    ],
    targets: "Damaged, Frizzy & Treated Hair (Keratin, Botox & Nano Plastia)",
    hairType: "Suitable for all hair types",
    howToUse: "Wash your hair with mild shampoo, rinse with water fully clean. Apply the shampoo on wet hair, rub together into a light lather, and massage. Rinse thoroughly.",
    whenToUse: "Suitable for regular hair care.",
    featureBenefits: [
      { title: "Gently cleanses", description: "Gently cleanses the scalp and hair, helping to remove excess oil and impurities." },
      { title: "Strengthens hair", description: "Nourishes, cleanses, and strengthens hair, leaving it soft, smooth, and manageable." },
    ],
  },
  {
    id: "riara-hair-serum",
    name: "Riara Hair Serum",
    tagline: "A lightweight leave-in hair serum specially formulated to help smooth, nourish, and protect the hair while enhancing its natural-looking shine.",
    category: "Treatments",
    price: 400,
    rating: 0,
    reviews: 0,
    image: serum,
    infoGraphic: serumGraphic,
    size: "50 ml",
    bestseller: true,
    description: "A lightweight leave-in hair serum specially formulated to help smooth, nourish, and protect the hair while enhancing its natural-looking shine.",
    ingredients: [
      { name: "Argania Spinosa Extract", benefit: "Deeply nourishes and protects, enhancing natural-looking shine without weighing hair down." },
      { name: "Retinol Acetate", benefit: "Helps revitalize hair, improving overall smoothness, texture, and manageability." },
      { name: "Sodium Hyaluronate", benefit: "Draws in rich hydration to fight dryness, lock in moisture, and tame frizz and flyaways." },
    ],
    targets: "Frizz, Flyaways, Dryness, and Dull or Unmanageable Hair",
    hairType: "Suitable for all hair types",
    howToUse: "Take a small amount of serum onto your palm. Apply evenly through damp or dry hair, focusing on the mid-lengths and ends. Do not rinse. Style as desired.",
    whenToUse: "Use daily or as required.",
    featureBenefits: [
      { title: "Controls frizz", description: "Helps control frizz and flyaways, making hair easier to comb and style." },
      { title: "Adds smoothness", description: "Provides smoothness and softness, enhancing the natural-looking shine of the hair." },
    ],
  },
  {
    id: "after-care-mask",
    name: "Riara After Care Mask",
    tagline: "A deeply nourishing & restorative mask with Keratin & Shea Butter that prevents damage and locks in natural shine.",
    category: "Treatments",
    price: 1800,
    rating: 0,
    reviews: 0,
    image: mask,
    infoGraphic: maskGraphic,
    size: "250 ml",
    bestseller: true,
    description: "A deeply nourishing & restorative mask with Keratin & Shea Butter that prevents damage and locks in natural shine.",
    ingredients: [
      { name: "Shea Butter", benefit: "Provides intense moisture, tames frizz, and leaves hair soft and manageable." },
      { name: "Aloe Vera Extract", benefit: "Nourishes the scalp, promotes healthy hair growth, and adds natural shine." },
      { name: "Hydrolyzed Keratin", benefit: "Strengthens, repairs, and protects chemically or heat-treated hair." },
    ],
    targets: "Frizzy, Damaged & Chemically Treated Hair (Keratin, Botox & Nano Plastia)",
    hairType: "All hair types, especially dry & damaged hair",
    howToUse: "After shampooing, apply evenly from root to tip. Use a wide-toothed comb. Cover with a hot towel for 10–15 minutes, then rinse.",
    whenToUse: "Twice a week after washing hair.",
    featureBenefits: [
      { title: "Prevents damage", description: "Provides deep repair, hydrating and restoring chemically or heat-treated hair." },
      { title: "Keeps hair smooth", description: "Combats frizz, improves manageability, and seals in brilliant natural shine." },
    ],
  },
];

export const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const discountPct = (_p: Product) => 0;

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
  return out;
}
