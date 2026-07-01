"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS, Product } from "@/data/products";
import { 
  Cpu, 
  Activity, 
  Lightbulb, 
  Bed, 
  Layers, 
  Search, 
  X, 
  CheckCircle2, 
  ArrowRight, 
  FileText, 
  AlertCircle 
} from "lucide-react";
import Link from "next/link";

// Mapping category names to icons
const CATEGORIES = [
  { name: "All Equipment", id: "all", icon: Layers },
  { name: "Diagnostic Imagers & Scanners", id: "Diagnostic Imagers & Scanners", icon: Cpu },
  { name: "ECG & Vitals Monitors", id: "ECG & Vitals Monitors", icon: Activity },
  { name: "Operating Theater & Lighting", id: "Operating Theater & Lighting", icon: Lightbulb },
  { name: "Hospital Logistics & Furniture", id: "Hospital Logistics & Furniture", icon: Bed }
];

export default function ProductsClient() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  // Filter products based on active category and search input
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory = 
        selectedCategory === "all" || product.category === selectedCategory;
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.techLevel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase())) ||
        product.applications.some(a => a.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Count items per category
  const categoryCounts = useMemo(() => {
    const counts: { [key: string]: number } = { all: PRODUCTS.length };
    PRODUCTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="relative min-h-screen pb-24">
      {/* Dynamic Background Graphics */}
      <div className="absolute inset-0 medical-grid opacity-15 pointer-events-none" />
      <div className="absolute top-[15%] left-[-5%] w-[400px] h-[400px] rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[450px] h-[450px] rounded-full bg-brand-mint/5 blur-[140px] pointer-events-none" />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan-dim border border-brand-cyan/20 mb-4"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
          <span className="text-[10px] font-mono tracking-widest text-brand-cyan uppercase font-semibold">
            INSPIRATIONAL MEDICAL HARDWARE
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-display font-light tracking-tight text-slate-900"
        >
          Device Portfolio & <span className="font-semibold text-brand-cyan text-glow-cyan">Clinical Systems</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-sm sm:text-base text-slate-605 font-normal mt-3 max-w-xl mx-auto leading-relaxed"
        >
          Browse our certified selection of diagnostic imaging bores, patient monitoring grids, high-efficiency operating theater lamps, and advanced ward logistics beds.
        </motion.p>
      </section>

      {/* Catalog Control Deck (Filters + Search) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-6 justify-between items-stretch lg:items-center bg-white border border-slate-200 rounded-xl p-4 bg-glass border-glow">
          {/* Categories Row */}
          <div className="flex flex-wrap gap-2 items-center">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs font-mono tracking-wider btn-tactile focus-ring transition-all duration-300 ${
                    isActive
                      ? "bg-brand-cyan text-slate-950 font-semibold shadow-[0_0_12px_rgba(0,229,255,0.2)]"
                      : "text-slate-600 bg-slate-50 border border-slate-200 hover:border-brand-cyan/40 hover:text-slate-900"
                  }`}
                >
                  <Icon size={12} className={isActive ? "text-slate-950" : "text-brand-cyan"} />
                  <span className="uppercase">{cat.name}</span>
                  <span 
                    className={`ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive 
                        ? "bg-slate-950/20 text-slate-900 font-bold" 
                        : "bg-slate-200 text-slate-500 font-medium"
                    }`}
                  >
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Clinical Search Bar */}
          <div className="relative w-full lg:w-auto lg:min-w-[280px]">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="SEARCH CATALOG OR SPECS..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-md py-2.5 pl-10 pr-4 text-xs font-mono text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-brand-cyan/60 focus:ring-2 focus:ring-brand-cyan/15 focus:shadow-[0_0_15px_rgba(2,132,199,0.1)] transition-all uppercase tracking-wider"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-800 focus-ring rounded"
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Grid Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setActiveProduct(product)}
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { setActiveProduct(product); } }}
                  className="group bg-white border border-slate-200 rounded-xl overflow-hidden cursor-pointer bg-glass border-glow flex flex-col h-[340px] relative hover:border-brand-cyan/30 focus-ring outline-none"
                >
                  {/* Photo Container */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <img 
                      src={product.imageUrl} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 pointer-events-none"
                    />
                    
                    {/* Tech Level Badge */}
                    <div className="absolute top-4 left-4 z-20">
                      <span className="px-2 py-0.5 rounded-full bg-white/90 border border-slate-200 text-[10px] font-mono font-semibold tracking-wider text-slate-800 uppercase">
                        {product.techLevel}
                      </span>
                    </div>

                    {/* Category Label */}
                    <div className="absolute bottom-3 left-4 z-20">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                        {product.category}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-grow text-left">
                    <h3 className="text-lg font-medium font-display text-slate-800 mb-2 group-hover:text-brand-cyan transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-slate-700 font-normal leading-relaxed line-clamp-3">
                      {product.shortDesc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-white border border-slate-200 rounded-xl bg-glass border-glow max-w-lg mx-auto flex flex-col items-center gap-4 text-left"
            >
              <AlertCircle size={32} className="text-brand-cyan/60 animate-pulse" />
              <div>
                <h3 className="text-sm font-semibold tracking-wider text-slate-800 uppercase font-mono">No Instruments Match</h3>
                <p className="text-sm text-slate-600 font-normal mt-1">Refine your active clinical category filters or search parameters.</p>
              </div>
              <button 
                onClick={() => { setSelectedCategory("all"); setSearchQuery(""); }}
                className="px-3.5 py-1.5 bg-brand-cyan-dim border border-brand-cyan/30 text-xs font-mono tracking-wider text-brand-cyan rounded-md hover:bg-brand-cyan hover:text-slate-950 transition-colors uppercase"
              >
                Reset All Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Advanced Product Specs Modal Drawer */}
      <AnimatePresence>
        {activeProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="bg-white border border-slate-200 rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-y-auto bg-glass shadow-[0_0_50px_rgba(0,0,0,0.15)] relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProduct(null)}
                className="absolute top-5 right-5 z-40 w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-brand-cyan hover:border-brand-cyan/50 focus-ring btn-tactile transition-all duration-300"
              >
                <X size={14} />
              </button>

              {/* Photo Hero Block */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-900">
                <img 
                  src={activeProduct.imageUrl} 
                  alt={activeProduct.name} 
                  className="w-full h-full object-cover pointer-events-none opacity-85"
                />
                
                {/* Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent z-10 pointer-events-none" />

                <div className="absolute bottom-6 left-6 sm:left-8 z-20 text-left">
                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded-full bg-brand-cyan/20 border border-brand-cyan/40 text-[10px] font-mono font-semibold tracking-wider text-brand-cyan uppercase">
                      {activeProduct.techLevel}
                    </span>
                    <span className="text-xs font-mono text-slate-300 uppercase tracking-wider">
                      {activeProduct.category}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-display font-semibold text-white tracking-tight leading-none text-glow-cyan">
                    {activeProduct.name}
                  </h2>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
                {/* Column Left: Overview, features, applications */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  {/* Detailed summary */}
                  <div>
                    <h4 className="text-xs font-mono font-semibold tracking-widest text-slate-500 uppercase mb-2">CLINICAL DESCRIPTION</h4>
                    <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
                      {activeProduct.longDesc}
                    </p>
                  </div>

                  {/* Bulleted Features */}
                  <div>
                    <h4 className="text-xs font-mono font-semibold tracking-widest text-brand-mint uppercase mb-3">KEY MANUFACTURER FEATURES</h4>
                    <div className="flex flex-col gap-2.5">
                      {activeProduct.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 font-normal">
                          <CheckCircle2 size={14} className="text-brand-mint shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Applications */}
                  <div>
                    <h4 className="text-xs font-mono font-semibold tracking-widest text-brand-cyan uppercase mb-3">APPROVED PROCEDURES & APPLICATIONS</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-650 font-normal font-sans">
                      {activeProduct.applications.map((app, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0" />
                          <span>{app}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Column Right: Technical Spec Grid Table & Inquiry CTA */}
                <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
                  {/* Specs Table */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 border-glow">
                    <h4 className="text-xs font-mono font-semibold tracking-widest text-brand-cyan uppercase mb-3 flex items-center gap-1.5">
                      <FileText size={12} />
                      TECHNICAL MATRIX
                    </h4>
                    <div className="divide-y divide-slate-200/60 font-mono text-xs">
                      {Object.entries(activeProduct.specs).map(([key, val]) => (
                        <div key={key} className="py-2.5 flex justify-between gap-4 items-start">
                          <span className="text-slate-500 uppercase text-left shrink-0">{key}</span>
                          <span className="text-slate-700 text-right font-light leading-relaxed">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Deep Link Inquiry CTA */}
                  <div className="flex flex-col gap-3">
                    <Link
                      href={`/contact?product=${activeProduct.id}`}
                      onClick={() => setActiveProduct(null)}
                      className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold tracking-widest text-slate-950 bg-brand-cyan rounded-md hover:bg-brand-cyan-hover btn-tactile focus-ring transition-all shadow-[0_0_15px_rgba(0,229,255,0.25)] hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] group cursor-pointer"
                    >
                      REQUEST TECHNICAL ASSISTANCE
                      <ArrowRight size={12} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <p className="text-xs text-center text-slate-500 font-mono">
                      DELIVERED AND BACKED BY ZENITH BIOMEDICAL LOGISTICS
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
