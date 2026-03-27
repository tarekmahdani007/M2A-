import { Link } from "react-router-dom";
import { Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link to="/" className="text-3xl font-display uppercase tracking-wider text-white mb-6 block">
              M2A <span className="text-neon">ELHARACH</span>
            </Link>
            <p className="text-white/60 max-w-sm mb-8">
              Premium Algerian streetwear. Born in the streets of El Harrach, designed for the world.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-neon hover:text-black hover:border-neon transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-neon hover:text-black hover:border-neon transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-neon hover:text-black hover:border-neon transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-widest text-white mb-6">Shop</h4>
            <ul className="space-y-4">
              <li><Link to="/product" className="text-white/60 hover:text-neon transition-colors">M2A Elharach</Link></li>
              <li><Link to="/collection" className="text-white/60 hover:text-neon transition-colors">All Collections</Link></li>
              <li><Link to="/about" className="text-white/60 hover:text-neon transition-colors">Our Story</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-white mb-6">Support</h4>
            <ul className="space-y-4">
              <li><Link to="/contact" className="text-white/60 hover:text-neon transition-colors">Contact Us</Link></li>
              <li><a href="#" className="text-white/60 hover:text-neon transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="text-white/60 hover:text-neon transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} M2A Elharach. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
