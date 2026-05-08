import { useMemo, useState } from "react";
import { PRODUCTS, ALL_SIZES, type Category } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";
import Seo from "@/components/Seo";

const CATS: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "streetwear", label: "Streetwear" },
  { id: "casual", label: "Casual" },
  { id: "office", label: "Office" },
];

export default function Shop() {
  const [cat, setCat] = useState<Category | "all">("all");
  const [size, setSize] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<number>(30000);

  const filtered = useMemo(() => PRODUCTS.filter(p =>
    (cat === "all" || p.category === cat) &&
    (!size || p.sizes.includes(size)) &&
    p.price <= maxPrice
  ), [cat, size, maxPrice]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Seo title="Shop — Threads & Trends" description="Browse our full collection of streetwear, casual and office wear." />
      <div className="mb-10">
        <h1 className="font-display text-5xl">Shop</h1>
        <p className="text-muted-foreground mt-2">{filtered.length} pieces · made in Pakistan</p>
      </div>
      <div className="grid md:grid-cols-[240px_1fr] gap-10">
        <aside className="space-y-8">
          <div>
            <h3 className="text-xs uppercase tracking-widest mb-3">Category</h3>
            <div className="flex flex-col gap-2">
              {CATS.map(c => (
                <button key={c.id} onClick={() => setCat(c.id)}
                  className={`text-left text-sm py-1.5 ${cat === c.id ? "text-accent font-medium" : "text-muted-foreground hover:text-foreground"}`}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-widest mb-3">Size</h3>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setSize("")}
                className={`px-3 py-1.5 text-xs border rounded ${size === "" ? "bg-ink text-cream border-ink" : "border-border"}`}>Any</button>
              {ALL_SIZES.map(s => (
                <button key={s} onClick={() => setSize(s)}
                  className={`px-3 py-1.5 text-xs border rounded ${size === s ? "bg-ink text-cream border-ink" : "border-border"}`}>{s}</button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-widest mb-3">Max Price</h3>
            <input type="range" min={1000} max={30000} step={500} value={maxPrice}
              onChange={e => setMaxPrice(Number(e.target.value))} className="w-full accent-accent"/>
            <p className="text-sm mt-2">Up to <strong>Rs {maxPrice.toLocaleString()}</strong></p>
          </div>
        </aside>
        <div>
          {filtered.length === 0 ? (
            <p className="text-muted-foreground">No products match your filters.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
