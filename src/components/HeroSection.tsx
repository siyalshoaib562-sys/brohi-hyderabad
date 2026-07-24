"use client";

import { motion } from "framer-motion";
import { ChevronDown, Flame, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="hero" className="relative w-full min-h-screen flex items-center justify-center pt-24 pb-16 bg-dark-900 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-dark-radial opacity-90 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Luxury Top Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/40 bg-dark-800/90 text-gold-500 text-xs font-semibold tracking-[0.25em] uppercase mb-6 shadow-sm"
        >
          <Flame className="w-4 h-4 text-gold-500" />
          Authentic Charcoal Barbecue
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-tight mb-4"
        >
          BROHI BALOCHISTAN
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-gray-300 text-sm sm:text-base md:text-lg font-normal max-w-2xl mb-8 leading-relaxed"
        >
          Where royal Balochistani spice traditions meet premium modern dining. Savor hand-cut meats roasted to perfection over open charcoal flames.
        </motion.p>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 text-xs font-medium text-gold-400 mb-10"
        >
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-gold-500" /> 100% Fresh Halal Meats</span>
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-gold-500" /> Royal Secret Spices</span>
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-gold-500" /> Express Delivery</span>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#menu"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gold-gradient text-black font-bold text-xs tracking-widest uppercase hover:scale-105 transition-transform duration-300 shadow-gold-glow block"
          >
            Explore Special Menu
          </a>
          <a
            href="https://wa.me/92 316 3100039?text=Hello%2C%20I%20want%20to%20reserve%20a%20table"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-gold-500/50 bg-dark-800/80 text-white font-semibold text-xs tracking-widest uppercase hover:border-gold-500 hover:text-gold-500 transition-all duration-300 block"
          >
            Reserve Table / WhatsApp
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Arrow */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gold-500 opacity-80"
      >
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}