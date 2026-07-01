"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BLOGS, BlogPost } from "@/data/blogs";
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  X, 
  Mail, 
  CheckCircle,
  FileText
} from "lucide-react";

export default function BlogClient() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  
  // Newsletter subscription states
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Filter posts based on active category
  const filteredPosts = useMemo(() => {
    if (selectedCategory === "all") return BLOGS;
    return BLOGS.filter((post) => post.category === selectedCategory);
  }, [selectedCategory]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  // Helper to parse markdown-like headers in content
  const renderFormattedContent = (content: string) => {
    return content.split("\n").map((paragraph, index) => {
      const trimmed = paragraph.trim();
      if (!trimmed) return null;

      // Check for headings
      if (trimmed.startsWith("###")) {
        return (
          <h3 
            key={index} 
            className="text-lg font-display font-semibold text-slate-900 mt-6 mb-3 tracking-tight border-b border-slate-200 pb-2"
          >
            {trimmed.replace("###", "").trim()}
          </h3>
        );
      }

      // Check for lists
      if (trimmed.startsWith("1.") || trimmed.startsWith("-") || /^\d+\./.test(trimmed)) {
        return (
          <div key={index} className="flex items-start gap-2 text-sm sm:text-base text-slate-700 font-normal pl-4 my-2.5">
            <span className="text-brand-cyan font-mono mt-0.5 shrink-0">•</span>
            <span>{trimmed.replace(/^(\d+\.|\-)\s*/, "")}</span>
          </div>
        );
      }

      // Standard paragraph
      return (
        <p key={index} className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed mb-4 text-justify">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div className="relative min-h-screen pb-24">
      {/* Background medical grids */}
      <div className="absolute inset-0 medical-grid opacity-15 pointer-events-none" />
      <div className="absolute top-[10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-brand-cyan/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[450px] h-[450px] rounded-full bg-brand-mint/5 blur-[120px] pointer-events-none" />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan-dim border border-brand-cyan/20 mb-4"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
          <span className="text-xs font-mono tracking-widest text-brand-cyan uppercase font-semibold">
            CLINICAL KNOWLEDGE CORRIDOR
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-display font-light tracking-tight text-slate-900"
        >
          Blog & <span className="font-semibold text-brand-cyan text-glow-cyan">Medical Insights</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xs sm:text-sm text-slate-600 font-light mt-3 max-w-xl mx-auto leading-relaxed"
        >
          Stay informed on cutting-edge clinical hardware algorithms, intelligent hospital ward ergonomics, and distributor service standards in the region.
        </motion.p>
      </section>

      {/* Filter Navigation Deck */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 relative z-10">
        <div className="flex flex-wrap gap-2 justify-center bg-white border border-slate-200 rounded-xl p-3 bg-glass border-glow max-w-2xl mx-auto">
          {[
            { name: "ALL INSIGHTS", id: "all" },
            { name: "CLINICAL ADVANCES", id: "Clinical Advances" },
            { name: "SUPPLIER SPOTLIGHTS", id: "Supplier Spotlights" },
            { name: "TECHNICAL GUIDES", id: "Technical Guides" }
          ].map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-md text-xs font-mono tracking-wider btn-tactile focus-ring transition-all duration-300 ${
                  isActive
                    ? "bg-brand-cyan text-slate-950 font-semibold shadow-[0_0_10px_rgba(0,229,255,0.2)]"
                    : "text-slate-600 hover:text-slate-900 bg-slate-50 border border-slate-200"
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Blog Cards List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <motion.article
              key={post.id}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setActivePost(post)}
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { setActivePost(post); } }}
              className="group bg-white border border-slate-200 rounded-xl overflow-hidden cursor-pointer bg-glass border-glow flex flex-col justify-between h-[450px] hover:border-brand-cyan/20 focus-ring outline-none animate-none"
            >
              {/* Picture Frame */}
              <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 pointer-events-none"
                />

                {/* Category tag */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-2 py-0.5 rounded-full bg-white/90 border border-slate-200 text-[10px] font-mono font-semibold tracking-wider text-slate-800 uppercase">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Text Frame */}
              <div className="p-5 flex-grow flex flex-col justify-between text-left">
                <div className="flex flex-col gap-2">
                  {/* Meta items */}
                  <div className="flex items-center gap-4 text-xs font-mono text-slate-550 uppercase">
                    <span className="flex items-center gap-1">
                      <Calendar size={10} className="text-brand-cyan" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={10} className="text-brand-cyan" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-base font-medium font-display text-slate-800 group-hover:text-brand-cyan transition-colors leading-snug line-clamp-2 mt-1">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-700 font-normal leading-relaxed line-clamp-3">
                    {post.summary}
                  </p>
                </div>

                {/* Card footer */}
                <div className="border-t border-slate-200/80 pt-4 mt-4 flex items-center justify-end">
                  <div className="inline-flex items-center text-xs font-mono tracking-wider font-semibold text-brand-cyan group-hover:translate-x-1 transition-transform shrink-0">
                    READ ARTICLE <ArrowRight size={10} className="ml-1" />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Digital Tech Newsletter CTA Box */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="bg-white border border-slate-200 rounded-xl p-8 relative overflow-hidden bg-glass border-glow text-center flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="absolute inset-0 medical-grid opacity-10 pointer-events-none" />
          
          <div className="relative z-10 text-left max-w-md">
            <h3 className="text-xs font-semibold tracking-widest text-brand-cyan uppercase font-mono mb-2 flex items-center gap-1.5">
              <Mail size={12} />
              MEDICAL SYSTEM ADVISORIES
            </h3>
            <h4 className="text-xl font-display font-light text-slate-900 tracking-tight">
              Get notified of technical updates
            </h4>
            <p className="text-sm text-slate-750 font-normal mt-1">
              Join local cardiologists, hospital executives, and biomedical technicians who receive direct updates on clinical compliance and manufacturer setups.
            </p>
          </div>

          <div className="relative z-10 shrink-0 w-full md:w-auto">
            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-brand-mint-dim border border-brand-mint/30 text-xs font-mono text-brand-mint font-semibold uppercase tracking-wider"
                >
                  <CheckCircle size={14} />
                  SUBSCRIPTION SECURED
                </motion.div>
              ) : (
                <motion.form 
                  onSubmit={handleSubscribe}
                  className="flex gap-2 w-full"
                >
                  <input
                    type="email"
                    required
                    placeholder="ENTER CLINICAL EMAIL"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-md py-2.5 px-3.5 text-xs font-mono text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-brand-cyan/60 focus:ring-2 focus:ring-brand-cyan/15 focus:shadow-[0_0_15px_rgba(2,132,199,0.1)] transition-all uppercase tracking-wider min-w-[200px]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-mono font-semibold tracking-widest text-slate-950 bg-brand-cyan rounded-md hover:bg-brand-cyan-hover btn-tactile focus-ring transition-colors shadow-[0_0_10px_rgba(0,229,255,0.15)] hover:shadow-[0_0_15px_rgba(0,229,255,0.25)] shrink-0 uppercase"
                  >
                    SUBSCRIBE
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Advanced Full Screen/Drawer Reading Panel */}
      <AnimatePresence>
        {activePost && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/80 backdrop-blur-sm"
          >
            {/* Click outside backdrop close handler */}
            <div className="absolute inset-0 cursor-default" onClick={() => setActivePost(null)} />

            {/* Slide-in Reading Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 220 }}
              className="bg-white border-l border-slate-200 w-full max-w-2xl h-full overflow-y-auto bg-glass shadow-[0_0_50px_rgba(0,0,0,0.15)] relative z-10 flex flex-col justify-between"
            >
              {/* Floating Header */}
              <div className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-slate-200 p-4 sm:p-5 flex items-center justify-between z-30 text-left">
                <div className="flex items-center gap-2">
                  <FileText size={14} className="text-brand-cyan" />
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-widest font-semibold">
                    CLINICAL DIAGNOSTIC WHITE PAPER
                  </span>
                </div>
                <button
                  onClick={() => setActivePost(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-brand-cyan hover:border-brand-cyan/50 focus-ring btn-tactile transition-all duration-300"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Panel Content Frame */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col gap-6 text-left">
                {/* Visual Cover image banner */}
                <div className="relative h-48 w-full overflow-hidden rounded-xl bg-slate-100 border border-slate-200 mb-2">
                  <img 
                    src={activePost.imageUrl} 
                    alt={activePost.title} 
                    className="w-full h-full object-cover pointer-events-none"
                  />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="px-2 py-0.5 rounded-full bg-white/90 border border-slate-200 text-[10px] font-mono font-semibold tracking-wider text-slate-800 uppercase">
                      {activePost.category}
                    </span>
                  </div>
                </div>

                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-slate-500 uppercase">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} className="text-brand-cyan" />
                    {activePost.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} className="text-brand-cyan" />
                    {activePost.readTime}
                  </span>
                </div>

                {/* Article Display Typography Title */}
                <h2 className="text-xl sm:text-2xl font-display font-semibold text-slate-900 tracking-tight leading-snug text-glow-cyan border-b border-slate-200 pb-4">
                  {activePost.title}
                </h2>

                {/* Core content body (structured markdown renderer) */}
                <div className="text-justify font-sans">
                  {renderFormattedContent(activePost.content)}
                </div>
              </div>

              {/* Panel Footer */}
              <div className="border-t border-slate-200/80 bg-slate-50 p-5 text-center flex flex-col gap-2.5 font-mono text-[10px] text-slate-500 uppercase">
                <span>Zenith Global Publications • Clinical Advisory Hub</span>
                <span className="flex items-center justify-center gap-1.5 flex-wrap">
                  <span>Built and Designed by</span>
                  <a 
                    href="https://www.arcai.agency"
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center group"
                    title="ARC AI - Premium AI Web Design & Development Agency"
                  >
                    <img
                      src="/arc-logo.png"
                      alt="ARC AI - AI Web Design and Development Agency Logo"
                      className="h-3 w-auto object-contain transition-transform group-hover:scale-105"
                    />
                  </a>
                  <span>• All rights reserved</span>
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
