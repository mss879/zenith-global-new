"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Award, ShieldAlert, Cpu, Heart, Briefcase, Zap } from "lucide-react";

export default function AboutClient() {
  // Motion variations
  const fadeIn = {
    initial: { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.5, ease: "easeOut" }
  } as const;

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  } as const;

  const staggerItem = {
    initial: { opacity: 0, y: 15 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  } as const;

  return (
    <div className="relative min-h-screen pb-24">
      {/* Background medical grids */}
      <div className="absolute inset-0 medical-grid opacity-15 pointer-events-none" />
      <div className="absolute top-[10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-brand-cyan/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[30%] left-[-10%] w-[450px] h-[450px] rounded-full bg-brand-mint/5 blur-[120px] pointer-events-none" />

      {/* 1. Header Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan-dim border border-brand-cyan/20 mb-4"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
          <span className="text-[10px] font-mono tracking-widest text-brand-cyan uppercase font-semibold">
            CORPORATE PROFILE
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-display font-light tracking-tight text-slate-900"
        >
          About <span className="font-semibold text-brand-cyan text-glow-cyan">Zenith Global</span>
        </motion.h1>
      </section>

      {/* 2. Core Profile Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-8 bg-glass border-glow text-left flex flex-col gap-6"
          >
            <p className="text-sm sm:text-base text-slate-700 font-light leading-relaxed">
              Zenith Global is a certified specialist in the import and distribution of a wide variety of medical equipment for hospitals, clinics and primary care that integrate with many medical procedures and services offered by private and public health establishments.
            </p>
            <p className="text-sm sm:text-base text-slate-700 font-light leading-relaxed">
              Our extensive portfolio comprises diagnostic imagers, scanners, ECG machines, patient monitoring systems, medical lighting, operating theater products, radiography equipment and hospital furniture. The company takes pride in delivering products of innovative cutting edge technologies augmented by advanced design and application.
            </p>
            <p className="text-sm sm:text-base text-slate-700 font-light leading-relaxed">
              A dedicated team at Zenith equipped with knowledge and technical expertise deliver integrated solutions that build strong partnerships with strategic partners in the industry. We also strive for professional excellence and are committed to reliability and flexibility in all aspects of our business, backed by a robust logistics network to ensure optimal penetration of the market.
            </p>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-5 relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-cyan to-brand-mint rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500" />
            <div className="relative overflow-hidden rounded-xl border border-slate-200/80 bg-glass bg-white p-2">
              <img
                src="/images/clinical_showroom.jpg"
                alt="Zenith Global Medical Showroom"
                className="w-full h-auto object-cover rounded-lg transform transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="mt-3 px-2 pb-1 flex flex-col gap-0.5">
                <span className="text-xs font-mono tracking-wider text-brand-cyan uppercase font-semibold">
                  EXHIBITION SHOWROOM
                </span>
                <span className="text-sm font-medium text-slate-800">
                  Modern healthcare equipment display & diagnostic workspace.
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Vision & Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Vision card */}
          <motion.div
            {...fadeIn}
            className="bg-white border border-slate-200 rounded-xl p-8 bg-glass border-glow text-left flex flex-col gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-brand-mint/10 border border-brand-mint/20 flex items-center justify-center text-brand-mint">
              <Award size={20} />
            </div>
            <h2 className="text-2xl font-display font-semibold text-slate-900 tracking-tight">
              Our Vision
            </h2>
            <p className="text-sm text-slate-700 font-normal leading-relaxed">
              Is to empower users with advanced, reliable and inspirational medical equipment that promotes better solutions and diagnostics.
            </p>
          </motion.div>

          {/* Mission card */}
          <motion.div
            {...fadeIn}
            className="bg-white border border-slate-200 rounded-xl p-8 bg-glass border-glow text-left flex flex-col gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-brand-cyan-dim border border-brand-cyan/20 flex items-center justify-center text-brand-cyan">
              <Cpu size={20} />
            </div>
            <h2 className="text-2xl font-display font-semibold text-slate-900 tracking-tight">
              Our Mission
            </h2>
            <p className="text-sm text-slate-700 font-normal leading-relaxed">
              To improve patient outcomes and value-based healthcare by providing innovative medical devices that deliver leading-edge treatment solutions.
            </p>
          </motion.div>
        </div>

        {/* Mission Supporting Pillars */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="bg-slate-50/50 border border-slate-200 rounded-xl p-8 bg-glass"
        >
          <h3 className="text-xs font-semibold tracking-widest text-slate-500 uppercase font-mono mb-8 text-center">
            SUPPORTING STRATEGIC PRINCIPLES
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Supporting diagnostic confidence across procedures",
              "Providing outstanding customer satisfaction through solutions of best fit",
              "Offer skilled, flexible and reliable service with high-integrity uptime",
              "Be a socially responsible and ethical leader in the medical industry"
            ].map((pillar, idx) => (
              <motion.div
                key={idx}
                variants={staggerItem}
                className="flex items-start gap-3 text-left"
              >
                <CheckCircle2 size={16} className="text-brand-cyan shrink-0 mt-0.5" />
                <p className="text-sm text-slate-700 font-normal leading-relaxed">
                  {pillar}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 4. Supplier Community Section */}
      <section id="supplier" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-28 relative z-10">
        <motion.div
          {...fadeIn}
          className="bg-white border border-slate-200 rounded-xl p-8 md:p-12 bg-glass border-glow text-left flex flex-col lg:flex-row gap-8 items-center"
        >
          <div className="flex flex-col gap-4 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-brand-mint uppercase font-semibold">
              <Heart size={12} className="text-brand-mint" />
              SUPPLIER COMMUNITY
            </div>
            <h2 className="text-3xl font-display font-light text-slate-900 tracking-tight leading-tight">
              Marketing Team & <span className="font-semibold text-brand-mint text-glow-mint">Clinical Touchpoints</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
              Our marketing teams are encouraged to develop qualities that make their every encounter with customers and other stakeholders a positive and successful one.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full lg:max-w-md font-mono text-xs sm:text-sm">
            {[
              "Modesty & Listening",
              "Observational Skills",
              "Innovative Creativity",
              "Adaptability & Focus",
              "Sense of Responsibility",
              "Continuous Learning"
            ].map((quality, idx) => (
              <div
                key={idx}
                className="bg-slate-50/60 border border-slate-200/60 rounded-lg p-3 flex items-center gap-2 border-glow"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-brand-mint" />
                <span className="text-slate-700 font-normal">{quality}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 5. Technical Service Section */}
      <section id="technical" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-28 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h3 className="text-xs font-semibold tracking-widest text-brand-cyan uppercase font-mono mb-3">
            AFTER-SALES SERVICE
          </h3>
          <h2 className="text-3xl sm:text-4xl font-display font-light text-slate-900 tracking-tight">
            Certified technical assistance & support
          </h2>
          <p className="text-sm sm:text-base text-slate-700 font-normal mt-3 leading-relaxed">
            As a certified distributor, we offer full after-sales service and technical assistance for all medical devices and equipment we represent. Technical support is a key pillar of our business integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Stack of Services */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {[
              {
                title: "Product Installations",
                desc: "Complete hardware calibration, on-site setup, diagnostic verification, and software upgrades matching manufacturer specs.",
                icon: Cpu
              },
              {
                title: "Service Agreements",
                desc: "Structured preventative maintenance agreements, clinical audits, and warranty compliance to eliminate hospital uptime risk.",
                icon: Briefcase
              },
              {
                title: "Technical Support",
                desc: "On-site machine services, consults, clinical training programs, and immediate response to customer complaints.",
                icon: Zap
              }
            ].map((serv, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white border border-slate-200 rounded-xl p-5 bg-glass border-glow flex items-start gap-4 text-left group hover:border-brand-cyan/40 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-cyan-dim border border-brand-cyan/20 flex items-center justify-center text-brand-cyan shrink-0 transition-colors duration-300 group-hover:bg-brand-cyan/20">
                  <serv.icon size={18} />
                </div>
                <div>
                  <h3 className="text-base font-medium font-display text-slate-800 mb-1">{serv.title}</h3>
                  <p className="text-sm text-slate-700 font-normal leading-relaxed">{serv.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Technical Assistance Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-mint to-brand-cyan rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500" />
            <div className="relative overflow-hidden rounded-xl border border-slate-200/80 bg-glass bg-white p-2">
              <img
                src="/images/biomedical_training.jpg"
                alt="Biomedical Engineering Calibration"
                className="w-full h-auto object-cover rounded-lg transform transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="mt-3 px-2 pb-1 flex flex-col gap-0.5">
                <span className="text-xs font-mono tracking-wider text-brand-mint uppercase font-semibold">
                  BIOMEDICAL CALIBRATION & TRAINING
                </span>
                <span className="text-sm font-medium text-slate-800">
                  Precision validation and calibration matching strict ISO 13485 standards.
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Business Development Section */}
      <section id="business" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          {...fadeIn}
          className="bg-white border border-slate-200 rounded-2xl p-8 md:p-12 relative overflow-hidden bg-glass border-glow text-left flex flex-col lg:flex-row gap-8 items-center"
        >
          <div className="absolute inset-0 medical-grid opacity-10 pointer-events-none" />
          
          <div className="relative z-10 flex flex-col gap-4 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-brand-cyan uppercase font-semibold">
              <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
              BUSINESS DEVELOPMENT
            </div>
            <h2 className="text-3xl font-display font-light text-slate-900 tracking-tight leading-tight">
              Sri Lankan Market <span className="font-semibold text-brand-cyan text-glow-cyan">Expertise</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
              As active participants in the medical equipment industry in Sri Lanka, we are equipped with an in-depth understanding and expert knowledge which is our competitive advantage.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:max-w-md text-sm font-normal text-slate-700">
            <div className="bg-slate-50/60 border border-slate-200 rounded-lg p-5 border-glow">
              <h4 className="font-semibold font-mono text-xs sm:text-sm text-brand-cyan mb-2">REGULATORY INTEGRITY</h4>
              <p className="leading-relaxed text-slate-700 text-sm font-normal">
                We maintain strong professional relationships with customers and regulatory authorities to ensure that all local requirements are met.
              </p>
            </div>
            <div className="bg-slate-50/60 border border-slate-200 rounded-lg p-5 border-glow">
              <h4 className="font-semibold font-mono text-xs sm:text-sm text-brand-cyan mb-2">LOGISTICS NETWORK</h4>
              <p className="leading-relaxed text-slate-700 text-sm font-normal">
                An experienced sales force supported by a robust logistics network guarantees optimal marketing and distribution countrywide.
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
