import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg";
import atelier from "@/assets/atelier.jpg";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";
import Seo from "@/components/Seo";

export default function Home() {
  const featured = PRODUCTS.filter(p => p.featured);
  const office = PRODUCTS.filter(p => p.category === "office");

  const tiles = [
    { to: "/shop", label: "Streetwear", sub: "Tees · Hoodies · Joggers" },
    { to: "/shop", label: "Office Wear", sub: "Shirts · Blazers · Suits" },
    { to: "/custom-design", label: "Design Your Own", sub: "Build it from zero" },
    { to: "/upload-design", label: "Upload Design", sub: "We stitch your idea" },
  ];

  return (
    <>
      <Seo title="Threads & Trends — Pakistan-made fashion"
        description="Streetwear, office wear, custom design and bespoke stitching, made in Pakistan." />

      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 pt-12 pb-20 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-accent mb-6">Autumn / Winter '25</span>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.05] text-ink">
              Threads woven<br/>
              <em className="text-accent not-italic">around you.</em>
            </h1>
            <p className="mt-6 text-muted-foreground max-w-md">
              Premium streetwear, sharp office tailoring, and one-of-one bespoke pieces — designed, cut and stitched in Pakistan.
            </p>
            <div className="mt-8 flex gap-3">
              <Link to="/shop" className="inline-flex items-center gap-2 bg-ink text-cream px-7 py-3.5 text-sm uppercase tracking-widest rounded-full hover:bg-ink/90">
                Shop Now <ArrowRight className="w-4 h-4"/>
              </Link>
              <Link to="/custom-design" className="inline-flex items-center px-7 py-3.5 text-sm uppercase tracking-widest border border-ink/20 rounded-full hover:bg-ink/5">
                Design Yours
              </Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }}
            className="relative aspect-[4/5] rounded-lg overflow-hidden">
            <img src={hero} alt="Threads & Trends fall collection" className="w-full h-full object-cover" />
            <div className="absolute bottom-4 left-4 bg-cream/90 backdrop-blur px-4 py-2 rounded">
              <p className="text-xs uppercase tracking-widest">Made in Pakistan</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {tiles.map((t, i) => (
            <motion.div key={t.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <Link to={t.to} className="bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors p-8 rounded-md min-h-[180px] flex flex-col justify-between">
                <span className="text-xs uppercase tracking-widest opacity-60">0{i+1}</span>
                <div>
                  <h3 className="font-display text-2xl">{t.label}</h3>
                  <p className="text-xs mt-1 opacity-70">{t.sub}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 flex items-end justify-between mb-8">
          <h2 className="font-display text-4xl">Featured</h2>
          <Link to="/shop" className="text-sm uppercase tracking-widest hover:text-accent">View all →</Link>
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-6 px-6 max-w-7xl mx-auto pb-2">
            {featured.map(p => (
              <div key={p.id} className="w-64 flex-shrink-0"><ProductCard product={p} /></div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6 flex items-end justify-between mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-accent">For the boardroom</span>
            <h2 className="font-display text-4xl mt-1">Office Wear</h2>
          </div>
          <Link to="/shop" className="text-sm uppercase tracking-widest hover:text-accent">View all →</Link>
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-6 px-6 max-w-7xl mx-auto pb-2">
            {office.map(p => (
              <div key={p.id} className="w-64 flex-shrink-0"><ProductCard product={p} /></div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <img src={atelier} alt="Inside the Threads & Trends atelier" loading="lazy" className="rounded-lg aspect-[3/2] object-cover" />
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-accent">The Atelier</span>
          <h2 className="font-display text-4xl mt-2">Cut by hand. Worn with intent.</h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Threads & Trends began in a small Lahore studio with a simple idea — every piece should feel made for you. Whether you're picking a tee from our line, designing your own, or sending us a sketch, the work happens here, by people who care.
          </p>
          <Link to="/upload-design" className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-ink hover:text-accent">
            Send us your design <ArrowRight className="w-4 h-4"/>
          </Link>
        </div>
      </section>
    </>
  );
}
