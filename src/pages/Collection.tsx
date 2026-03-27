import { Link } from "react-router-dom";
import { motion } from "motion/react";

export function Collection() {
  const products = [
    {
      id: 1,
      name: "M2A Elharach",
      price: "12,500 DZD",
      image: "https://images.unsplash.com/photo-1552346154-21d32810baa3?q=80&w=800&auto=format&fit=crop",
      badge: "NEW DROP"
    },
    {
      id: 2,
      name: "M2A Stealth",
      price: "11,000 DZD",
      image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800&auto=format&fit=crop",
      badge: "SOLD OUT"
    },
    {
      id: 3,
      name: "M2A Classic",
      price: "9,500 DZD",
      image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=800&auto=format&fit=crop",
      badge: ""
    },
    {
      id: 4,
      name: "M2A Runner",
      price: "10,500 DZD",
      image: "https://images.unsplash.com/photo-1617331721458-bd3bd3f9c7f8?q=80&w=800&auto=format&fit=crop",
      badge: "LOW STOCK"
    }
  ];

  return (
    <main className="bg-black text-white min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-6xl md:text-8xl uppercase tracking-tighter mb-4"
          >
            THE <span className="text-neon">COLLECTION</span>
          </motion.h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Explore the full range of M2A streetwear. Designed for the bold.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <Link to="/product" className="block relative aspect-square bg-zinc-900 rounded-xl overflow-hidden mb-4">
                {product.badge && (
                  <div className={`absolute top-4 left-4 z-10 px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                    product.badge === 'SOLD OUT' ? 'bg-white text-black' : 'bg-neon text-black'
                  }`}>
                    {product.badge}
                  </div>
                )}
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
              </Link>
              <div>
                <h3 className="font-display text-2xl uppercase tracking-wider mb-1 group-hover:text-neon transition-colors">
                  {product.name}
                </h3>
                <p className="text-white/60 font-bold">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
