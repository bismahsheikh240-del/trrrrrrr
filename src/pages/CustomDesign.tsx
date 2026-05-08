import { useState } from "react";
import { toast } from "sonner";
import { ALL_SIZES, FONTS, ADMIN_WHATSAPP } from "@/data/products";
import { useCart } from "@/context/CartContext";
import Seo from "@/components/Seo";

const GARMENT_TYPES = [
  { id: "shirt", label: "Shirt", price: 4500 },
  { id: "hoodie", label: "Hoodie", price: 6500 },
  { id: "suit", label: "Suit", price: 18000 },
];

export default function CustomDesign() {
  const [garmentType, setGarmentType] = useState("shirt");
  const [color, setColor] = useState("#1a1a1a");
  const [text, setText] = useState("");
  const [font, setFont] = useState(FONTS[0]);
  const [logo, setLogo] = useState<File | null>(null);
  const [logoUrl, setLogoUrl] = useState<string>("");
  const [size, setSize] = useState("M");
  const { add } = useCart();

  const garment = GARMENT_TYPES.find(g => g.id === garmentType)!;

  const handleLogo = (f: File | null) => {
    if (!f) { setLogo(null); setLogoUrl(""); return; }
    if (f.size > 2 * 1024 * 1024) { toast.error("Logo must be under 2MB"); return; }
    setLogo(f);
    const r = new FileReader();
    r.onload = () => setLogoUrl(r.result as string);
    r.readAsDataURL(f);
  };

  const addToCart = () => {
    add({
      id: `custom-${Date.now()}`,
      name: `Custom ${garment.label} (${color})`,
      price: garment.price,
      size, quantity: 1, image: "", type: "custom",
    });
    toast.success("Custom design added to cart");
  };

  const submitRequest = () => {
    const msg = encodeURIComponent(
      `*New Custom Design Request*\nGarment: ${garment.label}\nColor: ${color}\nText: ${text || "—"}\nFont: ${font}\nSize: ${size}\nLogo: ${logo ? logo.name : "none"}`
    );
    window.open(`https://wa.me/${ADMIN_WHATSAPP}?text=${msg}`, "_blank");
    toast.success("Opening WhatsApp to submit your request");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Seo title="Design Your Own — Threads & Trends" description="Build a one-of-one garment. Choose type, color, text, logo and size." />
      <div className="mb-10">
        <span className="text-xs uppercase tracking-[0.3em] text-accent">Step into the studio</span>
        <h1 className="font-display text-5xl mt-2">Design Your Own</h1>
        <p className="text-muted-foreground mt-2 max-w-xl">Build something that's only yours — pick the silhouette, color and detail. Add to cart for stock pricing or submit for a custom quote.</p>
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-10">
        <div className="bg-secondary rounded-md p-12 flex items-center justify-center min-h-[500px]">
          <div className="relative" style={{ width: 280, height: 360 }}>
            <svg viewBox="0 0 280 360" className="w-full h-full drop-shadow-xl">
              {garmentType === "shirt" && (
                <path d="M40 60 L100 30 L140 50 L180 30 L240 60 L220 110 L200 90 L200 340 L80 340 L80 90 L60 110 Z"
                  fill={color} stroke="#000" strokeWidth="1"/>
              )}
              {garmentType === "hoodie" && (
                <>
                  <path d="M40 80 L90 40 L100 70 Q140 50 180 70 L190 40 L240 80 L220 130 L200 110 L200 340 L80 340 L80 110 L60 130 Z"
                    fill={color} stroke="#000" strokeWidth="1"/>
                  <ellipse cx="140" cy="70" rx="50" ry="30" fill={color} stroke="#000" strokeWidth="1"/>
                </>
              )}
              {garmentType === "suit" && (
                <>
                  <path d="M50 70 L100 40 L140 70 L180 40 L230 70 L220 340 L60 340 Z" fill={color} stroke="#000" strokeWidth="1"/>
                  <path d="M140 70 L100 130 L140 200 L180 130 Z" fill="#fff" stroke="#000" strokeWidth="1"/>
                </>
              )}
            </svg>
            {logoUrl && (
              <img src={logoUrl} alt="logo" className="absolute" style={{ top: "45%", left: "50%", transform: "translate(-50%,-50%)", width: 80, height: 80, objectFit: "contain" }}/>
            )}
            {text && (
              <div className="absolute" style={{ top: "62%", left: "50%", transform: "translateX(-50%)", fontFamily: font, fontSize: 18, color: "#fff", textShadow: "0 1px 2px rgba(0,0,0,0.5)", maxWidth: 200, textAlign: "center" }}>
                {text}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <Section title="01 · Garment Type">
            <div className="grid grid-cols-3 gap-2">
              {GARMENT_TYPES.map(g => (
                <button key={g.id} onClick={() => setGarmentType(g.id)}
                  className={`p-3 border rounded text-sm ${garmentType === g.id ? "border-ink bg-ink text-cream" : "border-border"}`}>
                  {g.label}
                </button>
              ))}
            </div>
          </Section>

          <Section title="02 · Base Color">
            <div className="flex items-center gap-3">
              <input type="color" value={color} onChange={e => setColor(e.target.value)} className="w-16 h-12 rounded cursor-pointer"/>
              <input type="text" value={color} onChange={e => setColor(e.target.value)}
                className="flex-1 px-3 py-2 border border-border rounded text-sm" maxLength={7}/>
            </div>
          </Section>

          <Section title="03 · Text & Font">
            <input type="text" value={text} onChange={e => setText(e.target.value.slice(0, 40))} placeholder="Optional text"
              className="w-full px-3 py-2 border border-border rounded text-sm mb-2"/>
            <select value={font} onChange={e => setFont(e.target.value)} className="w-full px-3 py-2 border border-border rounded text-sm bg-background">
              {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </Section>

          <Section title="04 · Logo (optional, max 2MB)">
            <input type="file" accept="image/png,image/jpeg" onChange={e => handleLogo(e.target.files?.[0] || null)}
              className="text-sm w-full"/>
          </Section>

          <Section title="05 · Size">
            <div className="flex flex-wrap gap-2">
              {ALL_SIZES.map(s => (
                <button key={s} onClick={() => setSize(s)}
                  className={`w-11 h-11 text-sm border rounded ${size === s ? "bg-ink text-cream border-ink" : "border-border"}`}>{s}</button>
              ))}
            </div>
          </Section>

          <div className="bg-cream border border-border rounded p-4">
            <p className="text-sm text-muted-foreground">Estimated price</p>
            <p className="font-display text-3xl">Rs {garment.price.toLocaleString()}</p>
          </div>

          <div className="space-y-2">
            <button onClick={addToCart} className="w-full bg-ink text-cream py-3 text-sm uppercase tracking-widest rounded">Add to Cart</button>
            <button onClick={submitRequest} className="w-full border border-ink py-3 text-sm uppercase tracking-widest rounded hover:bg-ink/5">Submit Custom Request</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs uppercase tracking-widest mb-3 text-muted-foreground">{title}</h3>
      {children}
    </div>
  );
}
