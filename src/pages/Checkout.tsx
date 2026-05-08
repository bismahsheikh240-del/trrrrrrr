import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { z } from "zod";
import { useCart, formatPKR } from "@/context/CartContext";
import { CITIES, ADMIN_WHATSAPP } from "@/data/products";
import Seo from "@/components/Seo";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: z.string().trim().regex(/^(\+92|0)?[0-9 \-]{10,15}$/, "Enter a Pakistan phone number"),
  city: z.string().min(1, "Select a city"),
  address: z.string().trim().min(10, "Enter a complete address").max(400),
});

export default function Checkout() {
  const { items, subtotal, delivery, total, clear } = useCart();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "" });
  const [payment, setPayment] = useState("cod");
  const [errors, setErrors] = useState<Record<string,string>>({});

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-6 py-32 text-center">
        <Seo title="Checkout — Threads & Trends" />
        <h1 className="font-display text-3xl">Your cart is empty</h1>
        <Link to="/shop" className="mt-6 inline-block bg-ink text-cream px-6 py-3 text-sm uppercase tracking-widest rounded">Shop Now</Link>
      </div>
    );
  }

  const onChange = (k: keyof typeof form, v: string) => setForm({ ...form, [k]: v });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string,string> = {};
      parsed.error.issues.forEach(i => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});

    const itemLines = items.map(i => `• ${i.name} (Size ${i.size}) x${i.quantity} — ${formatPKR(i.price * i.quantity)}`).join("\n");
    const msg = encodeURIComponent(
      `*New Order — Threads & Trends*\n\n*Customer*\nName: ${form.name}\nPhone: ${form.phone}\nCity: ${form.city}\nAddress: ${form.address}\n\n*Items*\n${itemLines}\n\nSubtotal: ${formatPKR(subtotal)}\nDelivery: ${delivery === 0 ? "Free" : formatPKR(delivery)}\n*Total: ${formatPKR(total)}*\nPayment: Cash on Delivery`
    );
    window.open(`https://wa.me/${ADMIN_WHATSAPP}?text=${msg}`, "_blank");

    const orderSummary = { ...form, items, subtotal, delivery, total, orderId: `TT-${Date.now()}` };
    try { sessionStorage.setItem("tt_last_order", JSON.stringify(orderSummary)); } catch {}
    clear();
    nav("/order-confirmation");
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Seo title="Checkout — Threads & Trends" description="Complete your order with Cash on Delivery." />
      <h1 className="font-display text-5xl mb-10">Checkout</h1>
      <form onSubmit={submit} className="grid lg:grid-cols-[1fr_380px] gap-10">
        <div className="space-y-5">
          <h2 className="font-display text-2xl">Delivery Details</h2>
          <Field label="Full Name *" error={errors.name}>
            <input value={form.name} onChange={e => onChange("name", e.target.value)} className="input" maxLength={80}/>
          </Field>
          <Field label="Phone Number *" error={errors.phone}>
            <input value={form.phone} onChange={e => onChange("phone", e.target.value)} placeholder="+92 300 1234567" className="input"/>
          </Field>
          <Field label="City *" error={errors.city}>
            <select value={form.city} onChange={e => onChange("city", e.target.value)} className="input bg-background">
              <option value="">Select city…</option>
              {CITIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Full Delivery Address *" error={errors.address}>
            <textarea value={form.address} onChange={e => onChange("address", e.target.value)} rows={3} maxLength={400} className="input resize-none"/>
          </Field>

          <h2 className="font-display text-2xl pt-6">Payment</h2>
          <div className="space-y-2">
            <label className="flex items-start gap-3 p-4 border border-ink rounded cursor-pointer">
              <input type="radio" checked={payment === "cod"} onChange={() => setPayment("cod")} className="mt-1 accent-accent"/>
              <div>
                <p className="font-medium">Cash on Delivery</p>
                <p className="text-xs text-muted-foreground">Pay the courier when your order arrives.</p>
              </div>
            </label>
            <label className="flex items-start gap-3 p-4 border border-border rounded opacity-50 cursor-not-allowed">
              <input type="radio" disabled className="mt-1"/>
              <div>
                <p className="font-medium">Card Payment <span className="text-xs uppercase tracking-widest text-accent ml-2">Coming Soon</span></p>
              </div>
            </label>
            <label className="flex items-start gap-3 p-4 border border-border rounded opacity-50 cursor-not-allowed">
              <input type="radio" disabled className="mt-1"/>
              <div>
                <p className="font-medium">JazzCash / EasyPaisa <span className="text-xs uppercase tracking-widest text-accent ml-2">Coming Soon</span></p>
              </div>
            </label>
          </div>
        </div>

        <aside className="bg-secondary/40 rounded p-6 h-fit lg:sticky lg:top-24">
          <h2 className="font-display text-2xl mb-4">Order Summary</h2>
          <div className="space-y-3 text-sm max-h-64 overflow-y-auto pr-2">
            {items.map(i => (
              <div key={i.id + i.size} className="flex justify-between gap-2">
                <span className="text-muted-foreground">{i.name} × {i.quantity}</span>
                <span>{formatPKR(i.price * i.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-border space-y-2 text-sm">
            <Row label="Subtotal" value={formatPKR(subtotal)}/>
            <Row label="Delivery" value={delivery === 0 ? "Free" : formatPKR(delivery)}/>
            <div className="flex justify-between font-medium text-base pt-2 border-t border-border">
              <span>Total</span><span>{formatPKR(total)}</span>
            </div>
          </div>
          <button type="submit" className="mt-6 w-full bg-ink text-cream py-3 text-sm uppercase tracking-widest rounded">Place Order</button>
          <p className="text-xs text-muted-foreground mt-3 text-center">By placing this order you agree to be contacted on WhatsApp.</p>
        </aside>
      </form>
      <style>{`.input { width: 100%; padding: 0.625rem 0.75rem; border: 1px solid var(--color-border); border-radius: 6px; font-size: 14px; }`}</style>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest mb-2">{label}</label>
      {children}
      {error && <p className="text-destructive text-xs mt-1">{error}</p>}
    </div>
  );
}
function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between"><span>{label}</span><span>{value}</span></div>;
}
