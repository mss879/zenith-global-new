"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS } from "@/data/products";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Terminal, 
  Activity, 
  ShieldCheck, 
  Clock, 
  Building 
} from "lucide-react";

export default function ContactClient() {
  const searchParams = useSearchParams();
  const initialProductParam = searchParams.get("product") || "";

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    inquiryType: "Technical Service & Assistance",
    productId: initialProductParam,
    message: ""
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [stampTelemetry, setStampTelemetry] = useState({
    ip: "192.168.1.1",
    timestamp: "",
    corridorId: ""
  });

  // Sync initial product parameter if changed in URL
  useEffect(() => {
    if (initialProductParam) {
      setFormData((prev) => ({ ...prev, productId: initialProductParam }));
    }
  }, [initialProductParam]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate clinical telemetry link upload
    setTimeout(() => {
      const generatedIP = `10.42.${Math.floor(Math.random() * 254) + 1}.${Math.floor(Math.random() * 254) + 1}`;
      const generatedStamp = new Date().toISOString().replace("T", " ").substring(0, 19);
      const generatedCorridor = `ZNLNK-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

      setStampTelemetry({
        ip: generatedIP,
        timestamp: generatedStamp,
        corridorId: generatedCorridor
      });

      setSubmitting(false);
      setFormSubmitted(true);
    }, 1500);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      organization: "",
      inquiryType: "Technical Service & Assistance",
      productId: "",
      message: ""
    });
    setFormSubmitted(false);
  };

  return (
    <div className="relative min-h-screen pb-24">
      {/* Background medical grids */}
      <div className="absolute inset-0 medical-grid opacity-15 pointer-events-none" />
      <div className="absolute top-[10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] rounded-full bg-brand-mint/5 blur-[130px] pointer-events-none" />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan-dim border border-brand-cyan/20 mb-4"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
          <span className="text-xs font-mono tracking-widest text-brand-cyan uppercase font-semibold">
            SECURED TELEMETRY NODE
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-display font-light tracking-tight text-slate-800"
        >
          Partner With <span className="font-semibold text-brand-cyan text-glow-cyan">Zenith Global</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-sm sm:text-base text-slate-700 font-normal mt-3 max-w-xl mx-auto leading-relaxed"
        >
          Connect directly with our biomedical service desks, public regulatory officers, or logistic representatives to eliminate hospital hardware risk.
        </motion.p>
      </section>

      {/* Grid Core Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Column Left: Contact Form Card */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 bg-glass border-glow relative">
            <div className="absolute top-4 right-4 flex items-center gap-1 text-[8px] font-mono text-slate-500 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-ping" />
              SECURE TLS-256 LINK ACTIVE
            </div>

            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-6 text-left"
                >
                  <h3 className="text-sm font-semibold tracking-wider text-slate-700 uppercase border-b border-slate-200 pb-3">
                    Contact Information
                  </h3>

                  {/* Row 1: Name and Organization */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-sans font-medium tracking-wider text-slate-600 uppercase">
                        Contact Name
                      </label>
                      <input
                        type="text"
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Dr. Amila Jayasena"
                        className="w-full bg-slate-50 border border-slate-200 rounded-md py-2.5 px-4 text-sm font-sans text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-brand-cyan/60 focus:ring-2 focus:ring-brand-cyan/15 focus:shadow-[0_0_15px_rgba(2,132,199,0.1)] transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-sans font-medium tracking-wider text-slate-600 uppercase">
                        Hospital or Clinic Name
                      </label>
                      <input
                        type="text"
                        required
                        name="organization"
                        value={formData.organization}
                        onChange={handleInputChange}
                        placeholder="Colombo Central Hospital"
                        className="w-full bg-slate-50 border border-slate-200 rounded-md py-2.5 px-4 text-sm font-sans text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-brand-cyan/60 focus:ring-2 focus:ring-brand-cyan/15 focus:shadow-[0_0_15px_rgba(2,132,199,0.1)] transition-all"
                      />
                    </div>
                  </div>

                  {/* Row 2: Email and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-sans font-medium tracking-wider text-slate-600 uppercase">
                        Clinical Email Address
                      </label>
                      <input
                        type="email"
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="jayasena@clinic.lk"
                        className="w-full bg-slate-50 border border-slate-200 rounded-md py-2.5 px-4 text-sm font-sans text-slate-800 placeholder-slate-450 focus:outline-none focus:bg-white focus:border-brand-cyan/60 focus:ring-2 focus:ring-brand-cyan/15 focus:shadow-[0_0_15px_rgba(2,132,199,0.1)] transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-sans font-medium tracking-wider text-slate-600 uppercase">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+94 77 123 4567"
                        className="w-full bg-slate-50 border border-slate-200 rounded-md py-2.5 px-4 text-sm font-sans text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-brand-cyan/60 focus:ring-2 focus:ring-brand-cyan/15 focus:shadow-[0_0_15px_rgba(2,132,199,0.1)] transition-all"
                      />
                    </div>
                  </div>

                  {/* Row 3: Inquiry Type and Product selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-sans font-medium tracking-wider text-slate-600 uppercase">
                        Inquiry Type
                      </label>
                      <select
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-md py-2.5 px-4 text-sm font-sans text-slate-800 focus:outline-none focus:bg-white focus:border-brand-cyan/60 focus:ring-2 focus:ring-brand-cyan/15 focus:shadow-[0_0_15px_rgba(2,132,199,0.1)] transition-all"
                      >
                        <option value="Technical Service & Assistance">Technical Service & Assistance</option>
                        <option value="Product Sourcing & Import">Product Sourcing & Procurement</option>
                        <option value="Service Maintenance Agreement">Preventative Contracts (SLA)</option>
                        <option value="Business Development Opportunity">Regulatory & Business Inquiry</option>
                        <option value="Supplier Partnership Cooperation">Supplier Partnership Cooperation</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-sans font-medium tracking-wider text-slate-600 uppercase">
                        Select Target Product (Optional)
                      </label>
                      <select
                        name="productId"
                        value={formData.productId}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-md py-2.5 px-4 text-sm font-sans text-slate-800 focus:outline-none focus:bg-white focus:border-brand-cyan/60 focus:ring-2 focus:ring-brand-cyan/15 focus:shadow-[0_0_15px_rgba(2,132,199,0.1)] transition-all"
                      >
                        <option value="">No Target Product</option>
                        {PRODUCTS.map((prod) => (
                          <option key={prod.id} value={prod.id}>
                            {prod.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Deep description */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-sans font-medium tracking-wider text-slate-600 uppercase">
                      Inquiry Details
                    </label>
                    <textarea
                      required
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Please describe your service requirements, specifications, or deadlines..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-md py-3 px-4 text-sm font-sans text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-brand-cyan/60 focus:ring-2 focus:ring-brand-cyan/15 focus:shadow-[0_0_15px_rgba(2,132,199,0.1)] transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm font-semibold tracking-wider text-white bg-brand-cyan rounded-md hover:bg-brand-cyan-hover btn-tactile focus-ring transition-colors shadow-[0_0_15px_rgba(2,132,199,0.15)] hover:shadow-[0_0_20px_rgba(2,132,199,0.25)] disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none self-end gap-2 group cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Activity size={14} className="animate-spin" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-6 text-left py-6"
                >
                  {/* Success Eyebrow */}
                  <div className="flex items-center gap-3 text-brand-mint border-b border-slate-200 pb-4">
                    <CheckCircle2 size={36} className="text-brand-mint text-glow-mint animate-pulse" />
                    <div>
                      <h3 className="text-xl font-display font-semibold text-slate-800 tracking-tight leading-none">
                        Telemetry Link Established
                      </h3>
                      <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mt-1">
                        REQUISITION TRANSMITTED TO UPTIME QUEUES
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 font-normal leading-relaxed">
                    Thank you, <span className="font-semibold text-slate-800">{formData.name}</span>. Your inquiry regarding <span className="font-semibold text-brand-cyan">{formData.inquiryType.toUpperCase()}</span> has been certified and timestamped in our central distribution pipeline. A specialist biomedical support engineer will synchronize with you shortly.
                  </p>

                  {/* Surgical Telemetry Log Grid */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 border-glow text-left flex flex-col gap-4">
                    <h4 className="text-xs font-mono font-semibold tracking-widest text-brand-cyan uppercase flex items-center gap-1.5">
                      <Terminal size={12} />
                      TRANSMISSION TELEMETRY SUMMARY
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs border-t border-slate-200 pt-3">
                      <div className="flex flex-col gap-1">
                        <span className="text-slate-500 uppercase">TELEMETRY ID</span>
                        <span className="text-slate-800 font-semibold">{stampTelemetry.corridorId}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-slate-500 uppercase">LINK SOURCE IP</span>
                        <span className="text-slate-700">{stampTelemetry.ip}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-slate-500 uppercase">TIMESTAMP MATRIX</span>
                        <span className="text-slate-700">{stampTelemetry.timestamp}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-slate-500 uppercase">COMPLIANCE PROTOCOL</span>
                        <span className="text-brand-mint font-semibold">TLS_AES_256_GCM_SHA384</span>
                      </div>
                    </div>

                    <div className="bg-white rounded border border-slate-200 p-3 font-mono text-xs text-slate-700 flex flex-col gap-1">
                      <span className="text-slate-500 font-semibold">TRANSMITTED OBJECT HEADER:</span>
                      <span className="truncate">NAME: {formData.name}</span>
                      <span className="truncate">ENTITY: {formData.organization}</span>
                      <span className="truncate">DESTINATION: {formData.inquiryType}</span>
                    </div>
                  </div>

                  <button
                    onClick={resetForm}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 text-xs font-semibold tracking-widest text-slate-700 bg-white border border-slate-200 rounded-md hover:border-brand-cyan/40 hover:text-slate-900 hover:bg-slate-50 btn-tactile focus-ring transition-colors uppercase self-start cursor-pointer"
                  >
                    RESET CONNECTION STATE
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Column Right: Contact Operational Channels */}
          <div className="lg:col-span-5 flex flex-col gap-8 text-left">
            {/* Map & General Channels */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 bg-glass border-glow flex flex-col gap-6">
              <h3 className="text-xs font-semibold tracking-wider text-brand-cyan uppercase">
                GENERAL OPERATIONS HUB
              </h3>

              <div className="flex flex-col gap-5 text-xs text-slate-600 font-light">
                {/* Physical address */}
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-brand-cyan-dim border border-brand-cyan/20 flex items-center justify-center text-brand-cyan shrink-0">
                    <MapPin size={14} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-slate-550 uppercase">HEADQUARTERS</h4>
                    <p className="mt-1 leading-relaxed text-slate-700 font-sans">
                       Zenith Global Pvt Ltd,<br />
                       No. 122, Clinical Corridor, Colombo 03,<br />
                       Sri Lanka
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-brand-cyan-dim border border-brand-cyan/20 flex items-center justify-center text-brand-cyan shrink-0">
                    <Phone size={14} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-slate-550 uppercase">SUPPORT HOTLINE</h4>
                    <p className="mt-1 text-slate-800 font-sans">
                      +94 11 234 5678<br />
                      +94 11 234 5679
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-brand-cyan-dim border border-brand-cyan/20 flex items-center justify-center text-brand-cyan shrink-0">
                    <Mail size={14} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-slate-550 uppercase">DIGITAL CORRESPONDENCE</h4>
                    <p className="mt-1 text-brand-cyan hover:underline cursor-pointer font-sans">
                      support@zenithglobal.lk<br />
                      info@zenithglobal.lk
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* SLA Technical Assurances desk */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 bg-glass border-glow flex flex-col gap-4">
              <h3 className="text-xs font-semibold tracking-wider text-brand-mint uppercase flex items-center gap-1.5">
                <ShieldCheck size={14} />
                BIOMEDICAL SUPPORT DESK
              </h3>
              <p className="text-sm text-slate-700 font-normal leading-relaxed">
                As a certified distributor, Zenith Global takes pride in technical service integrity. Support is backed by standard maintenance contracts.
              </p>

              <div className="flex flex-col gap-2.5 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Clock size={12} className="text-brand-mint shrink-0" />
                  <span>24/7 EMERGENCY CALIBRATION RESPONSIVENESS</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building size={12} className="text-brand-mint shrink-0" />
                  <span>NATIONWIDE LOGISTICS NETWORK BY ZENITH GLOBAL</span>
                </div>
              </div>
            </div>

            {/* Supplier / Bd Operations */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 bg-glass border-glow flex flex-col gap-4">
              <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                COOPERATION CRITERIA
              </h3>
              
              <div className="flex flex-col gap-3.5 text-sm font-normal leading-relaxed text-slate-600">
                <div>
                  <h4 className="font-semibold text-xs text-slate-850 uppercase mb-1">Supplier Community</h4>
                  <p>Our clinical marketing representatives adhere to rigid guidelines of Modesty, Observational empathy, and Adaptable creativity, ensuring successful integration.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-xs text-slate-850 uppercase mb-1">Business Development</h4>
                  <p>In-depth understanding of the local healthcare industry in Sri Lanka combined with strict regulatory compliance protocols remains our competitive advantage.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
