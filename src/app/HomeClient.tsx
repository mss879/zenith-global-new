"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  ShieldCheck, 
  Cpu, 
  Heart, 
  CheckCircle2, 
  Settings, 
  ChevronDown, 
  HelpCircle,
  Stethoscope,
  Activity,
  Award
} from "lucide-react";
import VitalsSimulator from "@/components/VitalsSimulator";
import Preloader from "@/components/Preloader";

// Curated high-fidelity professional medical imagery links
const IMAGES = {
  heroProduct: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80", // High-fidelity clinical MRI scanner room showcase
  mriScanner: "/images/mri_scanner_showroom.png",
  patientMonitor: "/images/patient_monitor_showroom.png",
  operatingRoom: "/images/surgical_light_showroom.png",
  wardBed: "/images/icu_bed_showroom.png"
};

// Hero Slideshow Configuration
const HERO_SLIDES = [
  {
    src: IMAGES.heroProduct,
    alt: "Zenith 3T Wide-Bore Diagnostic MRI System",
    title: "ZENITH 3T MRI SYSTEM",
    subtitle: "Showroom Unit • Colombo Central Diagnostics",
    hotspots: [
      { top: "35%", left: "50%", title: "3T ACTIVE SHIELD MAGNET", desc: "Superconducting gantry providing exceptional signal-to-noise ratio for rapid neurological & cardiac scans." },
      { top: "55%", left: "25%", title: "HIGH-PERFORMANCE GRADIENTS", desc: "Coils designed for sub-millimeter diagnostic precision and zero-acoustic vibration resonance." },
      { top: "75%", left: "65%", title: "MOTORIZED ALIGNMENT TABLE", desc: "Smooth-travel motorized shuttle supporting up to 250kg with integrated pediatric coil couplings." }
    ]
  },
  {
    src: "/images/hero_robotic_surgery.png",
    alt: "Robotic Surgical Console",
    title: "DA VINCI SURGICAL CONSOLE",
    subtitle: "Operating Theater • National Hospital Sri Lanka",
    hotspots: [
      { top: "40%", left: "35%", title: "ERGONOMIC VIEWER", desc: "High-definition 3D visualization platform giving surgeons immersive depth perception during procedures." },
      { top: "60%", left: "68%", title: "PATIENT CART ROBOTICS", desc: "Multi-jointed patient-side robotic arms with wristed Instruments that exceed the human hand range." }
    ]
  },
  {
    src: "/images/hero_ct_scanner.png",
    alt: "Advanced CT Scanner System",
    title: "ZENITH 128-SLICE CT SCANNER",
    subtitle: "Oncology & Trauma • Colombo General Clinic",
    hotspots: [
      { top: "50%", left: "50%", title: "HIGH-SPEED GANTRY BORE", desc: "Sub-second rotation speed for high-temporal resolution cardiac scanning and rapid diagnostics." },
      { top: "68%", left: "60%", title: "INTEGRATED PATIENT COUCH", desc: "High-precision patient positioning table with carbon-fiber tabletop and automated registration." }
    ]
  },
  {
    src: "/images/hero_icu_telemetry.png",
    alt: "ICU Central Patient Telemetry System",
    title: "CLINICAL TELEMETRY COMMAND",
    subtitle: "Intensive Care Unit • Durdans Cardiology Wing",
    hotspots: [
      { top: "15%", left: "50%", title: "CENTRAL MONITORING MATRIX", desc: "High-definition multi-bed surveillance dashboards showing real-time waveforms and alerts." },
      { top: "68%", left: "50%", title: "BEDSIDE TELEMETRY NODES", desc: "Wireless transceiver nodes continuously streaming ECG, SpO2, and invasive pressure signals." }
    ]
  }
];

