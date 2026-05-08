import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { toast } from "sonner";
import { PRODUCTS } from "@/data/products";
import { useCart, formatPKR } from "@/context/CartContext";
import ProductCard from "@/components/products/ProductCard";
import Seo from "@/components/Seo";

export default function Product() {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [err, setErr] = useState("");
  const { add } = useCart();

  if (!product) {
    return (
      <div className="max-w-xl mx-auto px-6 py-32 text-center">
        <Seo title="Product not found — Threads & Trends" />
        <h1 className="font-display text-4xl">Product not found</h1>
        <Link to="/shop" className="mt-6 inline-block bg-ink text-cream px-6 py-3 text-sm uppercase tracking-widest rounded">Back to Shop</Link>
      </div>
    );
  }

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const onAdd = () => {
    if (!size) { setErr("Please select a size."); return; }
    setErr("");
    add({ id: product.id, name: product.name, price: product.price, size, quantity: qty, image: product.image, type: "product" });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Seo title={`${product.name} — Threads & Trends`} description={product.description} image={product.image} />
      <div className="grid md:grid-cols-2 gap-12">
        <div className="aspect-[4/5] bg-secondary rounded-md overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover"/>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-accent">{product.category}</p>
          <h1 className="font-display text-4xl mt-2">{product.name}</h1>
          <p className="text-2xl mt-3">{formatPKR(product.price)}</p>
          <p className="mt-6 text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="mt-8">
            <p className="text-xs uppercase tracking-widest mb-3">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s: string) => (
                <button key={s} onClick={() => { setSize(s); setErr(""); }}
                  className={`w-12 h-12 text-sm border rounded ${size === s ? "bg-ink text-cream border-ink" : "border-border hover:border-ink"}`}>
                  {s}
                </button>
              ))}
            </div>
            {err && <p className="text-destructive text-sm mt-2">{err}</p>}
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center border border-border rounded">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2">−</button>
              <span className="px-4 text-sm">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-3 py-2">+</button>
            </div>
            <button onClick={onAdd} className="flex-1 bg-ink text-cream py-3 text-sm uppercase tracking-widest rounded hover:bg-ink/90">
              Add to Cart
            </button>
          </div>

          <div className="mt-8 text-xs text-muted-foreground space-y-1">
            <p>· Free delivery on orders above Rs 3,000</p>
            <p>· Cash on Delivery available across Pakistan</p>
            <p>· Returns within 7 days, terms apply</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="font-display text-3xl mb-8">You may also like</h2>
          <div className="overflow-x-auto no-scrollbar">
            <div className="flex gap-6 pb-2">
              {related.map(p => <div key={p.id} className="w-64 flex-shrink-0"><ProductCard product={p}/></div>)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
