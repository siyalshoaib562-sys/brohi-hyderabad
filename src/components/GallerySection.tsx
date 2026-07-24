"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Maximize2 } from "lucide-react";

interface GalleryImage {
  src: string;
  title: string;
}

const galleryImages: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800",
    title: "Balochi Sajji Charcoal Roast",
  },
  {
    src: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800",
    title: "Shinwari Mutton Karahi",
  },
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800",
    title: "Royal Dining Atmosphere",
  },
  {
    src: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800",
    title: "Charcoal Grilled Kebabs",
  },
  {
    src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800",
    title: "Special Dumpukht Rice",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800",
    title: "Luxury Seating Experience",
  },
];

export default function GallerySection() {
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);

  return (
    <section id="gallery" className="py-24 px-4 bg-brand-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
            Visual Journey
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight font-serif">
            THE ROYAL <span className="text-brand-gold">EXPERIENCE</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryImages.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setActiveImage(img)}
              className="group relative h-72 rounded-2xl overflow-hidden border border-brand-gold/20 shadow-xl cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-6">
                <p className="text-white font-bold text-lg">{img.title}</p>
                <span className="bg-black/70 backdrop-blur-md text-brand-gold border border-brand-gold/40 p-2 rounded-full">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* POP-UP SCREEN PREVIEW MODAL */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              className="bg-[#101010] border border-brand-gold/60 rounded-3xl overflow-hidden max-w-lg w-full shadow-[0_20px_50px_rgba(212,175,55,0.25)] relative cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/70 text-brand-gold border border-brand-gold/40 hover:bg-brand-gold hover:text-black transition-all shadow-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Badge */}
              <div className="absolute top-3 left-3 z-20 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-brand-gold/30 text-brand-gold text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                <span>Gallery Preview</span>
              </div>

              {/* Image */}
              <div className="relative h-72 w-full overflow-hidden bg-black">
                <img
                  src={activeImage.src}
                  alt={activeImage.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-transparent" />
              </div>

              {/* Details & Action */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white font-serif mb-4">
                  {activeImage.title}
                </h3>
                <button
                  onClick={() => setActiveImage(null)}
                  className="w-full py-3 rounded-xl bg-brand-gold text-black font-extrabold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:opacity-90 transition-all cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}