"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Star,
  Loader2,
  Search,
  X,
  UtensilsCrossed,
  Sparkles,
  ShoppingBag,
  Flame,
  ChevronRight,
  Plus,
  Minus,
  Send,
  Compass,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  rating: number;
  badge?: string;
  image: string;
}

// --- FEATURE 1: NATIVE MOBILE HAPTIC FEEDBACK ---
const triggerHaptic = (pattern: "light" | "medium" | "heavy" = "light") => {
  if (typeof window !== "undefined" && "vibrate" in navigator) {
    if (pattern === "light") navigator.vibrate(10);
    if (pattern === "medium") navigator.vibrate(25);
    if (pattern === "heavy") navigator.vibrate([30, 20, 30]);
  }
};

// --- FEATURE 2: MOBILE GYROSCOPE TILT HOOK ---
function useMobileGyroscope() {
  const [tilt, setTilt] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta === null || e.gamma === null) return;
      const gx = Math.min(Math.max(((e.gamma + 45) / 90) * 100, 0), 100);
      const gy = Math.min(Math.max(((e.beta + 20) / 90) * 100, 0), 100);
      setTilt({ x: gx, y: gy });
    };

    if (typeof window !== "undefined" && window.DeviceOrientationEvent) {
      window.addEventListener("deviceorientation", handleOrientation);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("deviceorientation", handleOrientation);
      }
    };
  }, []);

  return tilt;
}

// Helper to parse price numbers
const parsePrice = (priceStr: string): number => {
  return parseInt(priceStr.replace(/[^0-9]/g, ""), 10) || 0;
};

