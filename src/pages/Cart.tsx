import { Link } from "react-router-dom";
import { Trash2, ShoppingBag } from "lucide-react";
import { useCart, formatPKR } from "@/context/CartContext";
import Seo from "@/components/Seo";

export default function Cart() {
  const { items, setQty, remove, subtotal, delivery, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-6 py-32 text-center">
        <Seo title="Cart — Threads & Trends" />
        <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground"/>
        <h1 className="font-display text-4xl mt-6">Your cart is empty</h1>
        <p className="text-muted-foreground mt-2">Looks like nothing's been picked yet.</p>
        <Link to="/shop" className="mt-8 inline-block bg-ink text-cream px-6 py-3 text-sm uppercase tracking-widest rounded">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Seo title="Cart — Threads & Trends" description="Review your selected pieces and proceed to checkout." />
      <h1 className="font-display text-5xl mb-10">Cart</h1>
      <div className="grid lg:grid-cols-[1fr_360px] gap-10">
        <div className="space-y-4">
          {items.map(i => (
            <div key={i.id + i.size} className="flex gap-4 p-4 bg-card rounded border border-border">
              <div className="w-24 h-28 bg-secondary rounded overflow-hidden flex-shrink-0">
                {i.image ? <img src={i.image} alt={i.name} className="w-full h-full object-cover"/> :
                  <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">Custom</div>}
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">{i.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">Size {i.size} · {i.type}</p>
                  </div>
                  <button onClick={() => remove(i.id, i.size)} className="text-muted-foreground hover:text-destructive" aria-label="Remove">
                    <Trash2 className="w-4 h-4"/>
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center border border-border rounded">
                    <button onClick={() => setQty(i.id, i.size, i.quantity - 1)} className="px-3 py-1">−</button>
                    <span className="px-3 text-sm">{i.quantity}</span>
                    <button onClick={() => setQty(i.id, i.size, i.quantity + 1)} className="px-3 py-1">+</button>
                  </div>
                  <p className="font-medium">{formatPKR(i.price * i.quantity)}</p>
                </div>
              </div>
            </div>
          ))}
          <Link to="/shop" className="inline-block text-sm text-muted-foreground hover:text-foreground mt-4">← Continue Shopping</Link>
        </div>

        <aside className="bg-secondary/40 rounded p-6 h-fit sticky top-24">
          <h2 className="font-display text-2xl mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <Row label="Subtotal" value={formatPKR(subtotal)}/>
            <Row label="Delivery" value={delivery === 0 ? "Free" : formatPKR(delivery)}/>
            <p className="text-xs text-muted-foreground pt-1">COD: no extra charge. Free above Rs 3,000.</p>
            <div className="border-t border-border pt-3 mt-3 flex justify-between font-medium text-base">
              <span>Total</span><span>{formatPKR(total)}</span>
            </div>
          </div>
          <Link to="/checkout" className="mt-6 block text-center bg-ink text-cream py-3 text-sm uppercase tracking-widest rounded">Proceed to Checkout</Link>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between"><span>{label}</span><span>{value}</span></div>;
}
