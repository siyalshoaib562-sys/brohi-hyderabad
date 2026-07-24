'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Star, ShoppingBag, X, Plus, Minus, Send, Sparkles, ChevronRight } from 'lucide-react';

type Category = 'All' | 'Bar B.Q' | 'Sajji' | 'Karahi' | 'Drinks';

interface MenuItem {
  id: string;
  name: string;
  category: Category;
  price: string;
  description: string;
  rating: number;
  badge?: string;
  image: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Balochi Chicken Sajji',
    category: 'Sajji',
    price: 'PKR 1,850',
    description: 'Whole chicken marinated in royal rock salt, slow-roasted over oakwood coals till golden crisp.',
    rating: 4.9,
    badge: 'Chef Special',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: '2',
    name: 'Brohi Prime Charcoal Mix Grill',
    category: 'Bar B.Q',
    price: 'PKR 4,200',
    description: 'An opulent platter featuring tender Lamb Chops, Chicken Tikka, Seekh Kebab, and Malai Boti.',
    rating: 5.0,
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: '3',
    name: 'Beef Charcoal Seekh Kebab',
    category: 'Bar B.Q',
    price: 'PKR 1,200',
    description: 'Prime minced beef blended with fresh herbs and hand-milled Balochi spices.',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: '4',
    name: 'Smoked Chicken Malai Boti',
    category: 'Bar B.Q',
    price: 'PKR 1,650',
    description: 'Boneless chicken marinated in velvet cream, cardamom, and green herbs, smoked over charcoal.',
    rating: 4.9,
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1610057099443-fce8c4d1e16f?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: '5',
    name: 'Special Mutton Shinwari Karahi',
    category: 'Karahi',
    price: 'PKR 3,600',
    description: 'Fresh mutton cooked in animal fat, green chilies, and ripe tomatoes in a cast-iron wok.',
    rating: 4.9,
    badge: 'Authentic',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: '6',
    name: 'Desi Ghee Chicken Karahi',
    category: 'Karahi',
    price: 'PKR 2,100',
    description: 'Free-range chicken simmered in pure organic ghee with ginger juliennes and fresh coriander.',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: '7',
    name: 'Royal Zafrani Lassi',
    category: 'Drinks',
    price: 'PKR 350',
    description: 'Chilled rich yogurt blended with pure saffron threads, crushed almonds, and cardamom.',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1571006682881-8b369c735d50?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: '8',
    name: 'Kashmiri Pink Tea',
    category: 'Drinks',
    price: 'PKR 250',
    description: 'Traditional slow-brewed pink green tea garnished with crushed pistachios.',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop',
  },
];

