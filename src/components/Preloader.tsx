"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Preload critical hero images in the background during preloader playback
  useEffect(() => {
    const imagesToPreload = [
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80",
      "/images/hero_robotic_surgery.png",
      "/images/hero_ct_scanner.png",
      "/images/hero_icu_telemetry.png",
    ];
    imagesToPreload.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Trigger GSAP timeline on mount
  useEffect(() => {
    // Lock scrolling during the intro graphics sequences
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Release scroll lock and hide preloader DOM
          document.body.style.overflow = "";
          if (containerRef.current) {
            containerRef.current.style.display = "none";
          }
        }
      });

      // 1. Initial State Configurations
      gsap.set(".scanline", { yPercent: -120, opacity: 0 });
      gsap.set(".tech-core", { scale: 0.5, opacity: 0 });
      gsap.set(".brand-title-word", { y: 30, opacity: 0, filter: "blur(6px)" });
      gsap.set(".brand-subtitle", { opacity: 0, y: 15 });
      
      // Space L-brackets outwards to slide in like autofocus lock
      gsap.set(".bracket-tl", { x: -45, y: -45, opacity: 0 });
      gsap.set(".bracket-tr", { x: 45, y: -45, opacity: 0 });
      gsap.set(".bracket-bl", { x: -45, y: 45, opacity: 0 });
      gsap.set(".bracket-br", { x: 45, y: 45, opacity: 0 });
      
      // ECG Heartbeat dash setup
      gsap.set(".ecg-path", { strokeDashoffset: 400, strokeDasharray: 400 });

      // Set up infinite animations
      gsap.to(".glow-pulse", {
        scale: 1.15,
        opacity: 0.45,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".ring-clockwise", {
        rotation: 360,
        duration: 10,
        repeat: -1,
        ease: "none"
      });

      gsap.to(".ring-counter", {
        rotation: -360,
        duration: 12,
        repeat: -1,
        ease: "none"
      });

      // 2. Timeline Motion Sequence
      tl
        // Snap the tracking corner brackets inward with spring ease
        .to([".bracket-tl", ".bracket-tr", ".bracket-bl", ".bracket-br"], {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "back.out(1.8)"
        })
        
        // Ignite Concentric Rings and scale in
        .to(".tech-core", {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out"
        }, "-=0.4")

        // ECG heart monitor trace sweeps across
        .to(".ecg-path", {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: "power2.out"
        }, "-=0.5")

        // Cyan holographic laser bar sweeps down scanning the elements
        .fromTo(".scanline",
          { yPercent: -120, opacity: 0 },
          { yPercent: 120, opacity: 0.7, duration: 1.2, ease: "power2.inOut" },
          "-=1.0"
        )
        .to(".scanline", { opacity: 0, duration: 0.2 }, "-=0.1")

        // Corporate branding text slide-in and blur resolution
        .to(".brand-title-word", {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out"
        }, "-=0.8")

        // Monospace subtitle unlocks and letters expand letter spacing
        .fromTo(".brand-subtitle",
          { opacity: 0, y: 10, letterSpacing: "0.2em" },
          { opacity: 1, y: 0, letterSpacing: "0.4em", duration: 0.8, ease: "power3.out" },
          "-=0.4"
        )

        // Hold composition visual peak
        .to({}, { duration: 0.5 })

        // Splitting curtains & centerpiece vaporizes
        .to(".center-mark", {
          scale: 1.15,
          opacity: 0,
          filter: "blur(20px)",
          duration: 0.6,
          ease: "power3.in"
        })
        .to(".left-curtain", {
          xPercent: -100,
          duration: 0.8,
          ease: "power4.inOut"
        }, "-=0.4")
        .to(".right-curtain", {
          xPercent: 100,
          duration: 0.8,
          ease: "power4.inOut"
        }, "<")
        .to(containerRef.current, {
          opacity: 0,
          duration: 0.4,
          ease: "power2.out"
        }, "-=0.4");

    }, containerRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden pointer-events-none"
    >
      {/* High-tech splitting slate-950 curtains - visible instantly in SSR */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-slate-950 border-r border-slate-900/60 pointer-events-auto left-curtain">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] opacity-10" />
      </div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-950 border-l border-slate-900/60 pointer-events-auto right-curtain">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] opacity-10" />
      </div>

      {/* Cinematic Centerpiece Motion Graphics Container */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 center-mark">
        
        {/* Core Calibration Graphics Scope */}
        <div className="relative w-[180px] h-[180px] flex items-center justify-center">
          {/* Top-Left Bracket (positioned outward initially via tailwind) */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-brand-cyan/80 bracket-tl rounded-tl-sm opacity-0 -translate-x-8 -translate-y-8" />
          {/* Top-Right Bracket */}
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-brand-cyan/80 bracket-tr rounded-tr-sm opacity-0 translate-x-8 -translate-y-8" />
          {/* Bottom-Left Bracket */}
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-brand-cyan/80 bracket-bl rounded-bl-sm opacity-0 -translate-x-8 translate-y-8" />
          {/* Bottom-Right Bracket */}
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-brand-cyan/80 bracket-br rounded-br-sm opacity-0 translate-x-8 translate-y-8" />

          {/* Central concentric tech rings */}
          <div className="tech-core absolute flex items-center justify-center w-[140px] h-[140px] opacity-0 scale-50">
            {/* Soft cyan center glow pulse */}
            <div className="absolute w-[110px] h-[110px] rounded-full bg-brand-cyan/10 blur-xl glow-pulse opacity-40" />

            <svg width="140" height="140" viewBox="0 0 140 140" className="absolute z-10 text-brand-cyan">
              {/* Concentric Clockwise Dotted Ring */}
              <circle
                cx="70"
                cy="70"
                r="60"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 8"
                fill="none"
                className="ring-clockwise opacity-40"
              />
              {/* Concentric Counter-Clockwise Dash-Tick Ring */}
              <circle
                cx="70"
                cy="70"
                r="44"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="14 6 4 6"
                fill="none"
                className="ring-counter opacity-60"
              />
              {/* Micro internal reference dots */}
              <circle
                cx="70"
                cy="70"
                r="28"
                stroke="currentColor"
                strokeWidth="0.8"
                strokeDasharray="2 2"
                fill="none"
                className="opacity-30"
              />

              {/* Precise crosshair grid metrics */}
              <line x1="70" y1="5" x2="70" y2="15" stroke="currentColor" strokeWidth="1.5" className="opacity-70" />
              <line x1="70" y1="125" x2="70" y2="135" stroke="currentColor" strokeWidth="1.5" className="opacity-70" />
              <line x1="5" y1="70" x2="15" y2="70" stroke="currentColor" strokeWidth="1.5" className="opacity-70" />
              <line x1="125" y1="70" x2="135" y2="70" stroke="currentColor" strokeWidth="1.5" className="opacity-70" />
            </svg>

            {/* Cardiac pulse ECG trace */}
            <svg width="120" height="50" viewBox="0 0 120 50" className="absolute z-20 text-brand-mint">
              <path
                d="M 0,25 L 35,25 L 43,8 L 47,42 L 53,25 L 60,25 L 64,18 L 68,25 L 120,25"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="400"
                strokeDashoffset="400"
                className="ecg-path drop-shadow-[0_0_4px_#0d9488]"
              />
            </svg>
          </div>

          {/* Cyan holographic scanner laser line */}
          <div className="absolute w-[160px] h-[2px] bg-gradient-to-r from-transparent via-brand-cyan to-transparent shadow-[0_0_12px_#0284c7] scanline pointer-events-none opacity-0" />
        </div>

        {/* Corporate branding text group */}
        <div className="flex flex-col gap-2 mt-6 overflow-hidden">
          <h1 className="text-3xl sm:text-4xl font-display font-light text-slate-100 tracking-[0.2em] uppercase">
            <span className="brand-title-word inline-block mr-3 opacity-0 translate-y-6 blur-md">ZENITH</span>
            <span className="brand-title-word inline-block text-brand-cyan text-glow-cyan font-semibold opacity-0 translate-y-6 blur-md">GLOBAL</span>
          </h1>
          <span className="brand-subtitle text-[10px] font-mono tracking-[0.4em] text-slate-400 uppercase font-medium opacity-0 translate-y-4">
            INSPIRATIONAL MEDICAL MACHINES
          </span>
        </div>

      </div>
    </div>
  );
}
