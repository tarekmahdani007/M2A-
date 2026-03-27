import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "SHOP", path: "/product" },
    { name: "COLLECTION", path: "/collection" },
    { name: "ABOUT", path: "/about" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-black/80 backdrop-blur-md py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="text-2xl font-display uppercase tracking-wider text-white z-50">
          M2A <span className="text-neon">ELHARACH</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm font-bold tracking-widest text-white/80 hover:text-neon transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/product"
            className="bg-neon text-black px-6 py-2 font-bold uppercase tracking-wider text-sm hover:bg-white transition-colors"
          >
            Order Now
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden z-50">
          <Link to="/product" className="text-white">
            <ShoppingBag className="w-6 h-6" />
          </Link>
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-black z-40 flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-4xl font-display uppercase tracking-widest text-white hover:text-neon transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/product"
              className="mt-8 bg-neon text-black px-10 py-4 font-display text-xl uppercase tracking-wider hover:bg-white transition-colors"
            >
              Order Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
