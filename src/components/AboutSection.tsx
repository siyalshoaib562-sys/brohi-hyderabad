"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Flame, ShieldCheck, Award, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const stats = [
  { label: "Years of Culinary Mastery", value: "15+" },
  { label: "Authentic Balochi Recipes", value: "100%" },
  { label: "Satisfied Royal Guests", value: "50k+" },
];

export default function AboutSection() {
  const [aboutImg, setAboutImg] = useState("https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000");
  const supabase = createClient();

  useEffect(() => {
    const fetchAboutImage = async () => {
      const { data } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "about_image")
        .single();
      if (data?.value) setAboutImg(data.value);
    };
    fetchAboutImage();
  }, []);

  return (
    <section id="about" className="py-24 px-4 bg-brand-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Frame */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-[1.8rem] overflow-hidden border border-brand-gold/30 shadow-[0_25px_60px_rgba(0,0,0,0.9)] bg-brand-card">
              <img
                src={aboutImg}
                alt="Balochi Sajji Cooking"
                className="w-full h-[450px] sm:h-[520px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent opacity-90" />
            </div>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -bottom-6 -right-2 sm:right-6 z-20 bg-brand-card/90 backdrop-blur-xl border border-brand-gold/40 p-5 rounded-2xl shadow-2xl flex items-center gap-4 max-w-[280px]"
            >
              <div className="p-3 bg-gradient-to-br from-amber-400/20 to-amber-700/20 rounded-xl border border-brand-gold/30 shrink-0">
                <Award className="w-8 h-8 text-brand-gold" />
              </div>
              <div>
                <h4 className="text-white font-black text-sm uppercase tracking-wider">
                  Authentic Taste
                </h4>
                <p className="text-brand-muted text-xs mt-0.5 leading-snug">
                  Slow-cooked over natural open charcoal fire.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span className="text-brand-gold text-[11px] uppercase tracking-[0.25em] font-bold">
                Our Heritage & Legacy
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight leading-tight mb-6">
              PRESERVING THE ROYAL{" "}
              <span
                className="bg-gold-gradient text-transparent bg-clip-text block sm:inline"
                style={{
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                BALOCHI TRADITION
              </span>
            </h2>

            <p className="text-brand-muted text-sm sm:text-base leading-relaxed mb-8">
              At <strong className="text-white">Brohi Balochistan Bar B.Q</strong>, we bring centuries of nomadic culinary art to your dining experience. Hand-cut organic meats marinated in signature secret spices and slow-roasted over open charcoal pits deliver unmatched tenderness and deep smoky flavor.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <div className="flex items-start gap-3.5 bg-brand-card/60 backdrop-blur-md p-4 rounded-2xl border border-brand-gold/20">
                <div className="p-2 rounded-lg bg-brand-gold/10 border border-brand-gold/30">
                  <Flame className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm uppercase tracking-wide">100% Charcoal Roasted</h4>
                  <p className="text-brand-muted text-xs mt-1 leading-snug">Cooked continuously on traditional wood embers.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 bg-brand-card/60 backdrop-blur-md p-4 rounded-2xl border border-brand-gold/20">
                <div className="p-2 rounded-lg bg-brand-gold/10 border border-brand-gold/30">
                  <ShieldCheck className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm uppercase tracking-wide">Fresh & Pure Halal</h4>
                  <p className="text-brand-muted text-xs mt-1 leading-snug">Sourced daily for maximum tenderness and quality.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-brand-gold/20 pt-8">
              {stats.map((st, idx) => (
                <div key={idx} className="flex flex-col">
                  <div
                    className="text-2xl sm:text-4xl font-black bg-gold-gradient text-transparent bg-clip-text"
                    style={{
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {st.value}
                  </div>
                  <div className="text-[10px] sm:text-xs text-brand-muted font-medium uppercase tracking-wider mt-1">
                    {st.label}
                  </div>
                </div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}