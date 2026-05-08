import tee from "@/assets/p-tee.jpg";
import hoodie from "@/assets/p-hoodie.jpg";
import joggers from "@/assets/p-joggers.jpg";
import shirt from "@/assets/p-shirt.jpg";
import blazer from "@/assets/p-blazer.jpg";
import suit from "@/assets/p-suit.jpg";
import chinos from "@/assets/p-chinos.jpg";

export type Category = "streetwear" | "casual" | "office";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  sizes: string[];
  image: string;
  description: string;
  featured?: boolean;
}

export const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "3XL"];

export const PRODUCTS: Product[] = [
  { id: "p1", name: "Origin Graphic Tee", price: 2400, category: "streetwear", sizes: ["S","M","L","XL"], image: tee, featured: true,
    description: "Heavyweight 240gsm cotton with a hand-drawn graphic print. Cut for an oversized everyday silhouette." },
  { id: "p2", name: "Atelier Oversized Hoodie", price: 5800, category: "streetwear", sizes: ["S","M","L","XL","XXL"], image: hoodie, featured: true,
    description: "Brushed fleece interior, dropped shoulders, and tonal drawcords. Built for cold Lahore mornings." },
  { id: "p3", name: "Field Cargo Joggers", price: 4600, category: "streetwear", sizes: ["S","M","L","XL"], image: joggers, featured: true,
    description: "Tapered fit cargo joggers in midweight ripstop. Six-pocket utility, elasticated cuffs." },
  { id: "p4", name: "Linen Summer Chinos", price: 4200, category: "casual", sizes: ["S","M","L","XL","XXL"], image: chinos, featured: true,
    description: "Breathable cotton-linen blend trousers with a relaxed straight leg. Made for Karachi heat." },
  { id: "p5", name: "Standard Office Shirt", price: 3800, category: "office", sizes: ["S","M","L","XL","XXL"], image: shirt, featured: true,
    description: "Crisp two-ply poplin in true white. Tailored fit with a soft semi-spread collar." },
  { id: "p6", name: "Editor Navy Blazer", price: 12800, category: "office", sizes: ["S","M","L","XL"], image: blazer, featured: true,
    description: "Single-breasted navy wool blend blazer with a clean peak lapel. Half-canvas construction." },
  { id: "p7", name: "Three-Piece Charcoal Suit", price: 24500, category: "office", sizes: ["M","L","XL","XXL"], image: suit, featured: true,
    description: "Windowpane charcoal suit with vest, jacket and trousers. Ideal for weddings and boardrooms." },
  { id: "p8", name: "Boardroom Black Shirt", price: 3900, category: "office", sizes: ["S","M","L","XL"], image: shirt,
    description: "Slim cut formal in mercerised cotton with mother-of-pearl buttons." },
];

export const CITIES = ["Karachi","Lahore","Islamabad","Rawalpindi","Faisalabad","Multan","Peshawar","Quetta","Sialkot","Hyderabad"];
export const FABRICS = ["Cotton","Linen","Polyester","Silk Blend","Denim","Wool"];
export const GARMENTS = ["Shirt","Hoodie","Suit","Trousers","Dress","Other"];
export const FONTS = ["Inter","Fraunces","Georgia","Courier New","Impact"];

export const ADMIN_WHATSAPP =
  (import.meta.env.VITE_ADMIN_WHATSAPP as string | undefined) || "923001234567";
