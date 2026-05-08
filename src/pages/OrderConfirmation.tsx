import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { formatPKR } from "@/context/CartContext";
import Seo from "@/components/Seo";

interface OrderItem { id: string; size: string; name: string; quantity: number; price: number; }
interface Order { name?: string; orderId: string; total: number; items?: OrderItem[]; }

export default function OrderConfirmation() {
  const [order, setOrder] = useState<Order | null>(null);
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("tt_last_order");
      if (raw) setOrder(JSON.parse(raw));
    } catch {}
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-6 py-20 text-center">
      <Seo title="Order Confirmed — Threads & Trends" />
      <CheckCircle2 className="w-20 h-20 text-accent mx-auto"/>
      <h1 className="font-display text-5xl mt-6">Order placed</h1>
      <p className="text-muted-foreground mt-3">Thank you{order?.name ? `, ${order.name}` : ""}. We've sent your order details to our team on WhatsApp and will confirm shortly.</p>

      {order && (
        <div className="mt-10 text-left bg-secondary/40 rounded p-6">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Order #{order.orderId}</p>
          <p className="mt-1 text-sm">Estimated delivery: <strong>3–5 business days</strong></p>
          <div className="mt-4 space-y-1 text-sm">
            {order.items?.map(i => (
              <div key={i.id + i.size} className="flex justify-between">
                <span>{i.name} × {i.quantity}</span>
                <span>{formatPKR(i.price * i.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-border mt-3 pt-3 flex justify-between font-medium">
            <span>Total</span><span>{formatPKR(order.total)}</span>
          </div>
        </div>
      )}

      <div className="mt-8 flex gap-3 justify-center">
        <Link to="/shop" className="bg-ink text-cream px-6 py-3 text-sm uppercase tracking-widest rounded">Continue Shopping</Link>
        <Link to="/" className="border border-ink px-6 py-3 text-sm uppercase tracking-widest rounded">Home</Link>
      </div>
    </div>
  );
}
