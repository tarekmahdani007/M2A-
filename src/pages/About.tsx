import { motion } from "motion/react";

export function About() {
  return (
    <main className="bg-black text-white min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="aspect-[4/5] bg-zinc-900 rounded-2xl overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1523398002811-999aa8d9512e?q=80&w=1000&auto=format&fit=crop" 
              alt="M2A Story" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="font-display text-6xl md:text-8xl uppercase tracking-tighter mb-8">
              BORN IN <br /><span className="text-neon">EL HARRACH</span>
            </h1>
            
            <div className="space-y-6 text-lg text-white/70 leading-relaxed">
              <p>
                M2A isn't just a brand; it's a reflection of the streets that raised us. We started with a simple vision: to create premium streetwear that speaks to the Algerian youth, combining global trends with local authenticity.
              </p>
              <p>
                Every stitch, every silhouette, and every drop is meticulously designed to represent the resilience, energy, and unapologetic style of our culture. We don't follow trends; we set them.
              </p>
              <p>
                Our flagship model, the <strong className="text-white">M2A Elharach</strong>, is a testament to this philosophy. It's built for those who hustle, those who dream big, and those who demand nothing but the best.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
              <div>
                <h3 className="font-display text-4xl text-neon mb-2">2023</h3>
                <p className="text-sm font-bold uppercase tracking-widest text-white/60">Established</p>
              </div>
              <div>
                <h3 className="font-display text-4xl text-neon mb-2">10K+</h3>
                <p className="text-sm font-bold uppercase tracking-widest text-white/60">Community</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
