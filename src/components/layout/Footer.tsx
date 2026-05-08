import { Link } from "react-router-dom";
import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { ADMIN_WHATSAPP } from "@/data/products";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2">
          <h3 className="font-display text-3xl">Threads &amp; Trends</h3>
          <p className="mt-3 text-cream/70 max-w-sm text-sm leading-relaxed">
            Pakistan-made fashion. Streetwear, office wear, and bespoke stitching — built around you.
          </p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-cream/60 mb-4">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shop">All Products</Link></li>
            <li><Link to="/custom-design">Design Your Own</Link></li>
            <li><Link to="/upload-design">Upload Design</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-cream/60 mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li><a href={`https://wa.me/${ADMIN_WHATSAPP}`} className="inline-flex items-center gap-2"><MessageCircle className="w-4 h-4"/>WhatsApp</a></li>
            <li><a href="#" className="inline-flex items-center gap-2"><Instagram className="w-4 h-4"/>Instagram</a></li>
            <li><a href="#" className="inline-flex items-center gap-2"><Facebook className="w-4 h-4"/>Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/50">© 2025 Threads &amp; Trends. Stitched in Pakistan.</div>
    </footer>
  );
}