// Clinical FAQ data
const FAQ_ITEMS = [
  {
    q: "Are Zenith Global's technicians certified by the original manufacturers?",
    a: "Yes. Every member of our dedicated technical assistance team undergoes direct manufacturer training and certification cycles. We guarantee that all installations, alignments, and diagnostic upgrades match strict engineering tolerances and global healthcare standards."
  },
  {
    q: "What after-sales service levels and warranty contracts are offered?",
    a: "We offer structured Service Level Agreements (SLAs) tailored to hospital requirements. This includes annual preventive maintenance audits, on-site diagnostics, certified spares supply, and immediate response protocols (24/7) to eliminate clinical hardware downtime."
  },
  {
    q: "How does Zenith Global assist with NMRA regulatory compliance in Sri Lanka?",
    a: "We maintain close, high-integrity relationships with local health councils, regulatory boards, and the National Medicines Regulatory Authority (NMRA). We oversee the entire import validation, licensing registry, and compliance clearance documentation required for public and private institutions."
  },
  {
    q: "What is your supplier sourcing criteria for the medical community?",
    a: "We partner exclusively with certified global medical device brands that have proven diagnostic track records. Our marketing representatives act as clinical touchpoints, maintaining absolute modesty, listening, and continuous technical training to serve local practitioners."
  }
];

