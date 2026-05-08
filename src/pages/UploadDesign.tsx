import { useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";
import { FABRICS, GARMENTS, ALL_SIZES, ADMIN_WHATSAPP } from "@/data/products";
import Seo from "@/components/Seo";

const schema = z.object({
  fabric: z.string().min(1, "Choose a fabric"),
  garmentType: z.string().min(1, "Choose a garment"),
  size: z.string().min(1, "Choose a size"),
  colorNotes: z.string().max(120).optional(),
  notes: z.string().max(600).optional(),
  phone: z.string().trim().min(10, "Enter a valid phone").max(20).regex(/^[+0-9 \-()]+$/, "Invalid phone"),
});

export default function UploadDesign() {
  const [image, setImage] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [fabric, setFabric] = useState("");
  const [garmentType, setGarmentType] = useState("");
  const [size, setSize] = useState("");
  const [colorNotes, setColorNotes] = useState("");
  const [notes, setNotes] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string,string>>({});
  const [done, setDone] = useState(false);

  const onImage = (f: File | null) => {
    if (!f) return;
    if (!["image/jpeg","image/png","image/webp"].includes(f.type)) { toast.error("Use JPG, PNG, or WEBP"); return; }
    if (f.size > 5 * 1024 * 1024) { toast.error("Image must be under 5MB"); return; }
    setImage(f);
    const r = new FileReader();
    r.onload = () => setImageUrl(r.result as string);
    r.readAsDataURL(f);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string,string> = {};
    if (!image) errs.image = "Please upload your design image";
    const parsed = schema.safeParse({ fabric, garmentType, size, colorNotes, notes, phone });
    if (!parsed.success) {
      parsed.error.issues.forEach(i => { errs[i.path[0] as string] = i.message; });
    }
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});

    const msg = encodeURIComponent(
      `*New Upload Design Request*\nFabric: ${fabric}\nGarment: ${garmentType}\nSize: ${size}\nColor notes: ${colorNotes || "—"}\nNotes: ${notes || "—"}\nPhone: ${phone}\n(Image: ${image?.name})`
    );
    window.open(`https://wa.me/${ADMIN_WHATSAPP}?text=${msg}`, "_blank");
    setDone(true);
  };

  if (done) {
    return (
      <div className="max-w-xl mx-auto px-6 py-32 text-center">
        <Seo title="Request Submitted — Threads & Trends" />
        <CheckCircle2 className="w-16 h-16 text-accent mx-auto"/>
        <h1 className="font-display text-4xl mt-6">Request Submitted</h1>
        <p className="text-muted-foreground mt-3">Your design request has been submitted. We will contact you within 24 hours on the phone number you provided.</p>
        <Link to="/" className="mt-8 inline-block bg-ink text-cream px-6 py-3 text-sm uppercase tracking-widest rounded">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Seo title="Upload Your Design — Threads & Trends" description="Send us your design or sketch and we'll stitch it for you." />
      <span className="text-xs uppercase tracking-[0.3em] text-accent">Bespoke service</span>
      <h1 className="font-display text-5xl mt-2">Upload Your Design</h1>
      <p className="text-muted-foreground mt-2">Send us your sketch, photo, or reference. Our atelier will quote you within 24 hours.</p>

      <form onSubmit={submit} className="mt-10 space-y-6">
        <Field label="Design Image *" error={errors.image}>
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={e => onImage(e.target.files?.[0] || null)} className="text-sm w-full"/>
          {imageUrl && <img src={imageUrl} alt="preview" className="mt-3 max-h-48 rounded border border-border"/>}
          <p className="text-xs text-muted-foreground mt-1">JPG, PNG or WEBP. Max 5MB.</p>
        </Field>

        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Fabric Type *" error={errors.fabric}>
            <select value={fabric} onChange={e => setFabric(e.target.value)} className="w-full px-3 py-2.5 border border-border rounded text-sm bg-background">
              <option value="">Select…</option>
              {FABRICS.map(f => <option key={f}>{f}</option>)}
            </select>
          </Field>
          <Field label="Garment Type *" error={errors.garmentType}>
            <select value={garmentType} onChange={e => setGarmentType(e.target.value)} className="w-full px-3 py-2.5 border border-border rounded text-sm bg-background">
              <option value="">Select…</option>
              {GARMENTS.map(g => <option key={g}>{g}</option>)}
            </select>
          </Field>
        </div>

        <Field label="Size *" error={errors.size}>
          <div className="flex flex-wrap gap-2">
            {[...ALL_SIZES, "Custom Measurements"].map(s => (
              <button type="button" key={s} onClick={() => setSize(s)}
                className={`px-3 py-2 text-sm border rounded ${size === s ? "bg-ink text-cream border-ink" : "border-border"}`}>{s}</button>
            ))}
          </div>
        </Field>

        <Field label="Color Notes (optional)">
          <input type="text" value={colorNotes} onChange={e => setColorNotes(e.target.value)} maxLength={120}
            placeholder="e.g. same design but in black"
            className="w-full px-3 py-2.5 border border-border rounded text-sm"/>
        </Field>

        <Field label="Additional Notes (optional)">
          <textarea value={notes} onChange={e => setNotes(e.target.value)} maxLength={600} rows={4}
            placeholder="Anything else our tailor should know"
            className="w-full px-3 py-2.5 border border-border rounded text-sm resize-none"/>
        </Field>

        <Field label="Contact Phone *" error={errors.phone}>
          <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+92 300 1234567"
            className="w-full px-3 py-2.5 border border-border rounded text-sm"/>
        </Field>

        <button type="submit" className="w-full bg-ink text-cream py-3.5 text-sm uppercase tracking-widest rounded">Submit Request</button>
      </form>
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
