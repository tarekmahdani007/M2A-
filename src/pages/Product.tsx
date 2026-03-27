import { useState } from "react";
import { motion } from "motion/react";
import { Check, Truck, ShieldCheck, Banknote, Star } from "lucide-react";

export function Product() {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1552346154-21d32810baa3?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1617331721458-bd3bd3f9c7f8?q=80&w=1000&auto=format&fit=crop"
  ];

  const sizes = ["39", "40", "41", "42", "43", "44", "45"];

  const handleOrder = () => {
    if (!selectedSize) {
      alert("Please select a size first.");
      return;
    }
    const message = `Hello, I want to order the M2A Elharach sneaker in size ${selectedSize}.`;
    window.open(`https://wa.me/213000000000?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <main className="bg-black text-white min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        
        {/* Breadcrumb */}
        <div className="text-sm text-white/40 font-bold tracking-widest uppercase mb-8">
          <span>Home</span> <span className="mx-2">/</span> 
          <span>Shop</span> <span className="mx-2">/</span> 
          <span className="text-neon">M2A Elharach</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Images Gallery */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square bg-zinc-900 rounded-2xl overflow-hidden relative group"
            >
              <img 
                src={images[activeImage]} 
                alt="M2A Elharach" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-neon text-black px-3 py-1 text-xs font-bold uppercase tracking-wider">
                DROP 001
              </div>
            </motion.div>
            
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-neon' : 'border-transparent opacity-50 hover:opacity-100'}`}
                >
                  <img 
                    src={img} 
                    alt={`Thumbnail ${idx}`} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-neon">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm text-white/60 font-bold uppercase tracking-wider">124 Reviews</span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-2">
              M2A <span className="text-neon">ELHARACH</span>
            </h1>
            
            <div className="text-3xl font-bold mb-6">12,500 DZD</div>
            
            <p className="text-xl text-white/80 font-medium mb-8 border-l-4 border-neon pl-4">
              Step into the culture. The sneaker that defines Algerian streetwear.
            </p>

            <ul className="space-y-3 mb-10">
              {[
                "Ultra-lightweight construction",
                "All-day comfort cushioning",
                "Aggressive street-ready design",
                "Premium breathable materials"
              ].map((benefit, idx) => (
                <li key={idx} className="flex items-center gap-3 text-white/70">
                  <Check className="w-5 h-5 text-neon" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Size Selector */}
            <div className="mb-10">
              <div className="flex justify-between items-end mb-4">
                <h3 className="font-bold uppercase tracking-widest text-sm">Select Size (EU)</h3>
                <button className="text-xs text-white/40 hover:text-white underline uppercase tracking-wider">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-center font-bold text-lg rounded-lg border transition-all ${
                      selectedSize === size 
                        ? 'bg-neon text-black border-neon' 
                        : 'bg-zinc-900 border-white/10 text-white hover:border-white/50'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <div className="mt-3 text-sm text-neon font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neon animate-pulse"></span>
                Only 14 pairs left in stock!
              </div>
            </div>

            {/* CTA */}
            <button 
              onClick={handleOrder}
              className="w-full bg-neon text-black py-5 font-display text-2xl uppercase tracking-wider hover:bg-white hover:scale-[1.02] transition-all shadow-[0_0_30px_rgba(204,255,0,0.2)] mb-8 flex items-center justify-center gap-3"
            >
              ORDER NOW VIA WHATSAPP
            </button>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-white/10 py-6 mb-10">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck className="w-6 h-6 text-white/60" />
                <span className="text-xs font-bold uppercase tracking-wider text-white/60">Delivery 58 Wilayas</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Banknote className="w-6 h-6 text-white/60" />
                <span className="text-xs font-bold uppercase tracking-wider text-white/60">Cash on Delivery</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <ShieldCheck className="w-6 h-6 text-white/60" />
                <span className="text-xs font-bold uppercase tracking-wider text-white/60">Premium Quality</span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-bold uppercase tracking-widest text-lg mb-4">The Story</h3>
              <p className="text-white/60 leading-relaxed mb-6">
                Inspired by the raw, unfiltered energy of El Harrach. This isn't just a sneaker; it's a statement of identity. We combined premium materials with an aggressive silhouette to create a shoe that stands out in the urban landscape while providing the comfort needed for the daily hustle.
              </p>
              <p className="text-white/60 leading-relaxed">
                Built for the youth who dictate the culture. Whether you're hitting the streets or making moves, the M2A Elharach ensures you do it with unmatched style and confidence.
              </p>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
