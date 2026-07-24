"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Lock, Upload, Trash2, Plus, Image as ImageIcon, Utensils, Edit, X, Layout, FileText, Save } from "lucide-react";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<"menu" | "gallery" | "about" | "footer">("menu");

  // Form states for New Dish
  const [menuName, setMenuName] = useState("");
  const [menuCategory, setMenuCategory] = useState("Sajji");
  const [menuPrice, setMenuPrice] = useState("");
  const [menuDesc, setMenuDesc] = useState("");
  const [menuFile, setMenuFile] = useState<File | null>(null);

  // Editing State for Dish
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [editFile, setEditFile] = useState<File | null>(null);

  // Gallery Form States
  const [galleryTitle, setGalleryTitle] = useState("");
  const [galleryFile, setGalleryFile] = useState<File | null>(null);

  // About Photo States
  const [currentAboutImg, setCurrentAboutImg] = useState("");
  const [aboutFile, setAboutFile] = useState<File | null>(null);

  // Footer Settings States
  const [footerData, setFooterData] = useState({
    phone: "",
    email: "",
    timing: "",
    facebook: "",
    instagram: "",
    whatsapp: "",
    copyright: "",
  });

  // Multiple Addresses State
  const [addresses, setAddresses] = useState<Array<{ id: string; title: string; address: string }>>([
    { id: "1", title: "Main Branch", address: "Main Highway, Karachi, Pakistan" },
  ]);

  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<any[]>([]);
  const [galleryImages, setGalleryImages] = useState<any[]>([]);

  const supabase = createClient();
  const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "brohi123";

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      fetchData();
    } else {
      alert("Invalid Admin Password!");
    }
  };

  const fetchData = async () => {
    const { data: menuData } = await supabase.from("menu_items").select("*").order("created_at", { ascending: false });
    const { data: galleryData } = await supabase.from("gallery").select("*").order("created_at", { ascending: false });
    const { data: aboutData } = await supabase.from("site_settings").select("value").eq("key", "about_image").single();
    
    const { data: footerSettings } = await supabase.from("site_settings").select("*").in("key", [
      "footer_phone",
      "footer_email",
      "footer_timing",
      "footer_facebook",
      "footer_instagram",
      "footer_whatsapp",
      "footer_copyright",
      "footer_addresses",
    ]);

    if (menuData) setItems(menuData);
    if (galleryData) setGalleryImages(galleryData);
    if (aboutData?.value) setCurrentAboutImg(aboutData.value);

    if (footerSettings) {
      const footerObj: any = {};
      footerSettings.forEach((setting) => {
        if (setting.key === "footer_addresses") {
          try {
            setAddresses(JSON.parse(setting.value));
          } catch (e) {
            console.error("Error parsing addresses:", e);
          }
        } else {
          const keyMap: Record<string, string> = {
            footer_phone: "phone",
            footer_email: "email",
            footer_timing: "timing",
            footer_facebook: "facebook",
            footer_instagram: "instagram",
            footer_whatsapp: "whatsapp",
            footer_copyright: "copyright",
          };
          if (keyMap[setting.key]) {
            footerObj[keyMap[setting.key]] = setting.value;
          }
        }
      });
      setFooterData((prev) => ({ ...prev, ...footerObj }));
    }
  };

  // Upload image helper
  const uploadImage = async (file: File) => {
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `uploads/${fileName}`;

    const { error: uploadError } = await supabase.storage.from("restaurant-assets").upload(filePath, file);
    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from("restaurant-assets").getPublicUrl(filePath);
    return data.publicUrl;
  };

  // Address Handlers
  const handleAddAddressField = () => {
    setAddresses([...addresses, { id: Date.now().toString(), title: "", address: "" }]);
  };

  const handleRemoveAddressField = (id: string) => {
    if (addresses.length === 1) return alert("You must keep at least one address!");
    setAddresses(addresses.filter((addr) => addr.id !== id));
  };

  const handleAddressChange = (id: string, field: "title" | "address", value: string) => {
    setAddresses(
      addresses.map((addr) => (addr.id === id ? { ...addr, [field]: value } : addr))
    );
  };

  // Update Footer Handler
  const handleUpdateFooter = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updates = [
        { key: "footer_phone", value: footerData.phone, updated_at: new Date().toISOString() },
        { key: "footer_email", value: footerData.email, updated_at: new Date().toISOString() },
        { key: "footer_timing", value: footerData.timing, updated_at: new Date().toISOString() },
        { key: "footer_facebook", value: footerData.facebook, updated_at: new Date().toISOString() },
        { key: "footer_instagram", value: footerData.instagram, updated_at: new Date().toISOString() },
        { key: "footer_whatsapp", value: footerData.whatsapp, updated_at: new Date().toISOString() },
        { key: "footer_copyright", value: footerData.copyright, updated_at: new Date().toISOString() },
        { key: "footer_addresses", value: JSON.stringify(addresses), updated_at: new Date().toISOString() },
      ];

      const { error } = await supabase.from("site_settings").upsert(updates, { onConflict: "key" });

      if (error) throw error;
      alert("Footer details & addresses updated successfully!");
    } catch (err: any) {
      alert("Error updating footer: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Update About Image
  const handleUpdateAboutImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aboutFile) return alert("Please select a new image!");

    setLoading(true);
    try {
      const imageUrl = await uploadImage(aboutFile);
      const { error } = await supabase.from("site_settings").upsert(
        { key: "about_image", value: imageUrl, updated_at: new Date().toISOString() },
        { onConflict: "key" }
      );

      if (error) throw error;

      alert("About Section Photo updated successfully!");
      setCurrentAboutImg(imageUrl);
      setAboutFile(null);
    } catch (err: any) {
      alert("Error updating About Photo: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Add Dish
  const handleAddDish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!menuFile) return alert("Please select an image!");

    setLoading(true);
    try {
      const imageUrl = await uploadImage(menuFile);
      const { error } = await supabase.from("menu_items").insert([
        {
          name: menuName,
          category: menuCategory,
          price: menuPrice,
          description: menuDesc,
          image: imageUrl,
          is_available: true,
        },
      ]);

      if (error) throw error;
      alert("Dish added successfully!");
      setMenuName("");
      setMenuPrice("");
      setMenuDesc("");
      setMenuFile(null);
      fetchData();
    } catch (err: any) {
      alert("Error adding dish: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Update Dish
  const handleUpdateDish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    setLoading(true);
    try {
      let imageUrl = editingItem.image;

      if (editFile) {
        imageUrl = await uploadImage(editFile);
      }

      const { error } = await supabase
        .from("menu_items")
        .update({
          name: editingItem.name,
          category: editingItem.category,
          price: editingItem.price,
          description: editingItem.description,
          image: imageUrl,
        })
        .eq("id", editingItem.id);

      if (error) throw error;

      alert("Dish updated successfully!");
      setEditingItem(null);
      setEditFile(null);
      fetchData();
    } catch (err: any) {
      alert("Error updating dish: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete Dish
  const handleDeleteDish = async (id: string) => {
    if (confirm("Are you sure you want to delete this dish?")) {
      await supabase.from("menu_items").delete().eq("id", id);
      fetchData();
    }
  };

  // Add Gallery Image
  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryFile) return alert("Please select an image!");

    setLoading(true);
    try {
      const imageUrl = await uploadImage(galleryFile);
      const { error } = await supabase.from("gallery").insert([{ title: galleryTitle, image: imageUrl }]);

      if (error) throw error;
      alert("Gallery image added!");
      setGalleryTitle("");
      setGalleryFile(null);
      fetchData();
    } catch (err: any) {
      alert("Error uploading gallery image: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteGallery = async (id: string) => {
    if (confirm("Are you sure you want to delete this photo?")) {
      await supabase.from("gallery").delete().eq("id", id);
      fetchData();
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center p-4">
        <form onSubmit={handleLogin} className="bg-brand-card p-8 rounded-3xl border border-brand-gold/20 w-full max-w-md">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-brand-gold/10 rounded-full border border-brand-gold/30">
              <Lock className="w-8 h-8 text-brand-gold" />
            </div>
          </div>
          <h2 className="text-2xl font-black text-white text-center mb-6 uppercase tracking-wider">
            Admin Portal Access
          </h2>
          <input
            type="password"
            placeholder="Enter Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-brand-black border border-brand-gold/30 text-white rounded-xl px-4 py-3 mb-4 focus:outline-none focus:border-brand-gold"
          />
          <button
            type="submit"
            className="w-full bg-gold-gradient text-brand-black font-bold py-3 rounded-xl uppercase tracking-wider hover:opacity-90 transition"
          >
            Unlock Dashboard
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-black text-white p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8 border-b border-brand-gold/20 pb-4">
        <h1 className="text-3xl font-black text-brand-gold uppercase">Brohi Admin Dashboard</h1>
        <button
          onClick={() => setIsAuthenticated(false)}
          className="text-xs border border-red-500/50 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500/10"
        >
          Logout
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-4 mb-8">
        <button
          onClick={() => setActiveTab("menu")}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition ${
            activeTab === "menu" ? "bg-gold-gradient text-brand-black" : "bg-brand-card border border-brand-gold/20 text-white"
          }`}
        >
          <Utensils className="w-5 h-5" /> Menu Items
        </button>
        <button
          onClick={() => setActiveTab("gallery")}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition ${
            activeTab === "gallery" ? "bg-gold-gradient text-brand-black" : "bg-brand-card border border-brand-gold/20 text-white"
          }`}
        >
          <ImageIcon className="w-5 h-5" /> Gallery
        </button>
        <button
          onClick={() => setActiveTab("about")}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition ${
            activeTab === "about" ? "bg-gold-gradient text-brand-black" : "bg-brand-card border border-brand-gold/20 text-white"
          }`}
        >
          <Layout className="w-5 h-5" /> About Section Photo
        </button>
        <button
          onClick={() => setActiveTab("footer")}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition ${
            activeTab === "footer" ? "bg-gold-gradient text-brand-black" : "bg-brand-card border border-brand-gold/20 text-white"
          }`}
        >
          <FileText className="w-5 h-5" /> Footer & Branches
        </button>
      </div>

      {/* Footer Settings Tab */}
      {activeTab === "footer" && (
        <div className="max-w-3xl bg-brand-card p-6 rounded-2xl border border-brand-gold/20">
          <h3 className="text-xl font-bold mb-6 text-brand-gold flex items-center gap-2">
            <FileText className="w-6 h-6" /> Edit Footer & Branches
          </h3>

          <form onSubmit={handleUpdateFooter} className="space-y-5">
            {/* Branches/Addresses */}
            <div className="space-y-3 border-b border-brand-gold/20 pb-5">
              <div className="flex justify-between items-center">
                <label className="text-xs text-brand-gold font-bold uppercase tracking-wider block">
                  Restaurant Branches / Locations
                </label>
                <button
                  type="button"
                  onClick={handleAddAddressField}
                  className="text-xs bg-brand-gold/10 text-brand-gold border border-brand-gold/30 px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-brand-gold/20 transition"
                >
                  <Plus className="w-3.5 h-3.5" /> Add New Branch
                </button>
              </div>

              {addresses.map((item) => (
                <div key={item.id} className="flex gap-2 items-center bg-brand-black/50 p-3 rounded-xl border border-brand-gold/10">
                  <input
                    type="text"
                    placeholder="Branch Title (e.g. DHA Branch)"
                    value={item.title}
                    onChange={(e) => handleAddressChange(item.id, "title", e.target.value)}
                    className="w-1/3 bg-brand-black border border-brand-gold/20 p-2.5 rounded-lg text-sm text-white focus:outline-none focus:border-brand-gold"
                  />
                  <input
                    type="text"
                    placeholder="Full Address"
                    value={item.address}
                    onChange={(e) => handleAddressChange(item.id, "address", e.target.value)}
                    className="w-2/3 bg-brand-black border border-brand-gold/20 p-2.5 rounded-lg text-sm text-white focus:outline-none focus:border-brand-gold"
                  />
                  {addresses.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveAddressField(item.id)}
                      className="text-red-400 hover:text-red-500 p-2"
                      title="Remove Branch"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Phone & Email */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-brand-muted block mb-1">Phone Number</label>
                <input
                  type="text"
                  placeholder="+92 316 3100039"
                  value={footerData.phone}
                  onChange={(e) => setFooterData({ ...footerData, phone: e.target.value })}
                  className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="text-xs text-brand-muted block mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="info@brohisajji.com"
                  value={footerData.email}
                  onChange={(e) => setFooterData({ ...footerData, email: e.target.value })}
                  className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg text-white"
                />
              </div>
            </div>

            {/* Timing */}
            <div>
              <label className="text-xs text-brand-muted block mb-1">Opening Hours / Timing</label>
              <input
                type="text"
                placeholder="Mon - Sun: 12:00 PM - 01:00 AM"
                value={footerData.timing}
                onChange={(e) => setFooterData({ ...footerData, timing: e.target.value })}
                className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg text-white"
              />
            </div>

            {/* Social Links */}
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs text-brand-muted block mb-1">Facebook URL</label>
                <input
                  type="text"
                  placeholder="https://facebook.com/..."
                  value={footerData.facebook}
                  onChange={(e) => setFooterData({ ...footerData, facebook: e.target.value })}
                  className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="text-xs text-brand-muted block mb-1">Instagram URL</label>
                <input
                  type="text"
                  placeholder="https://instagram.com/..."
                  value={footerData.instagram}
                  onChange={(e) => setFooterData({ ...footerData, instagram: e.target.value })}
                  className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="text-xs text-brand-muted block mb-1">WhatsApp Link / Number</label>
                <input
                  type="text"
                  placeholder="+92 316 3100039"
                  value={footerData.whatsapp}
                  onChange={(e) => setFooterData({ ...footerData, whatsapp: e.target.value })}
                  className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg text-white"
                />
              </div>
            </div>

            {/* Copyright */}
            <div>
              <label className="text-xs text-brand-muted block mb-1">Copyright Text</label>
              <input
                type="text"
                placeholder="© 2026 Brohi Sajji. All Rights Reserved."
                value={footerData.copyright}
                onChange={(e) => setFooterData({ ...footerData, copyright: e.target.value })}
                className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg text-white"
              />
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full bg-gold-gradient text-brand-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition mt-6"
            >
              <Save className="w-5 h-5" /> {loading ? "Saving Changes..." : "Save All Settings"}
            </button>
          </form>
        </div>
      )}

      {/* About Section Tab */}
      {activeTab === "about" && (
        <div className="max-w-2xl bg-brand-card p-6 rounded-2xl border border-brand-gold/20">
          <h3 className="text-xl font-bold mb-4 text-brand-gold">Change About Section Image</h3>

          {currentAboutImg && (
            <div className="mb-6">
              <span className="text-xs text-brand-muted block mb-2">Current Active Image:</span>
              <img src={currentAboutImg} alt="Current About" className="w-full h-64 object-cover rounded-xl border border-brand-gold/20 shadow-md" />
            </div>
          )}

          <form onSubmit={handleUpdateAboutImage}>
            <div className="border-2 border-dashed border-brand-gold/40 rounded-xl p-6 text-center cursor-pointer hover:border-brand-gold transition mb-4">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setAboutFile(e.target.files?.[0] || null)}
                className="hidden"
                id="about-file"
              />
              <label htmlFor="about-file" className="cursor-pointer flex flex-col items-center">
                <Upload className="w-8 h-8 text-brand-gold mb-2" />
                <span className="text-xs text-brand-muted">
                  {aboutFile ? aboutFile.name : "Drag & Drop or Browse New Image"}
                </span>
              </label>
            </div>

            <button
              disabled={loading}
              className="w-full bg-gold-gradient text-brand-black font-bold py-3 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition"
            >
              <Plus className="w-5 h-5" /> {loading ? "Updating Image..." : "Save New About Image"}
            </button>
          </form>
        </div>
      )}

      {/* Menu Tab */}
      {activeTab === "menu" && (
        <div className="grid md:grid-cols-3 gap-8">
          <form onSubmit={handleAddDish} className="bg-brand-card p-6 rounded-2xl border border-brand-gold/20 h-fit">
            <h3 className="text-xl font-bold mb-4 text-brand-gold">Add New Dish</h3>
            <input
              type="text"
              placeholder="Dish Name"
              value={menuName}
              onChange={(e) => setMenuName(e.target.value)}
              required
              className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg mb-3 text-white"
            />
            <select
              value={menuCategory}
              onChange={(e) => setMenuCategory(e.target.value)}
              className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg mb-3 text-white"
            >
              <option value="Sajji">Sajji</option>
              <option value="Karahi">Karahi</option>
              <option value="Bar B.Q">Bar B.Q</option>
              <option value="Rice">Rice</option>
            </select>
            <input
              type="text"
              placeholder="Price (e.g. PKR 2,500)"
              value={menuPrice}
              onChange={(e) => setMenuPrice(e.target.value)}
              required
              className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg mb-3 text-white"
            />
            <textarea
              placeholder="Description"
              value={menuDesc}
              onChange={(e) => setMenuDesc(e.target.value)}
              className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg mb-3 text-white"
            />

            <div className="border-2 border-dashed border-brand-gold/40 rounded-xl p-4 text-center cursor-pointer hover:border-brand-gold transition mb-4">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setMenuFile(e.target.files?.[0] || null)}
                className="hidden"
                id="menu-file"
              />
              <label htmlFor="menu-file" className="cursor-pointer flex flex-col items-center">
                <Upload className="w-8 h-8 text-brand-gold mb-2" />
                <span className="text-xs text-brand-muted">
                  {menuFile ? menuFile.name : "Drag & Drop or Browse Image"}
                </span>
              </label>
            </div>

            <button
              disabled={loading}
              className="w-full bg-gold-gradient text-brand-black font-bold py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" /> {loading ? "Uploading..." : "Save Dish"}
            </button>
          </form>

          {/* Display Items List */}
          <div className="md:col-span-2 grid sm:grid-cols-2 gap-4">
            {items.map((item) => (
              <div key={item.id} className="bg-brand-card p-4 rounded-xl border border-brand-gold/20 relative flex gap-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                <div className="flex-1">
                  <h4 className="font-bold text-white">{item.name}</h4>
                  <p className="text-xs text-brand-gold">{item.price}</p>
                  <p className="text-xs text-brand-muted">{item.category}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => setEditingItem(item)}
                    className="text-brand-gold hover:text-yellow-400 p-2"
                    title="Edit Item"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDeleteDish(item.id)}
                    className="text-red-400 hover:text-red-500 p-2"
                    title="Delete Item"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Gallery Tab */}
      {activeTab === "gallery" && (
        <div className="grid md:grid-cols-3 gap-8">
          <form onSubmit={handleAddGallery} className="bg-brand-card p-6 rounded-2xl border border-brand-gold/20 h-fit">
            <h3 className="text-xl font-bold mb-4 text-brand-gold">Add Gallery Photo</h3>
            <input
              type="text"
              placeholder="Photo Title"
              value={galleryTitle}
              onChange={(e) => setGalleryTitle(e.target.value)}
              required
              className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg mb-3 text-white"
            />

            <div className="border-2 border-dashed border-brand-gold/40 rounded-xl p-4 text-center cursor-pointer hover:border-brand-gold transition mb-4">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setGalleryFile(e.target.files?.[0] || null)}
                className="hidden"
                id="gallery-file"
              />
              <label htmlFor="gallery-file" className="cursor-pointer flex flex-col items-center">
                <Upload className="w-8 h-8 text-brand-gold mb-2" />
                <span className="text-xs text-brand-muted">
                  {galleryFile ? galleryFile.name : "Drag & Drop or Browse Image"}
                </span>
              </label>
            </div>

            <button
              disabled={loading}
              className="w-full bg-gold-gradient text-brand-black font-bold py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" /> {loading ? "Uploading..." : "Save Photo"}
            </button>
          </form>

          {/* Gallery List */}
          <div className="md:col-span-2 grid sm:grid-cols-3 gap-4">
            {galleryImages.map((img) => (
              <div key={img.id} className="relative group rounded-xl overflow-hidden border border-brand-gold/20">
                <img src={img.image} alt={img.title} className="w-full h-36 object-cover" />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-between p-3 opacity-0 group-hover:opacity-100 transition">
                  <span className="text-xs text-white font-semibold">{img.title}</span>
                  <button onClick={() => handleDeleteGallery(img.id)} className="text-red-400">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Edit Dish Modal */}
      {editingItem && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-brand-card border border-brand-gold/40 p-6 rounded-3xl w-full max-w-lg relative">
            <button
              onClick={() => setEditingItem(null)}
              className="absolute top-4 right-4 text-brand-muted hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-bold mb-4 text-brand-gold">Edit Dish</h3>

            <form onSubmit={handleUpdateDish}>
              <label className="text-xs text-brand-muted block mb-1">Dish Name</label>
              <input
                type="text"
                value={editingItem.name}
                onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                required
                className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg mb-3 text-white"
              />

              <label className="text-xs text-brand-muted block mb-1">Category</label>
              <select
                value={editingItem.category}
                onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg mb-3 text-white"
              >
                <option value="Sajji">Sajji</option>
                <option value="Karahi">Karahi</option>
                <option value="Bar B.Q">Bar B.Q</option>
                <option value="Rice">Rice</option>
              </select>

              <label className="text-xs text-brand-muted block mb-1">Price</label>
              <input
                type="text"
                value={editingItem.price}
                onChange={(e) => setEditingItem({ ...editingItem, price: e.target.value })}
                required
                className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg mb-3 text-white"
              />

              <label className="text-xs text-brand-muted block mb-1">Description</label>
              <textarea
                value={editingItem.description || ""}
                onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                className="w-full bg-brand-black border border-brand-gold/20 p-3 rounded-lg mb-3 text-white"
              />

              <label className="text-xs text-brand-muted block mb-1">Replace Image (Optional)</label>
              <div className="border-2 border-dashed border-brand-gold/40 rounded-xl p-4 text-center cursor-pointer hover:border-brand-gold transition mb-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setEditFile(e.target.files?.[0] || null)}
                  className="hidden"
                  id="edit-file"
                />
                <label htmlFor="edit-file" className="cursor-pointer flex flex-col items-center">
                  <Upload className="w-6 h-6 text-brand-gold mb-1" />
                  <span className="text-xs text-brand-muted">
                    {editFile ? editFile.name : "Keep existing or choose new image"}
                  </span>
                </label>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="w-1/2 bg-white/10 text-white font-bold py-3 rounded-lg hover:bg-white/20 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-1/2 bg-gold-gradient text-brand-black font-bold py-3 rounded-lg hover:opacity-90 transition"
                >
                  {loading ? "Updating..." : "Update Dish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}