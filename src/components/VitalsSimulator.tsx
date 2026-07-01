"use client";

import { useEffect, useRef, useState } from "react";

export default function VitalsSimulator() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [bpm, setBpm] = useState(72);
  const [spo2, setSpo2] = useState(98);
  const [status, setStatus] = useState("NORMAL");

  // Keep track of parameters for dynamic changes
  useEffect(() => {
    const interval = setInterval(() => {
      // Small healthy fluctuations
      setBpm(prev => {
        const delta = Math.random() > 0.5 ? 1 : -1;
        const next = prev + delta;
        return next >= 68 && next <= 78 ? next : prev;
      });
      setSpo2(prev => {
        if (Math.random() > 0.85) {
          const delta = Math.random() > 0.5 ? 1 : -1;
          const next = prev + delta;
          return next >= 97 && next <= 100 ? next : prev;
        }
        return prev;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    // Handle resizing
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Wave variables
    let x = 0;
    const speed = 2.5; // Pixels per frame
    const points: { x: number; y1: number; y2: number }[] = [];
    const maxPoints = Math.ceil(width / speed);

    // ECG wave timing configuration
    let sampleCounter = 0;

    const draw = () => {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, width, height);

      // Draw subtle background medical grid lines
      ctx.strokeStyle = "rgba(28, 38, 56, 0.25)";
      ctx.lineWidth = 1;
      const gridSize = 20;

      for (let i = 0; i < width; i += gridSize) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, height);
        ctx.stroke();
      }
      for (let j = 0; j < height; j += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(width, j);
        ctx.stroke();
      }

      // Calculate new point
      const yCenter1 = height * 0.35; // ECG wave baseline
      const yCenter2 = height * 0.70; // SpO2 wave baseline

      let ecgValue = 0;
      let spo2Value = 0;

      // 1. ECG Signal Generation (P-Q-R-S-T wave model)
      const ecgCycle = 60; // Frame length of one heartbeat cycle (~0.8s at 75fps)
      const cyclePos = sampleCounter % ecgCycle;

      if (cyclePos >= 0 && cyclePos < 5) {
        // Flat baseline
        ecgValue = 0;
      } else if (cyclePos >= 5 && cyclePos < 10) {
        // P Wave (small hump)
        const t = (cyclePos - 5) / 5;
        ecgValue = Math.sin(t * Math.PI) * -12;
      } else if (cyclePos >= 10 && cyclePos < 13) {
        // PR segment (flat)
        ecgValue = 0;
      } else if (cyclePos >= 13 && cyclePos < 15) {
        // Q Wave (small dip)
        ecgValue = 8;
      } else if (cyclePos >= 15 && cyclePos < 18) {
        // R Spike (huge upward peak)
        const t = (cyclePos - 15) / 3;
        ecgValue = -65 * t;
      } else if (cyclePos >= 18 && cyclePos < 21) {
        // S Spike (huge downward dip)
        const t = (cyclePos - 18) / 3;
        ecgValue = -65 + 95 * t;
      } else if (cyclePos >= 21 && cyclePos < 23) {
        // S return to baseline
        const t = (cyclePos - 21) / 2;
        ecgValue = 30 - 30 * t;
      } else if (cyclePos >= 23 && cyclePos < 30) {
        // ST segment (flat)
        ecgValue = 0;
      } else if (cyclePos >= 30 && cyclePos < 38) {
        // T Wave (medium hump)
        const t = (cyclePos - 30) / 8;
        ecgValue = Math.sin(t * Math.PI) * -20;
      } else {
        // U Wave / Flat baseline
        ecgValue = 0;
      }

      // Add a tiny bit of clinical random noise
      ecgValue += (Math.random() - 0.5) * 1.5;

      // 2. SpO2 Wave Generation (Plethysmograph volume wave)
      const spo2Cycle = 60;
      const sPos = sampleCounter % spo2Cycle;
      // Smooth sinusoidal rising and dicrotic notch
      const angle = (sPos / spo2Cycle) * Math.PI * 2;
      if (sPos < 35) {
        // Smooth ascent
        spo2Value = Math.sin(angle) * -25;
      } else if (sPos >= 35 && sPos < 43) {
        // Dicrotic notch dip and mini-hump
        const notchAngle = ((sPos - 35) / 8) * Math.PI;
        spo2Value = -25 * Math.sin((35 / spo2Cycle) * Math.PI * 2) + Math.sin(notchAngle) * 5;
      } else {
        // Decelerating return
        const t = (sPos - 43) / 17;
        spo2Value = -20 * (1 - t) + (Math.random() - 0.5) * 0.5;
      }

      // Push to arrays
      points.push({
        x: x,
        y1: yCenter1 + ecgValue,
        y2: yCenter2 + spo2Value
      });

      // Shift x coordinates to keep line trailing
      if (points.length > maxPoints) {
        points.shift();
      }

      // Render the ECG Wave (Clinical Green)
      ctx.shadowBlur = 4;
      ctx.shadowColor = "#10b981";
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 2.5;
      ctx.beginPath();

      for (let k = 0; k < points.length; k++) {
        // Draw trailing fade effect using index ratio
        const opacity = k / points.length;
        ctx.strokeStyle = `rgba(16, 185, 129, ${opacity})`;
        ctx.shadowColor = `rgba(16, 185, 129, ${opacity * 0.4})`;
        
        const pt = points[k];
        const currentX = (k * speed);
        
        if (k === 0) {
          ctx.moveTo(currentX, pt.y1);
        } else {
          ctx.lineTo(currentX, pt.y1);
        }
      }
      ctx.stroke();

      // Render the SpO2 Wave (Clinical Cyan/Blue)
      ctx.shadowBlur = 4;
      ctx.shadowColor = "#00e5ff";
      ctx.strokeStyle = "#00e5ff";
      ctx.lineWidth = 2;
      ctx.beginPath();

      for (let k = 0; k < points.length; k++) {
        const opacity = k / points.length;
        ctx.strokeStyle = `rgba(0, 229, 255, ${opacity})`;
        ctx.shadowColor = `rgba(0, 229, 255, ${opacity * 0.4})`;
        
        const pt = points[k];
        const currentX = (k * speed);
        
        if (k === 0) {
          ctx.moveTo(currentX, pt.y2);
        } else {
          ctx.lineTo(currentX, pt.y2);
        }
      }
      ctx.stroke();

      // Add sweep laser point at the head of the wave
      if (points.length > 0) {
        const headX = (points.length - 1) * speed;
        const headECG = points[points.length - 1];

        // Draw glowing scanner dot
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#10b981";
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(headX, headECG.y1, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowColor = "#00e5ff";
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(headX, headECG.y2, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.shadowBlur = 0; // Reset shadow effects

      sampleCounter++;
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Extra vital parameters
  const [respRate, setRespRate] = useState(16);
  useEffect(() => {
    const rrInterval = setInterval(() => {
      setRespRate(prev => {
        const delta = Math.random() > 0.5 ? 1 : -1;
        const next = prev + delta;
        return next >= 14 && next <= 18 ? next : prev;
      });
    }, 5000);
    return () => clearInterval(rrInterval);
  }, []);

  return (
    <div className="w-full bg-slate-200 border-4 border-slate-300 rounded-2xl p-5 sm:p-6 shadow-2xl overflow-hidden relative select-none">
      
      {/* Physical Chassis Bezel Elements */}
      <div className="absolute top-3 left-6 flex items-center gap-2 z-20">
        <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan shadow-[0_0_8px_#0284c7]" />
        <span className="text-[8px] font-mono text-slate-600 font-bold uppercase tracking-widest">
          ZENITH MEDICAL SYSTEMS • CLASS II
        </span>
      </div>

      <div className="absolute top-3 right-6 flex items-center gap-1.5 z-20">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
        <span className="text-[8px] font-mono text-slate-600 font-bold uppercase tracking-widest">TELEMETRY SYSTEM ACTIVE</span>
      </div>

      {/* Main CRT Screen Outer Framing */}
      <div className="bg-slate-900 border-[8px] border-slate-800 rounded-xl p-4 shadow-[0_0_25px_rgba(0,0,0,0.9)_inset] relative">
        
        {/* On-screen Clinical Patient Header Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 justify-between items-center mb-3 pb-2.5 border-b border-slate-800/80 text-[9px] tracking-wider text-slate-400 font-mono">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-brand-cyan font-bold">PT: SHENAL DE SILVA</span>
            <span className="text-slate-500">ID: #Z-4029</span>
            <span className="text-slate-500">WARD: ICU BED 4B</span>
            <span className="text-slate-500">DEPT: CARDIOTHORACIC</span>
          </div>
          <div className="text-right flex items-center justify-end gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-emerald-400 font-bold uppercase tracking-widest text-[8px]">ECG: NORMAL SINUS RHYTHM</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Canvas Waveforms */}
          <div className="lg:col-span-3 h-48 lg:h-56 relative bg-slate-950 rounded-lg overflow-hidden border border-slate-950 shadow-[inset_0_0_15px_rgba(0,0,0,0.95)]">
            <canvas ref={canvasRef} className="w-full h-full block" />
            <div className="absolute top-2.5 left-3 text-[8px] text-emerald-400/70 font-mono uppercase tracking-widest">CH1: ECG LEAD II (X1.0)</div>
            <div className="absolute bottom-2.5 left-3 text-[8px] text-brand-cyan/70 font-mono uppercase tracking-widest">CH2: PLETHYSMOGRAPH (SPO2)</div>
          </div>

          {/* Vitals Telemetry Columns */}
          <div className="flex lg:flex-col gap-2 justify-between lg:justify-start font-mono">
            {/* Heart Rate Box (Green) */}
            <div className="flex-1 bg-slate-950 border border-slate-850 rounded-lg p-2.5 flex flex-col justify-between h-[68px] lg:h-[72px] hover:border-emerald-500/20 transition-colors">
              <div className="flex items-center justify-between text-[8px] tracking-wider text-emerald-400 font-bold">
                <span>HR (BPM)</span>
                <span className="text-[7px] text-slate-500 font-normal">ALARM: 50-120</span>
              </div>
              <div className="flex items-baseline justify-between leading-none mt-1">
                <span className="text-2xl lg:text-3xl font-semibold text-emerald-400 text-shadow-[0_0_6px_rgba(16,185,129,0.3)]">{bpm}</span>
                <span className="text-[7px] text-slate-600 font-light">NORMAL</span>
              </div>
            </div>

            {/* SpO2 Oxygen Box (Cyan) */}
            <div className="flex-1 bg-slate-950 border border-slate-850 rounded-lg p-2.5 flex flex-col justify-between h-[68px] lg:h-[72px] hover:border-brand-cyan/20 transition-colors">
              <div className="flex items-center justify-between text-[8px] tracking-wider text-brand-cyan font-bold">
                <span>SPO2 (%)</span>
                <span className="text-[7px] text-slate-500 font-normal">ALARM: 90-100</span>
              </div>
              <div className="flex items-baseline justify-between leading-none mt-1">
                <span className="text-2xl lg:text-3xl font-semibold text-brand-cyan text-shadow-[0_0_6px_rgba(2,132,199,0.3)]">{spo2}</span>
                <span className="text-[7px] text-slate-600 font-light">SATURATED</span>
              </div>
            </div>

            {/* Breathing rate Box (Yellow) */}
            <div className="flex-1 bg-slate-950 border border-slate-850 rounded-lg p-2.5 flex flex-col justify-between h-[68px] lg:h-[72px] hover:border-amber-500/20 transition-colors">
              <div className="flex items-center justify-between text-[8px] tracking-wider text-amber-500 font-bold">
                <span>RESP (RPM)</span>
                <span className="text-[7px] text-slate-500 font-normal">ALARM: 10-25</span>
              </div>
              <div className="flex items-baseline justify-between leading-none mt-1">
                <span className="text-2xl lg:text-3xl font-semibold text-amber-500 text-shadow-[0_0_6px_rgba(245,158,11,0.3)]">{respRate}</span>
                <span className="text-[7px] text-slate-600 font-light">VENTILATING</span>
              </div>
            </div>
          </div>
        </div>

        {/* On-screen diagnostic drawer setup panel */}
        <div className="mt-3 pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-[8px] font-mono text-slate-400">
          <div className="flex gap-1">
            <span className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700/60 text-slate-300">SENSITIVITY: HIGH</span>
            <span className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700/60 text-slate-300">NOISE FILTER: ON</span>
            <span className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700/60 text-slate-300">SWEEP SPEED: 25mm/s</span>
          </div>
          <div className="text-slate-500 font-bold">
            MODEL: ZENITH VITALITY M-80
          </div>
        </div>

      </div>

      {/* Tactile Control Panel Bezel (Physical medical grade buttons) */}
      <div className="mt-4 pt-3 border-t border-slate-300 flex flex-wrap items-center justify-between gap-4">
        
        {/* Soft Tactile Simulator Function Keys */}
        <div className="flex flex-wrap gap-2 text-[8px] font-mono font-bold tracking-wider">
          <button className="px-3 py-1.5 rounded bg-slate-300 text-slate-700 border-b-2 border-slate-400 hover:bg-slate-350 transition-colors shadow-sm uppercase">
            ECG SELECT
          </button>
          <button className="px-3 py-1.5 rounded bg-slate-300 text-slate-700 border-b-2 border-slate-400 hover:bg-slate-350 transition-colors shadow-sm uppercase">
            PLETH CH
          </button>
          <button className="px-3 py-1.5 rounded bg-slate-300 text-slate-700 border-b-2 border-slate-400 hover:bg-slate-350 transition-colors shadow-sm uppercase">
            SYS SETUP
          </button>
          <button className="px-3 py-1.5 rounded bg-slate-300 text-slate-700 border-b-2 border-slate-400 hover:bg-slate-350 transition-colors shadow-sm uppercase">
            ALARM LIMITS
          </button>
          <button className="px-3 py-1.5 rounded bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/30 border-b-2 hover:bg-brand-cyan/30 transition-colors shadow-sm uppercase">
            CALIBRATE
          </button>
        </div>

        {/* Dial & Hardware Status Bezel Control Keys */}
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-slate-350 border-2 border-slate-400 flex items-center justify-center shadow-inner relative cursor-pointer active:rotate-12 transition-transform duration-200">
              <div className="w-1 h-3 bg-slate-600 rounded-full absolute top-0.5" />
            </div>
            <span className="text-[6px] font-mono font-bold text-slate-500 uppercase mt-1">VOL / dial</span>
          </div>

          <div className="flex flex-col items-center">
            <button className="w-6 h-6 rounded-full bg-emerald-500 hover:bg-emerald-600 border border-emerald-400 flex items-center justify-center shadow-md cursor-pointer active:scale-95 transition-transform">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
            </button>
            <span className="text-[6px] font-mono font-bold text-slate-500 uppercase mt-1">POWER</span>
          </div>
        </div>

      </div>

      <div className="absolute bottom-2.5 right-6 z-20 text-[7px] font-mono text-slate-500 font-bold tracking-widest uppercase">
        Designed by ARC AI
      </div>

    </div>
  );
}