export default function HomeClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(prev => (prev === index ? null : index));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Stagger animation presets
  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" }
  };

  return (
    <div className="relative min-h-screen bg-obsidian-canvas text-slate-800">
      <Preloader />
      {/* Soft clinical grid backdrop */}
      <div className="absolute inset-0 medical-grid opacity-100 pointer-events-none" />
      <div className="absolute top-[10%] left-[-5%] w-[450px] h-[450px] rounded-full bg-brand-cyan/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[500px] h-[500px] rounded-full bg-brand-mint/3 blur-[140px] pointer-events-none" />

      {/* 1. Cinematic Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-64px)] sm:min-h-[calc(100vh-72px)] flex items-center py-12 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Hero Left: Clinical Copywriting */}
          <div className="lg:col-span-7 text-left flex flex-col gap-6">
            
            {/* Eyebrow badge completely removed per request */}

            {/* Display Header */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-light text-slate-900 tracking-tight leading-[1.1]"
            >
              Precision engineering <br />
              <span className="font-semibold text-brand-cyan text-glow-cyan">for clinical excellence</span>
            </motion.h1>

            {/* Professional Medical Summary */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-700 font-normal leading-relaxed max-w-xl"
            >
              Zenith Global Pvt Ltd is a certified specialist in the import, placement, and SLA-backed maintenance of critical healthcare systems in Sri Lanka. We empower doctors, surgeons, and critical care wards with premium, innovative clinical hardware.
            </motion.p>

            {/* CTA Tray */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center w-full sm:w-auto"
            >
              <Link
                href="/products"
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold tracking-widest text-white bg-brand-cyan rounded-md hover:bg-brand-cyan-hover transition-colors shadow-md hover:shadow-lg group btn-tactile focus-ring"
              >
                DISCOVER MACHINERY CATALOG
                <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold tracking-widest text-slate-700 bg-white border border-slate-200 rounded-md hover:border-brand-cyan/40 hover:text-slate-900 transition-colors shadow-sm btn-tactile focus-ring"
              >
                SCHEDULE SLA AUDIT
              </Link>
            </motion.div>

            {/* Hospital metrics indicators */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200/80 font-mono text-left">
              <div>
                <span className="text-xl sm:text-2xl font-semibold text-slate-950 block">99.9%</span>
                <span className="text-[9px] text-slate-500 uppercase tracking-wider block">Uptime Guarantee</span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-semibold text-slate-950 block">100%</span>
                <span className="text-[9px] text-slate-500 uppercase tracking-wider block">NMRA Compliant</span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-semibold text-slate-950 block">24/7</span>
                <span className="text-[9px] text-slate-500 uppercase tracking-wider block">SLA Support</span>
              </div>
            </div>

          </div>

          {/* Hero Right: Interactive Premium Product Slideshow */}
          <div className="lg:col-span-5 relative w-full h-[400px] sm:h-[450px] rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 bg-white group">
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/20 via-transparent to-transparent z-10 pointer-events-none" />
            
            <div className="absolute inset-0">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentSlide}
                  src={HERO_SLIDES[currentSlide].src} 
                  alt={HERO_SLIDES[currentSlide].alt}
                  initial={{ opacity: 0, scale: 1.01 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
            
            {/* Slide Indicator Dots */}
            <div className="absolute top-4 right-4 z-20 flex gap-1.5 bg-slate-950/40 backdrop-blur-sm p-1.5 rounded-full">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 focus-ring ${
                    currentSlide === idx ? "bg-brand-cyan w-4" : "bg-white/60 hover:bg-white"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>


          </div>

        </div>
      </section>

      {/* 2. Interactive Telemetry Demonstration (Vitals Monitor) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h3 className="text-xs font-semibold tracking-widest text-brand-cyan uppercase font-mono mb-2">
            INSTRUMENT TELEMETRY INTEGRITY
          </h3>
          <h2 className="text-2xl sm:text-3xl font-display font-light text-slate-900 tracking-tight">
            Bedside Patient Care & Monitoring Systems
          </h2>
          <p className="text-sm sm:text-base text-slate-650 font-normal mt-3 max-w-xl mx-auto leading-relaxed">
            Our embedded clinical algorithms deliver real-time waveforms and numerical telemetry. Interact with the monitor to inspect patient wave integrity.
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto">
          <VitalsSimulator />
        </div>
      </section>

      {/* Sri Lanka Localized About Us Section (Placed after telemetry - Bento Grid Design) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 border-t border-slate-200/80">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          
          {/* Card 1: Main Header (Spans 2 columns) */}
          <div className="col-span-1 md:col-span-2 h-[280px] p-8 sm:p-10 bg-white border border-slate-200 rounded-xl bg-glass border-glow flex flex-col justify-center gap-4 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan-dim border border-brand-cyan/20 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
              <span className="text-[10px] font-mono tracking-widest text-brand-cyan uppercase font-semibold">
                LOCALIZED HEALTHCARE COMMITMENT
              </span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-light text-slate-900 tracking-tight leading-tight">
              Elevating Sri Lanka's healthcare standards <br />
              <span className="font-semibold text-brand-cyan text-glow-cyan">with global engineering excellence</span>
            </h2>
          </div>

          {/* Card 2: Products Image (Spans 1 column) */}
          <div className="col-span-1 h-[280px] relative group rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-white border-glow">
            <img 
              src="/images/about_products.png" 
              alt="Zenith Global Medical Diagnostics Products" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
            />
          </div>

          {/* Card 3: NMRA Regulatory Info */}
          <div className="col-span-1 h-[280px] p-6 bg-white border border-slate-200 rounded-xl bg-glass border-glow flex flex-col justify-between gap-4 text-left">
            <div className="flex flex-col gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-cyan-dim border border-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                <CheckCircle2 size={16} />
              </div>
              <h3 className="text-base font-semibold text-slate-900 font-display mt-2">
                NMRA Certified Sourcing
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 font-normal leading-relaxed">
                Zenith Global Pvt Ltd is registered under the National Medicines Regulatory Authority (NMRA) to import, distribute, and calibrate advanced diagnostics and clinical life-support equipment islandwide.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-550 font-semibold border-t border-slate-100 pt-3">
              <CheckCircle2 size={12} className="text-brand-mint shrink-0" />
              NMRA LICENSE REGISTERED
            </div>
          </div>

          {/* Card 4: Sri Lankan Team Image */}
          <div className="col-span-1 h-[280px] relative group rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-white border-glow">
            <img 
              src="/images/about_srilanka_team.png" 
              alt="Zenith Global Sri Lankan Biomedical Engineering Team" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
            />
          </div>

          {/* Card 5: SLA Support Info */}
          <div className="col-span-1 h-[280px] p-6 bg-white border border-slate-200 rounded-xl bg-glass border-glow flex flex-col justify-between gap-4 text-left">
            <div className="flex flex-col gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-cyan-dim border border-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                <CheckCircle2 size={16} />
              </div>
              <h3 className="text-base font-semibold text-slate-900 font-display mt-2">
                24/7 SLA Engineering Desk
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 font-normal leading-relaxed">
                Our Colombo-based biomedical team works closely with clinical practitioners in national tertiary care facilities to maximize equipment uptime, providing immediate responsive support.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-555 font-semibold border-t border-slate-100 pt-3">
              <CheckCircle2 size={12} className="text-brand-mint shrink-0" />
              COLOMBO SUPPORT HUB
            </div>
          </div>

        </div>
      </section>

      {/* 3. Dedicated Clinical Services Showcase */}
      <section className="bg-white border-y border-slate-200/80 py-24 relative overflow-hidden">
        <div className="absolute inset-0 medical-grid opacity-50 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h3 className="text-xs font-semibold tracking-widest text-brand-cyan uppercase font-mono mb-3">
              BIOMEDICAL ASSURANCES
            </h3>
            <h2 className="text-3xl font-display font-light text-slate-900 tracking-tight leading-tight">
              Comprehensive clinical setups backed by <br className="hidden sm:inline" />
              <span className="font-semibold text-brand-cyan text-glow-cyan">preventative service agreements</span>
            </h2>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Service 1 */}
            <motion.div 
              variants={fadeInUp}
              className="bg-slate-50/50 border border-slate-200 rounded-xl p-6 hover:shadow-md transition-all flex flex-col gap-4 text-left border-glow"
            >
              <div className="w-10 h-10 rounded-lg bg-brand-cyan-dim border border-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                <Cpu size={18} />
              </div>
              <h4 className="text-lg font-medium text-slate-900 font-display">
                Certified Machine Placement
              </h4>
              <p className="text-sm text-slate-700 font-normal leading-relaxed">
                Complete diagnostic imaging system calibration, operating room cold-light structures, and ICU bed installations verified by manufacturer standards.
              </p>
              <div className="flex items-center gap-1.5 text-xs font-mono text-slate-600 font-semibold mt-2">
                <CheckCircle2 size={12} className="text-brand-mint" />
                NMRA COMPLIANCE SECURED
              </div>
            </motion.div>

            {/* Service 2 */}
            <motion.div 
              variants={fadeInUp}
              className="bg-slate-50/50 border border-slate-200 rounded-xl p-6 hover:shadow-md transition-all flex flex-col gap-4 text-left border-glow"
            >
              <div className="w-10 h-10 rounded-lg bg-brand-cyan-dim border border-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                <Settings size={18} />
              </div>
              <h4 className="text-lg font-medium text-slate-900 font-display">
                24/7 SLA Technical Assurances
              </h4>
              <p className="text-sm text-slate-700 font-normal leading-relaxed">
                Structured preventive maintenance agreements, software updates, regular calibration, and priority engineer dispatch to secure 99.9% uptime.
              </p>
              <div className="flex items-center gap-1.5 text-xs font-mono text-slate-600 font-semibold mt-2">
                <CheckCircle2 size={12} className="text-brand-mint" />
                SPARE PARTS INCLUDED
              </div>
            </motion.div>

            {/* Service 3 */}
            <motion.div 
              variants={fadeInUp}
              className="bg-slate-50/50 border border-slate-200 rounded-xl p-6 hover:shadow-md transition-all flex flex-col gap-4 text-left border-glow"
            >
              <div className="w-10 h-10 rounded-lg bg-brand-cyan-dim border border-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                <ShieldCheck size={18} />
              </div>
              <h4 className="text-lg font-medium text-slate-900 font-display">
                Practitioner Training Wards
              </h4>
              <p className="text-sm text-slate-700 font-normal leading-relaxed">
                Interactive on-site tutorials, safety audits, application upgrades, and technical consultation protocols to build diagnostics confidence.
              </p>
              <div className="flex items-center gap-1.5 text-xs font-mono text-slate-600 font-semibold mt-2">
                <CheckCircle2 size={12} className="text-brand-mint" />
                CONTINUOUS EDC PROTOCOLS
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Client Onboarding Process Section (Placed after Services Showcase) */}
      <section className="bg-slate-50 border-b border-slate-200/80 py-24 relative overflow-hidden">
        <div className="absolute inset-0 medical-grid opacity-30 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h3 className="text-xs font-semibold tracking-widest text-brand-cyan uppercase font-mono mb-3">
              CLIENT COLLABORATION PIPELINE
            </h3>
            <h2 className="text-3xl font-display font-light text-slate-900 tracking-tight leading-tight">
              How we onboard new clients & <br />
              <span className="font-semibold text-brand-cyan text-glow-cyan">integrate systems of best fit</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal mt-3 max-w-xl mx-auto">
              Our structured 4-step onboarding pathway ensures clinical requirements, regulatory clearances, and certified maintenance SLA guidelines are meticulously aligned.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {[
              {
                step: "01",
                title: "Clinical Needs Consultation",
                desc: "We analyze your hospital layout, surgical throughput, and ward capacity to identify medical machines that fit your exact clinical and diagnostic requirements.",
                footer: "EQUIPMENT AUDIT"
              },
              {
                step: "02",
                title: "NMRA Licensing & Registry",
                desc: "We coordinate with Sri Lankan regulatory councils to manage imports, register certificates of registration, and ensure full local NMRA clearance compliance.",
                footer: "REGULATORY VERIFIED"
              },
              {
                step: "03",
                title: "Certified Setup & Calibration",
                desc: "Our manufacturer-certified biomedical engineers manage physical delivery, gantry alignment, cold-light installations, and strict accuracy calibration.",
                footer: "SYSTEM INTEGRATION"
              },
              {
                step: "04",
                title: "Active SLA Support & Training",
                desc: "We activate your annual preventative maintenance contract, provide on-site safety tutorials for practitioners, and establish a 24/7 technical hotline.",
                footer: "LIFETIME SERVICE SLA"
              }
            ].map((item, idx) => (
              <div 
                key={idx}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col gap-4 text-left relative group border-glow"
              >
                <span className="text-3xl font-bold font-mono text-brand-cyan/25 group-hover:text-brand-cyan/50 transition-colors">
                  {item.step}
                </span>
                <h4 className="text-base font-semibold text-slate-900 font-display">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-700 font-normal leading-relaxed flex-grow">
                  {item.desc}
                </p>
                <div className="text-[10px] font-mono font-bold tracking-widest text-slate-500 border-t border-slate-100 pt-3">
                  {item.footer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Equipment Showroom Showcase (With Real Machinery Visuals Redesigned) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="max-w-3xl mx-auto mb-16">
          <h3 className="text-xs font-semibold tracking-widest text-brand-cyan uppercase font-mono mb-3">
            CLINICAL MACHINERY PORTFOLIO
          </h3>
          <h2 className="text-3xl sm:text-4xl font-display font-light text-slate-900 tracking-tight mb-4">
            Showroom Showcase
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-xl mx-auto">
            Explore our state-of-the-art medical instruments, including diagnostic magnetic resonance imagers, modular vitals arrays, shadowless theater lamps, and linear CCU electric beds.
          </p>
        </div>

        {/* Visual Showcase Grid - Redesigned to Square aspect-square and tighter gaps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
          
          {/* Showcase Item 1: Scanners & Imagers */}
          <Link 
            href="/products" 
            className="relative group rounded-xl overflow-hidden border border-slate-200 aspect-square flex flex-col justify-end p-6 text-left bg-white shadow-sm hover:shadow-md transition-all border-glow focus-ring cursor-pointer"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-[1.03]" 
              style={{ backgroundImage: `url(${IMAGES.mriScanner})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10" />
            <div className="relative z-20">
              <h3 className="text-lg font-semibold text-white leading-tight">
                High-Field 3T MRI & 5D Ultrasounds
              </h3>
            </div>
          </Link>

          {/* Showcase Item 2: ICU & Patient Monitoring */}
          <Link 
            href="/products" 
            className="relative group rounded-xl overflow-hidden border border-slate-200 aspect-square flex flex-col justify-end p-6 text-left bg-white shadow-sm hover:shadow-md transition-all border-glow focus-ring cursor-pointer"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-[1.03]" 
              style={{ backgroundImage: `url(${IMAGES.patientMonitor})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10" />
            <div className="relative z-20">
              <h3 className="text-lg font-semibold text-white leading-tight">
                Patient Monitoring Grids & ECGs
              </h3>
            </div>
          </Link>

          {/* Showcase Item 3: Operating Theater Lamp */}
          <Link 
            href="/products" 
            className="relative group rounded-xl overflow-hidden border border-slate-200 aspect-square flex flex-col justify-end p-6 text-left bg-white shadow-sm hover:shadow-md transition-all border-glow focus-ring cursor-pointer"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-[1.03]" 
              style={{ backgroundImage: `url(${IMAGES.operatingRoom})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10" />
            <div className="relative z-20">
              <h3 className="text-lg font-semibold text-white leading-tight">
                Operating Shadowless Lighting
              </h3>
            </div>
          </Link>

          {/* Showcase Item 4: ICU Ward Beds */}
          <Link 
            href="/products" 
            className="relative group rounded-xl overflow-hidden border border-slate-200 aspect-square flex flex-col justify-end p-6 text-left bg-white shadow-sm hover:shadow-md transition-all border-glow focus-ring cursor-pointer"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-[1.03]" 
              style={{ backgroundImage: `url(${IMAGES.wardBed})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10" />
            <div className="relative z-20">
              <h3 className="text-lg font-semibold text-white leading-tight">
                ICU Motorized Electric Beds
              </h3>
            </div>
          </Link>

        </div>
      </section>

      {/* 5. NEW: Interactive Clinical FAQ Section */}
      <section className="bg-slate-50 border-y border-slate-200/80 py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          
          <div className="text-center mb-16">
            <h3 className="text-xs font-semibold tracking-widest text-brand-cyan uppercase font-mono mb-2 flex items-center justify-center gap-1.5">
              <HelpCircle size={14} />
              CLINICAL COMPLIANCE QUESTIONS
            </h3>
            <h2 className="text-3xl font-display font-light text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal mt-3 max-w-xl mx-auto">
              Answers regarding our certified import pipelines, warranty maintenance, SLA calibration compliance, and supplier requirements.
            </p>
          </div>

          <div className="flex flex-col gap-4 max-w-3xl mx-auto">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-5 text-left font-display font-medium text-slate-900 text-sm sm:text-base focus-ring focus:outline-none transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown 
                      size={18} 
                      className={`text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-brand-cyan" : ""
                      }`} 
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="p-5 pt-0 border-t border-slate-100 text-sm sm:text-base text-slate-700 font-normal leading-relaxed text-left bg-slate-50/30">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 6. Professional Floating SLA Partnership Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 md:p-12 relative overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-md">
          <div className="absolute inset-0 medical-grid opacity-30 pointer-events-none" />
          
          <div className="relative z-10 max-w-xl">
            <h3 className="text-xs font-semibold tracking-widest text-brand-cyan uppercase font-mono mb-2">
              SLA INTEGRATION INTAKE
            </h3>
            <h2 className="text-2xl md:text-3xl font-display font-light text-slate-900 tracking-tight mb-3">
              Secure your hospital’s equipment <br className="hidden md:inline" />
              <span className="font-semibold text-brand-cyan text-glow-cyan">uptime and calibration standards</span>
            </h2>
            <p className="text-sm text-slate-600 font-normal leading-relaxed">
              Connect with our biomedical service coordinators today to schedule on-site inspections, coordinate import licensing, or register system preventative contracts.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold tracking-widest text-white bg-brand-cyan rounded-md hover:bg-brand-cyan-hover btn-tactile focus-ring transition-colors shadow-md hover:shadow-lg"
            >
              CONNECT WITH US
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
