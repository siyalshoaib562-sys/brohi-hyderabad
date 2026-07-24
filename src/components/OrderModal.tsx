"use client";

import React, { useState, useEffect } from "react";

interface MenuItem {
  id: string;
  name: string;
  price: number | string;
  category?: string;
}

interface OrderModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderModal({ item, isOpen, onClose }: OrderModalProps) {
  const [quantity, setQuantity] = useState<number>(1);
  const [portion, setPortion] = useState<"Full" | "Half">("Full");
  const [specialNotes, setSpecialNotes] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [address, setAddress] = useState<string>("");

  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setPortion("Full");
      setSpecialNotes("");
    }
  }, [item, isOpen]);

  if (!isOpen || !item) return null;

  // SAFE PRICE PARSER: Handles string ("PKR 1,850") or number (1850)
  const parsePrice = (rawPrice: number | string): number => {
    if (typeof rawPrice === "number") return rawPrice;
    const cleaned = String(rawPrice).replace(/[^0-9]/g, "");
    return parseInt(cleaned, 10) || 0;
  };

  const basePrice = parsePrice(item.price);

  const categoryLower = (item.category || "").toLowerCase();
  const isPortionApplicable =
    categoryLower.includes("sajji") ||
    categoryLower.includes("karahi") ||
    categoryLower.includes("bar b.q");

  const unitPrice = isPortionApplicable && portion === "Half" 
    ? Math.round(basePrice * 0.55) 
    : basePrice;

  const totalPrice = unitPrice * quantity;

  const handleSendWhatsApp = () => {
    const phoneNumber = "923163100039"; // Clean number with country code, no + or spaces
    const formattedPortion = isPortionApplicable ? ` (${portion})` : "";

    const message =
      `*NEW ORDER - Brohi Balochistan Bar B.Q.*\n` +
      `----------------------------------------\n` +
      `👤 *Customer Name:* ${customerName.trim() || "[Not Specified]"}\n` +
      `📍 *Delivery Address:* ${address.trim() || "[Not Specified]"}\n` +
      `----------------------------------------\n` +
      `🍽️ *ORDER DETAILS*\n` +
      `• *Item:* ${item.name}${formattedPortion}\n` +
      `• *Quantity:* ${quantity}\n` +
      `• *Unit Price:* PKR ${unitPrice.toLocaleString()}\n` +
      `• *Total Price:* PKR ${totalPrice.toLocaleString()}\n` +
      (specialNotes.trim() ? `• *Special Notes:* ${specialNotes.trim()}\n` : "") +
      `----------------------------------------\n` +
      `Please confirm availability and estimated delivery time!`;

    const encodedMsg = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMsg}`;

    // Direct redirection bypasses popup blockers on mobile/desktop browsers
    window.location.href = whatsappUrl;
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-neutral-900 border border-amber-500/30 p-6 text-white shadow-2xl relative">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-neutral-800 pb-3 mb-4">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-amber-500 block">
              Order Customization
            </span>
            <h2 className="text-xl font-bold text-white">{item.name}</h2>
          </div>
          <button 
            onClick={onClose} 
            className="w-8 h-8 rounded-full bg-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* Portion Selector */}
        {isPortionApplicable && (
          <div className="mb-4">
            <label className="block text-xs uppercase font-semibold text-neutral-400 mb-2">
              Select Portion:
            </label>
            <div className="flex gap-3">
              {(["Half", "Full"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setPortion(option)}
                  className={`flex-1 py-2.5 rounded-xl font-bold text-sm border transition-all ${
                    portion === option
                      ? "bg-amber-500 text-black border-amber-500"
                      : "bg-neutral-800 text-neutral-300 border-neutral-700 hover:border-amber-500/50"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quantity Counter */}
        <div className="mb-4">
          <label className="block text-xs uppercase font-semibold text-neutral-400 mb-2">
            Quantity:
          </label>
          <div className="flex items-center gap-4 bg-neutral-800 p-2 rounded-xl w-fit border border-neutral-700">
            <button
              type="button"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              className="w-8 h-8 rounded-lg bg-neutral-700 hover:bg-amber-500 hover:text-black font-bold flex items-center justify-center"
            >
              -
            </button>
            <span className="font-extrabold text-lg min-w-[24px] text-center">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((prev) => prev + 1)}
              className="w-8 h-8 rounded-lg bg-neutral-700 hover:bg-amber-500 hover:text-black font-bold flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>

        {/* Inputs */}
        <div className="space-y-3 mb-5">
          <input
            type="text"
            placeholder="Your Name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full bg-neutral-800 border border-neutral-700 rounded-xl p-3 text-sm focus:outline-none focus:border-amber-500"
          />
          <input
            type="text"
            placeholder="Delivery Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full bg-neutral-800 border border-neutral-700 rounded-xl p-3 text-sm focus:outline-none focus:border-amber-500"
          />
          <textarea
            placeholder="Special Instructions (e.g. extra spicy)"
            value={specialNotes}
            onChange={(e) => setSpecialNotes(e.target.value)}
            rows={2}
            className="w-full bg-neutral-800 border border-neutral-700 rounded-xl p-3 text-sm focus:outline-none focus:border-amber-500 resize-none"
          />
        </div>

        {/* Footer & Submit */}
        <div className="border-t border-neutral-800 pt-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase font-medium text-neutral-400">Total Price</p>
            <p className="text-xl font-extrabold text-amber-500">
              PKR {totalPrice > 0 ? totalPrice.toLocaleString() : "0"}
            </p>
          </div>
          <button
            onClick={handleSendWhatsApp}
            className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-5 py-3 rounded-xl shadow-lg shadow-amber-500/20 text-xs uppercase tracking-wider"
          >
            Send via WhatsApp
          </button>
        </div>

      </div>
    </div>
  );
}