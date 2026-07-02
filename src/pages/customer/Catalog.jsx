import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import { getProducts } from "../../api/products.js";

export default function Catalog() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <div className="min-h-screen bg-cream">
      <header className="bg-ink text-cream px-8 py-10 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles size={18} className="text-gold" />
          <p className="text-xs uppercase tracking-widest text-cream/60">FashionHub</p>
        </div>
        <h1 className="font-display text-3xl font-semibold">This week's picks</h1>
        <p className="text-cream/60 text-sm mt-2">
          What our AI assistant recommends most on Instagram &amp; WhatsApp
        </p>
        <Link
          to="/chat"
          className="inline-block mt-5 text-xs font-medium text-ink bg-gold rounded-full px-4 py-2"
        >
          Chat with our AI assistant
        </Link>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {products.map((p) => (
          <Card key={p.id} className="overflow-hidden group">
            <div className="aspect-[3/4] overflow-hidden bg-blush relative">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {p.discount > 0 && (
                <span className="absolute top-2 left-2">
                  <Badge tone="warning">-{p.discount}%</Badge>
                </span>
              )}
            </div>
            <div className="p-3.5">
              <p className="font-medium text-sm text-ink leading-tight">{p.name}</p>
              <p className="text-xs text-ink-soft mt-0.5">{p.category}</p>
              <p className="font-mono text-sm text-berry font-medium mt-2">
                Rs {p.price.toLocaleString()}
              </p>
            </div>
          </Card>
        ))}
      </main>
    </div>
  );
}