const CATEGORIES: Category[] = ['All', 'Sajji', 'Bar B.Q', 'Karahi', 'Drinks'];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  
  // Modal & Selection State
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [portion, setPortion] = useState<'Full' | 'Half'>('Full');
  const [customerName, setCustomerName] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [specialNotes, setSpecialNotes] = useState<string>('');

  const whatsappNumber = "923163100039";

  const filteredItems = activeCategory === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const parsePrice = (priceStr: string): number => {
    return parseInt(priceStr.replace(/[^0-9]/g, ''), 10) || 0;
  };

  const handleOpenModal = (item: MenuItem) => {
    setSelectedItem(item);
    setQuantity(1);
    setPortion('Full');
    setSpecialNotes('');
  };

  const handleCloseModal = () => {
    setSelectedItem(null);
  };

  const basePrice = selectedItem ? parsePrice(selectedItem.price) : 0;
  const isPortionApplicable = selectedItem && ['Sajji', 'Karahi', 'Bar B.Q'].includes(selectedItem.category);
  const unitPrice = isPortionApplicable && portion === 'Half' ? Math.round(basePrice * 0.55) : basePrice;
  const totalPrice = unitPrice * quantity;

  const handleSendWhatsApp = () => {
    if (!selectedItem) return;

    const formattedPortion = isPortionApplicable ? ` (${portion})` : '';

    const message =
      `*NEW ORDER - Brohi Balochistan Bar B.Q.*\n` +
      `----------------------------------------\n` +
      `👤 *Customer Name:* ${customerName.trim() || '[Not Provided]'}\n` +
      `📍 *Delivery Address:* ${address.trim() || '[Not Provided]'}\n` +
      `----------------------------------------\n` +
      `🍽️ *ORDER DETAILS*\n` +
      `• *Item:* ${selectedItem.name}${formattedPortion}\n` +
      `• *Quantity:* ${quantity}\n` +
      `• *Total Amount:* PKR ${totalPrice.toLocaleString()}\n` +
      (specialNotes.trim() ? `• *Special Notes:* ${specialNotes.trim()}\n` : '') +
      `----------------------------------------\n` +
      `Please confirm availability and estimated delivery time!`;

    const encodedMsg = encodeURIComponent(message);
    
    window.open(`https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMsg}`, '_blank');
    handleCloseModal();
  };

  return (
    <section id="menu" className="py-20 md:py-28 relative overflow-hidden bg-[#050505]">
      {/* Royal Ambient Glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs uppercase tracking-[0.25em] font-semibold mb-3">
            <Flame className="w-3.5 h-3.5 fill-[#D4AF37]" />
            <span>Royal Culinary Tradition</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight font-serif">
            Our Signature <span className="bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] bg-clip-text text-transparent">Menu</span>
          </h2>
          <p className="text-gray-400 mt-3 text-xs md:text-sm leading-relaxed font-light">
            Crafted over slow oakwood embers and seasoned with inherited Balochi spice recipes.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center justify-start md:justify-center gap-2.5 overflow-x-auto pb-4 md:pb-0 mb-8 md:mb-14 no-scrollbar px-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA771C] text-black shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-105'
                    : 'bg-[#121212]/80 text-gray-400 border border-white/10 hover:border-[#D4AF37]/50 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* MOBILE VIEW */}
        <div className="block md:hidden">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-6 pt-2 no-scrollbar px-2">
            {filteredItems.map((item) => (
              <div
                key={`mobile-${item.id}`}
                className="snap-center shrink-0 w-[82vw] bg-[#0E0E0E] border border-[#D4AF37]/25 rounded-3xl overflow-hidden flex flex-col justify-between shadow-xl relative"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-transparent to-black/30" />
                    
                    {item.badge && (
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[9px] uppercase font-black tracking-widest bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] backdrop-blur-md">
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
                      <h3 className="text-lg font-bold text-white font-serif">{item.name}</h3>
                      {item.price && (
                        <span className="text-sm font-extrabold text-[#D4AF37] whitespace-nowrap">
                          {item.price}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => handleOpenModal(item)}
                    className="w-full py-3 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all duration-300"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Order Now</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center text-gray-500 text-[11px] flex items-center justify-center gap-1 mt-1">
            <span>Swipe left for more items</span>
            <ChevronRight className="w-3 h-3" />
          </div>
        </div>

        {/* DESKTOP VIEW */}
        <motion.div
          layout
          className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={`desktop-${item.id}`}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-[#0C0C0C] border border-white/10 hover:border-[#D4AF37]/60 rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_35px_rgba(212,175,55,0.15)] flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-black/20 to-transparent" />

                    {item.badge && (
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] uppercase font-black tracking-widest bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] backdrop-blur-md">
                        {item.badge}
                      </span>
                    )}

                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold bg-black/60 backdrop-blur-md text-[#D4AF37] border border-[#D4AF37]/30 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                      <span>{item.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors font-serif">
                        {item.name}
                      </h3>
                      {item.price && (
                        <span className="text-sm font-extrabold text-[#D4AF37] whitespace-nowrap pt-1">
                          {item.price}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-400 text-xs leading-relaxed mt-3 font-light">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => handleOpenModal(item)}
                    className="w-full py-3 rounded-2xl bg-white/5 border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300 flex items-center justify-center gap-2 text-xs font-bold tracking-wider uppercase group-hover:shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Order Now</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* ORDER CUSTOMIZATION MODAL */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-[#121212] border border-[#D4AF37]/50 rounded-3xl p-6 md:p-8 w-full max-w-lg text-white shadow-2xl relative overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Customize Order
                  </span>
                  <h3 className="text-xl font-bold font-serif">{selectedItem.name}</h3>
                </div>
                <button
                  onClick={handleCloseModal}
                  className="p-2 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-1">
                {/* Portion Selector */}
                {isPortionApplicable && (
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2 font-medium">
                      Select Portion
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {(['Half', 'Full'] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setPortion(opt)}
                          className={`py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                            portion === opt
                              ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                              : 'bg-white/5 text-gray-300 border-white/10 hover:border-[#D4AF37]/50'
                          }`}
                        >
                          {opt} Portion
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity Controls */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2 font-medium">
                    Quantity
                  </label>
                  <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10 w-fit">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 rounded-xl bg-white/10 hover:bg-[#D4AF37] hover:text-black flex items-center justify-center transition-all"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-extrabold text-lg min-w-[24px] text-center">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-8 h-8 rounded-xl bg-white/10 hover:bg-[#D4AF37] hover:text-black flex items-center justify-center transition-all"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Customer Details Form */}
                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">Your Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Shoaib Siyal"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">Delivery Address</label>
                    <input
                      type="text"
                      placeholder="e.g. Autobahn Road, Hyderabad"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">Special Instructions</label>
                    <textarea
                      placeholder="e.g. Extra spicy, serve with extra lemons"
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      rows={2}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Total Price & Submit */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase text-gray-400 tracking-wider block">Total Amount</span>
                  <span className="text-xl font-extrabold text-[#D4AF37]">
                    PKR {totalPrice.toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={handleSendWhatsApp}
                  className="bg-[#D4AF37] hover:bg-[#b8952e] text-black font-extrabold px-6 py-3 rounded-2xl flex items-center gap-2 text-xs md:text-sm transition-all shadow-lg shadow-[#D4AF37]/20 uppercase tracking-wider"
                >
                  <span>Send on WhatsApp</span>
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