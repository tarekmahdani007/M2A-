import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Star, CheckCircle2, Clock } from "lucide-react";

export function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1552346154-21d32810baa3?q=80&w=2000&auto=format&fit=crop"
            alt="M2A Elharach Sneaker"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>
        
        <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block bg-neon/10 text-neon px-4 py-1 rounded-full text-sm font-bold tracking-widest mb-6 border border-neon/20"
          >
            DROP 001 - LIVE NOW
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-7xl md:text-9xl uppercase tracking-tighter leading-[0.85] mb-6"
          >
            OWN THE <br /> <span className="text-neon">STREETS.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl text-white/80 max-w-2xl mb-10 font-medium"
          >
            Born in El Harrach. Built for the bold. The ultimate statement sneaker for those who dictate the culture.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link
              to="/product"
              className="bg-neon text-black px-12 py-5 font-display text-2xl uppercase tracking-wider hover:bg-white transition-all flex items-center justify-center gap-2 group w-full sm:w-auto"
            >
              SHOP NOW
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. SOCIAL PROOF BAR */}
      <section className="border-y border-white/10 bg-black py-8 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-2 text-white/60 font-bold tracking-widest uppercase text-sm">
              <span className="text-neon">@M2A_ELHARACH</span>
              <span>//</span>
              <span>JOIN THE MOVEMENT</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="Customer"
                    className="w-10 h-10 rounded-full border-2 border-black"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex text-neon">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs text-white/60 font-bold uppercase tracking-wider">Trusted by 5,000+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCT */}
      <section className="py-24 bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-neon/20 blur-[100px] rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
              <img
                src="https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1000&auto=format&fit=crop"
                alt="M2A Elharach Sneaker Detail"
                className="relative z-10 w-full h-auto object-cover rounded-2xl shadow-2xl shadow-black"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-black text-neon px-4 py-2 font-bold uppercase tracking-wider text-sm z-20 border border-neon/30">
                BEST SELLER
              </div>
            </div>
            
            <div>
              <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-4">
                THE <span className="text-neon">M2A</span> ELHARACH
              </h2>
              <p className="text-xl text-white/70 mb-10">
                Engineered for the concrete jungle. Unapologetic design meets uncompromising comfort.
              </p>
              
              <div className="space-y-6 mb-12">
                {[
                  { title: "ALL-DAY COMFORT", desc: "Cloud-like cushioning for the hustle." },
                  { title: "PREMIUM MATERIALS", desc: "Durable suede and breathable mesh." },
                  { title: "STREET-READY STYLE", desc: "Aggressive silhouette that turns heads." }
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="bg-neon/10 p-2 rounded-lg text-neon mt-1">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg uppercase tracking-wider">{feature.title}</h3>
                      <p className="text-white/60">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Link
                to="/product"
                className="inline-block bg-white text-black px-10 py-4 font-display text-xl uppercase tracking-wider hover:bg-neon transition-colors w-full sm:w-auto text-center"
              >
                GET YOURS NOW
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LIFESTYLE SECTION */}
      <section className="py-24 bg-black overflow-hidden relative">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-6">
              MORE THAN A SHOE. <br /> <span className="text-neon">IT'S AN IDENTITY.</span>
            </h2>
            <p className="text-xl text-white/70">
              When you wear M2A, you carry the spirit of the streets. Bold, resilient, and always authentic.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <img
              src="https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=800&auto=format&fit=crop"
              alt="Streetwear Lifestyle 1"
              className="w-full h-[400px] object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
            <img
              src="https://images.unsplash.com/photo-1617331721458-bd3bd3f9c7f8?q=80&w=800&auto=format&fit=crop"
              alt="Streetwear Lifestyle 2"
              className="w-full h-[400px] object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-500 md:-translate-y-8"
              referrerPolicy="no-referrer"
            />
            <img
              src="https://images.unsplash.com/photo-1523398002811-999aa8d9512e?q=80&w=800&auto=format&fit=crop"
              alt="Streetwear Lifestyle 3"
              className="w-full h-[400px] object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* 5. WHY M2A */}
      <section className="py-24 bg-zinc-900 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { num: "01", title: "PREMIUM BUILD", desc: "Crafted with high-grade materials meant to last through the daily grind." },
              { num: "02", title: "UNIQUE DESIGN", desc: "Stand out from the masses. A silhouette you won't find anywhere else." },
              { num: "03", title: "LOCAL PRIDE", desc: "Designed with the raw energy and authenticity of Algerian street culture." },
              { num: "04", title: "LIMITED DROPS", desc: "We don't mass produce. When they're gone, they're gone forever." }
            ].map((item, idx) => (
              <div key={idx} className="border-l border-neon/30 pl-6">
                <span className="font-display text-4xl text-neon/50 block mb-4">{item.num}</span>
                <h3 className="font-bold text-xl uppercase tracking-wider mb-2">{item.title}</h3>
                <p className="text-white/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SCARCITY SECTION */}
      <section className="py-20 bg-neon text-black text-center">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Clock className="w-8 h-8 animate-pulse" />
            <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tighter">
              LIMITED STOCK REMAINING
            </h2>
          </div>
          <p className="text-xl font-bold max-w-2xl mx-auto mb-8">
            Drop 001 is almost sold out. Don't miss your chance to secure your pair before they hit the resale market.
          </p>
          <div className="flex justify-center gap-4 text-center">
            <div className="bg-black text-white p-4 rounded-lg min-w-[80px]">
              <span className="font-display text-3xl block">02</span>
              <span className="text-xs font-bold uppercase tracking-wider text-neon">Days</span>
            </div>
            <div className="bg-black text-white p-4 rounded-lg min-w-[80px]">
              <span className="font-display text-3xl block">14</span>
              <span className="text-xs font-bold uppercase tracking-wider text-neon">Hours</span>
            </div>
            <div className="bg-black text-white p-4 rounded-lg min-w-[80px]">
              <span className="font-display text-3xl block">45</span>
              <span className="text-xs font-bold uppercase tracking-wider text-neon">Mins</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 grayscale" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="font-display text-6xl md:text-8xl uppercase tracking-tighter mb-8">
            READY TO <span className="text-neon">STEP UP?</span>
          </h2>
          <p className="text-2xl text-white/80 mb-12 max-w-2xl mx-auto">
            Join the exclusive club. Secure your M2A Elharach today.
          </p>
          <Link
            to="/product"
            className="inline-block bg-neon text-black px-16 py-6 font-display text-3xl uppercase tracking-wider hover:bg-white hover:scale-105 transition-all shadow-[0_0_40px_rgba(204,255,0,0.3)]"
          >
            ORDER NOW
          </Link>
        </div>
      </section>
    </main>
  );
}
