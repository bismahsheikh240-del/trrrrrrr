import { Link } from "react-router-dom";
import type { Product } from "@/data/products";
import { formatPKR } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="aspect-[4/5] overflow-hidden bg-secondary rounded-md">
        <img src={product.image} alt={product.name} loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      </div>
      <div className="mt-3 flex items-baseline justify-between">
        <h3 className="text-sm font-medium">{product.name}</h3>
        <span className="text-sm text-muted-foreground">{formatPKR(product.price)}</span>
      </div>
      <p className="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">{product.category}</p>
    </Link>
  );
}