// --- INTERACTIVE DESKTOP TILT CARD ---
function PremiumGlowCard({
  item,
  index,
  onSelect,
}: {
  item: MenuItem;
  index: number;
  onSelect: (item: MenuItem) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const opacity = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 180, damping: 18 });
  const mouseY = useSpring(y, { stiffness: 180, damping: 18 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseXPos = (e.clientX - rect.left) / width - 0.5;
    const mouseYPos = (e.clientY - rect.top) / height - 0.5;

    x.set(mouseXPos);
    y.set(mouseYPos);

    glowX.set(((e.clientX - rect.left) / width) * 100);
    glowY.set(((e.clientY - rect.top) / height) * 100);
    opacity.set(1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    opacity.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => {
        triggerHaptic("medium");
        onSelect(item);
      }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative bg-[#0A0A0A] border border-[#D4AF37]/20 rounded-3xl p-5 shadow-2xl hover:border-[#D4AF37]/70 transition-colors duration-500 flex flex-col justify-between group cursor-pointer overflow-hidden backdrop-blur-xl"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300 z-10"
        style={{
          opacity,
          background: useTransform(
            [glowX, glowY],
            ([gx, gy]) =>
              `radial-gradient(350px circle at ${gx}% ${gy}%, rgba(212, 175, 55, 0.18), transparent 80%)`
          ),
        }}
      />

      <div style={{ transform: "translateZ(15px)" }} className="z-20">
        <div className="relative h-56 w-full rounded-2xl overflow-hidden mb-5">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-black/20" />

          {item.badge && (
            <span className="absolute top-3 left-3 bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] backdrop-blur-md font-extrabold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              {item.badge}
            </span>
          )}

          <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold">
            <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
            <span>{item.rating.toFixed(1)}</span>
          </div>
        </div>

        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors font-serif">
            {item.name}
          </h3>
          <span className="text-base font-black text-[#D4AF37] whitespace-nowrap ml-3">
            {item.price}
          </span>
        </div>

        <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 font-light mb-4">
          {item.description}
        </p>
      </div>

      <button
        type="button"
        style={{ transform: "translateZ(20px)" }}
        className="z-20 w-full py-3 rounded-xl border border-[#D4AF37]/40 bg-white/5 hover:bg-[#D4AF37] hover:text-black text-[#D4AF37] font-bold text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-md group-hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
      >
        <ShoppingBag className="w-4 h-4" />
        <span>Custom Order</span>
      </button>
    </motion.div>
  );
}

// --- MAIN ROLLING MENU COMPONENT ---
export default function RollingMenuCards() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Feature Hooks & States
  const mobileTilt = useMobileGyroscope();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal Customization State
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [portion, setPortion] = useState<"Full" | "Half">("Full");
  const [customerName, setCustomerName] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const whatsappNumber = "923163100039";

  useEffect(() => {
    async function fetchMenuItems() {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from("menu_items")
          .select("*")
          .eq("is_available", true);

        if (error) {
          console.error("Supabase Query Error:", error.message || error);
        } else if (data) {
          setItems(data);
        }
      } catch (err) {
        console.error("Unexpected Error fetching menu items:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchMenuItems();
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((i) => i.category)));
    return ["All", ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [items, selectedCategory, searchQuery]);

  const triggerDynamicIslandToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleOpenModal = (item: MenuItem) => {
    triggerHaptic("medium");
    setActiveItem(item);
    setQuantity(1);
    setPortion("Full");
    setNotes("");
    triggerDynamicIslandToast(`Customizing ${item.name}`);
  };

  const basePrice = activeItem ? parsePrice(activeItem.price) : 0;
  const isPortionApplicable =
    activeItem && ["Sajji", "Karahi", "Bar B.Q"].includes(activeItem.category);
  const unitPrice =
    isPortionApplicable && portion === "Half"
      ? Math.round(basePrice * 0.55)
      : basePrice;
  const totalPrice = unitPrice * quantity;

  const handleSendWhatsApp = () => {
    triggerHaptic("heavy");
    if (!activeItem) return;

    const formattedPortion = isPortionApplicable ? ` (${portion})` : "";
    const message =
      `*ROYAL ORDER - Brohi Balochistan Bar B.Q.*\n` +
      `----------------------------------------\n` +
      `👤 *Customer Name:* ${customerName.trim() || "Guest"}\n` +
      `----------------------------------------\n` +
      `🍽️ *ORDER DETAILS*\n` +
      `• *Item:* ${activeItem.name}${formattedPortion}\n` +
      `• *Quantity:* ${quantity}\n` +
      `• *Total Price:* PKR ${totalPrice.toLocaleString()}\n` +
      (notes.trim() ? `• *Special Notes:* ${notes.trim()}\n` : "") +
      `----------------------------------------\n` +
      `Please confirm availability and preparation time.`;

    window.open(
      `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
    setActiveItem(null);
  };

  return (
    <section id="menu" className="py-20 md:py-28 px-4 bg-[#050505] relative overflow-hidden">
      {/* FEATURE 5: DYNAMIC ISLAND TOAST (MOBILE & DESKTOP) */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ y: -60, scale: 0.8, opacity: 0 }}
            animate={{ y: 16, scale: 1, opacity: 1 }}
            exit={{ y: -60, scale: 0.8, opacity: 0 }}
            className="fixed top-0 left-1/2 -translate-x-1/2 z-50 bg-black/90 border border-[#D4AF37]/80 px-5 py-2.5 rounded-full shadow-[0_10px_30px_rgba(212,175,55,0.4)] backdrop-blur-2xl flex items-center gap-2.5 text-xs text-[#D4AF37] font-bold"
          >
            <Sparkles className="w-4 h-4 animate-spin text-[#D4AF37]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ambient Lighting Background */}
      <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 -right-40 w-[500px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-[160px] pointer-events-none" />

      {/* FEATURE 4: PULL DOWN FOR CHEF'S SPECIAL (MOBILE ONLY) */}
      <motion.div
        drag="y"
        dragConstraints={{ top: 0, bottom: 60 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 40) {
            triggerHaptic("heavy");
            const topItem = items[0];
            if (topItem) handleOpenModal(topItem);
          }
        }}
        className="md:hidden flex items-center justify-center py-2 mb-2 text-[10px] text-[#D4AF37] font-semibold tracking-widest uppercase opacity-80 cursor-pointer"
      >
        <Compass className="w-3.5 h-3.5 mr-1 animate-pulse text-[#D4AF37]" />
        <span>Pull down to inspect Chef's Selection</span>
      </motion.div>

      {/* Section Header */}
      <div className="max-w-4xl mx-auto text-center mb-6 px-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] uppercase tracking-[0.25em] font-semibold mb-3">
          <Flame className="w-3.5 h-3.5 fill-[#D4AF37]" />
          <span>Authentic Coal Experience</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase leading-tight font-serif">
          Crafted for the{" "}
          <span className="bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] bg-clip-text text-transparent">
            Royal Palate
          </span>
        </h2>
      </div>

      {/* FEATURE 3: INSTAGRAM-STYLE STORY PREVIEW RINGS (MOBILE ONLY) */}
      {items.length > 0 && (
        <div className="flex md:hidden gap-4 overflow-x-auto px-4 py-3 no-scrollbar mb-6">
          {items.slice(0, 5).map((h) => (
            <button
              key={`story-${h.id}`}
              onClick={() => {
                triggerHaptic("light");
                handleOpenModal(h);
              }}
              className="flex flex-col items-center gap-1.5 shrink-0 group"
            >
              <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] animate-pulse">
                <div className="w-full h-full rounded-full border-2 border-black overflow-hidden relative">
                  <img src={h.image} alt={h.name} className="w-full h-full object-cover" />
                </div>
              </div>
              <span className="text-[10px] text-gray-300 font-medium tracking-wider max-w-[64px] truncate">
                {h.name}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Filter Controls */}
      <div className="max-w-4xl mx-auto mb-10 flex flex-col items-center gap-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
          <input
            type="text"
            placeholder="Search Sajji, Karahi, Kebabs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#101010] border border-[#D4AF37]/30 rounded-full py-3.5 pl-11 pr-10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-all duration-300 shadow-xl"
          />
          {searchQuery && (
            <button
              onClick={() => {
                triggerHaptic("light");
                setSearchQuery("");
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Categories Pills */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                triggerHaptic("light");
                setSelectedCategory(cat);
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-[#D4AF37] text-black shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-105"
                  : "bg-[#101010] text-gray-400 hover:text-white border border-white/10 hover:border-[#D4AF37]/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Loading & Empty States */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-[#D4AF37]">
          <Loader2 className="w-8 h-8 animate-spin" />
          <p className="text-xs tracking-widest uppercase text-gray-400 font-semibold">
            Preparing Royal Menu...
          </p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center max-w-md mx-auto">
          <UtensilsCrossed className="w-12 h-12 text-[#D4AF37]/40 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">No Items Found</h3>
          <p className="text-gray-400 text-xs mb-6">
            We couldn't find any dishes matching your query.
          </p>
          <button
            onClick={() => {
              triggerHaptic("medium");
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="px-6 py-2.5 rounded-full border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black text-xs font-bold tracking-wider transition-all duration-300"
          >
            RESET FILTERS
          </button>
        </div>
      ) : (
        <>
          {/* MOBILE VIEW (With Gyroscope Light Sheen) */}
          <div className="block md:hidden">
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-6 pt-2 no-scrollbar px-2">
              {filteredItems.map((item) => (
                <div
                  key={`mobile-${item.id}`}
                  className="snap-center shrink-0 w-[82vw] bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-3xl overflow-hidden flex flex-col justify-between shadow-2xl relative"
                >
                  {/* FEATURE 2: GYROSCOPE GOLD REFLECTION */}
                  <div
                    className="pointer-events-none absolute -inset-px rounded-3xl transition-all duration-100 z-10"
                    style={{
                      background: `radial-gradient(300px circle at ${mobileTilt.x}% ${mobileTilt.y}%, rgba(212, 175, 55, 0.22), transparent 75%)`,
                    }}
                  />

                  <div>
                    <div className="relative h-52 w-full overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-black/30" />

                      {item.badge && (
                        <span className="absolute top-3 left-3 bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] backdrop-blur-md text-[9px] uppercase font-black tracking-widest px-3 py-1 rounded-full">
                          {item.badge}
                        </span>
                      )}

                      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/70 backdrop-blur-md text-[#D4AF37] border border-[#D4AF37]/30 flex items-center gap-1">
                        <Star className="w-3 h-3 fill-[#D4AF37]" />
                        <span>{item.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-lg font-bold text-white font-serif">
                          {item.name}
                        </h3>
                        <span className="text-sm font-black text-[#D4AF37] whitespace-nowrap">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0 z-20">
                    <button
                      onClick={() => handleOpenModal(item)}
                      className="w-full py-3 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/40 text-[#D4AF37] active:bg-[#D4AF37] active:text-black font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all duration-200"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Order Now</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center text-gray-500 text-[10px] flex items-center justify-center gap-1 mt-1 uppercase tracking-wider">
              <span>Swipe for more selections</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* DESKTOP GRID VIEW */}
          <div className="hidden md:grid max-w-6xl mx-auto grid-cols-2 lg:grid-cols-3 gap-8 [perspective:1000px]">
            <AnimatePresence>
              {filteredItems.map((item, index) => (
                <PremiumGlowCard
                  key={item.id}
                  item={item}
                  index={index}
                  onSelect={handleOpenModal}
                />
              ))}
            </AnimatePresence>
          </div>
        </>
      )}

      {/* MOBILE FLOATING ACTION BAR */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-40 bg-black/80 backdrop-blur-xl border border-[#D4AF37]/40 p-3 rounded-2xl flex items-center justify-between shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37]">
            <Flame className="w-5 h-5 fill-[#D4AF37]" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">
              Ready to Order?
            </span>
            <span className="text-xs font-bold text-white">
              {filteredItems.length} Premium Options
            </span>
          </div>
        </div>
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => triggerHaptic("heavy")}
          className="bg-[#D4AF37] text-black font-black text-xs uppercase px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md active:scale-95 transition-transform"
        >
          <span>Chat Live</span>
          <Send className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* CUSTOMIZATION MODAL DRAWER */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-[#101010] border border-[#D4AF37]/60 rounded-3xl p-6 md:p-8 w-full max-w-lg text-white shadow-2xl relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Quick Customize
                  </span>
                  <h3 className="text-xl font-bold font-serif">{activeItem.name}</h3>
                </div>
                <button
                  onClick={() => {
                    triggerHaptic("light");
                    setActiveItem(null);
                  }}
                  className="p-2 rounded-full bg-white/5 text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                {isPortionApplicable && (
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2 font-medium">
                      Select Serving Portion
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {(["Half", "Full"] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            triggerHaptic("light");
                            setPortion(opt);
                          }}
                          className={`py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                            portion === opt
                              ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                              : "bg-white/5 text-gray-300 border-white/10"
                          }`}
                        >
                          {opt} Portion
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2 font-medium">
                    Quantity
                  </label>
                  <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10 w-fit">
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic("light");
                        setQuantity((q) => Math.max(1, q - 1));
                      }}
                      className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-bold text-lg min-w-[20px] text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic("light");
                        setQuantity((q) => q + 1);
                      }}
                      className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Shoaib Siyal"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">
                      Special Requests
                    </label>
                    <textarea
                      placeholder="e.g. Less spicy, extra green salad"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={2}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-[#D4AF37] resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase text-gray-400 tracking-wider block">
                    Estimated Price
                  </span>
                  <span className="text-xl font-extrabold text-[#D4AF37]">
                    PKR {totalPrice.toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={handleSendWhatsApp}
                  className="bg-[#D4AF37] text-black font-black px-5 py-3 rounded-2xl flex items-center gap-2 text-xs uppercase tracking-wider shadow-lg hover:bg-[#b8952e] transition-all"
                >
                  <span>Send Order</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}