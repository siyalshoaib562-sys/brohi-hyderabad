export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  rating: number;
  badge?: "Popular" | "Best Seller" | "New";
  image: string;
}

export const CATEGORIES = [
  "All",
  "Balochi Sajji",
  "Charcoal Bar B.Q",
  "Karahi Special",
  "Desserts & Drinks",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "1",
    name: "Full Balochi Mutton Sajji",
    category: "Balochi Sajji",
    description: "Traditional tender goat stuffed with fragrant rice, slow-roasted over open hardwood coals with rock salt.",
    price: "PKR 3,400",
    rating: 4.9,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "2",
    name: "Chicken Sajji (Whole)",
    category: "Balochi Sajji",
    description: "Whole skin-on chicken marinated in signature royal spices, fire-roasted on wooden skewers.",
    price: "PKR 1,850",
    rating: 4.8,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "3",
    name: "Smoky Beef Bihari Boti",
    category: "Charcoal Bar B.Q",
    description: "Melt-in-your-mouth beef strips marinated in raw papaya, mustard oil, and ground aromatic spices.",
    price: "PKR 1,200",
    rating: 4.9,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "4",
    name: "Special Malai Tikka Kabab",
    category: "Charcoal Bar B.Q",
    description: "Succulent chicken cubes infused with fresh heavy cream, green chilies, and white pepper.",
    price: "PKR 1,150",
    rating: 4.7,
    badge: "New",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "5",
    name: "Balochi Lamb Karahi (1kg)",
    category: "Karahi Special",
    description: "Fresh lamb cooked in real Desi Ghee with cracked black pepper, ginger juliennes, and green chilies.",
    price: "PKR 3,800",
    rating: 5.0,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "6",
    name: "Zafrani Matka Kheer",
    category: "Desserts & Drinks",
    description: "Slow-cooked saffron rice pudding served chilled in traditional handmade clay pots.",
    price: "PKR 450",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800",
  },
];