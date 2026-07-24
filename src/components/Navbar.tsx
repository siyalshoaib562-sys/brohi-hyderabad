"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, Utensils, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Menu", href: "#menu" },
    { name: "About", href: "#about" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  // Clean WhatsApp phone URL without spaces
  const whatsappUrl = "https://wa.me/923163100039?text=Hello%2C%20I%20want%20to%20order";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "py-3 bg-[#080808]/85 backdrop-blur-xl border-b border-[#D4AF37]/20 shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(212,175,55,0.05)]"
          : "py-6 bg-gradient-to-b from-black/90 via-black/40 to-transparent backdrop-blur-[2px]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3.5 group relative">
          <div className="relative">
            {/* Ambient Gold Glow around logo */}
            <div className="absolute -inset-1 rounded-full bg-[#D4AF37]/20 blur-sm group-hover:bg-[#D4AF37]/40 transition-all duration-500" />
            <div className="relative w-11 h-11 rounded-full border border-[#D4AF37]/50 flex items-center justify-center bg-[#121212] group-hover:border-[#D4AF37] transition-all duration-300 shadow-inner">
              <Utensils className="w-5 h-5 text-[#D4AF37] group-hover:scale-110 transition-transform duration-300" />
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-xl font-black tracking-widest text-white group-hover:text-[#D4AF37] transition-colors duration-300 font-serif">
              BROHI
            </span>
            <span className="text-[9px] tracking-[0.25em] text-[#D4AF37] uppercase font-bold flex items-center gap-1">
              BALOCHISTAN BAR B.Q
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8 bg-white/[0.02] border border-white/5 px-8 py-2.5 rounded-full backdrop-blur-md shadow-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-xs font-semibold tracking-widest text-gray-300 hover:text-[#D4AF37] transition-colors duration-300 uppercase py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#D4AF37] transition-all duration-300 group-hover:w-full rounded-full" />
            </Link>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full text-xs font-extrabold tracking-wider uppercase text-[#D4AF37] border border-[#D4AF37]/40 bg-[#D4AF37]/5 hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] transition-all duration-500 shadow-[0_0_15px_rgba(212,175,55,0.15)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] group overflow-hidden"
          >
            <Phone className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-12" />
            <span>Order on WhatsApp</span>
            <Sparkles className="w-3 h-3 text-[#D4AF37] opacity-0 group-hover:opacity-100 group-hover:text-black transition-opacity duration-300" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2.5 rounded-xl bg-[#121212] border border-[#D4AF37]/30 hover:border-[#D4AF37] focus:outline-none transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6 text-[#D4AF37]" />
          ) : (
            <Menu className="w-6 h-6 text-[#D4AF37]" />
          )}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-[#0A0A0A]/95 backdrop-blur-2xl border-b border-[#D4AF37]/30 shadow-2xl"
          >
            <div className="px-6 py-8 flex flex-col gap-4 border-t border-white/5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold text-gray-200 hover:text-[#D4AF37] tracking-wider uppercase py-2 border-b border-white/5 flex items-center justify-between transition-colors"
                >
                  <span>{link.name}</span>
                  <span className="text-xs text-[#D4AF37]/40">›</span>
                </Link>
              ))}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 w-full text-center py-3.5 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] text-black font-extrabold text-xs tracking-widest uppercase flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.3)]"
              >
                <Phone className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}