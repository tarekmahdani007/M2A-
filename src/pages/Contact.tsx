import { motion } from "motion/react";
import { Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <main className="bg-black text-white min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-6xl md:text-8xl uppercase tracking-tighter mb-4"
          >
            GET IN <span className="text-neon">TOUCH</span>
          </motion.h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Have a question about a drop? Need help with an order? We're here.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-10"
          >
            <div className="flex items-start gap-6">
              <div className="bg-neon/10 p-4 rounded-full text-neon">
                <Phone className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-xl uppercase tracking-wider mb-2">WhatsApp Order Line</h3>
                <p className="text-white/60 mb-2">Fastest way to reach us for orders.</p>
                <a href="https://wa.me/213000000000" className="text-neon font-bold hover:underline">+213 00 00 00 00</a>
              </div>
            </div>
            
            <div className="flex items-start gap-6">
              <div className="bg-neon/10 p-4 rounded-full text-neon">
                <Mail className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-xl uppercase tracking-wider mb-2">Email Support</h3>
                <p className="text-white/60 mb-2">For business inquiries and support.</p>
                <a href="mailto:contact@m2aelharach.com" className="text-neon font-bold hover:underline">contact@m2aelharach.com</a>
              </div>
            </div>
            
            <div className="flex items-start gap-6">
              <div className="bg-neon/10 p-4 rounded-full text-neon">
                <MapPin className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-xl uppercase tracking-wider mb-2">Headquarters</h3>
                <p className="text-white/60">El Harrach, Algiers<br />Algeria</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-zinc-900 p-8 rounded-2xl border border-white/10"
          >
            <h3 className="font-display text-3xl uppercase tracking-wider mb-6">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest text-white/60 mb-2">Name</label>
                <input type="text" className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest text-white/60 mb-2">Email</label>
                <input type="email" className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors" placeholder="your@email.com" />
              </div>
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest text-white/60 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full bg-neon text-black py-4 font-bold uppercase tracking-wider hover:bg-white transition-colors">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
