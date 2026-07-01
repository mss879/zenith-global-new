export interface Product {
  id: string;
  name: string;
  category: string;
  shortDesc: string;
  longDesc: string;
  specs: { [key: string]: string };
  features: string[];
  applications: string[];
  imageUrl: string;
  techLevel: string; // e.g. "Futuristic", "Leading-edge", "Innovative"
}

export const PRODUCTS: Product[] = [
  {
    id: "zenith-mri-3000",
    name: "Zenith Spectrum 3T MRI",
    category: "Diagnostic Imagers & Scanners",
    shortDesc: "High-definition 3-Tesla magnetic resonance imaging scanner with AI-driven diagnostic optimization.",
    longDesc: "The Zenith Spectrum 3T represents the cutting-edge of medical imaging technology. Engineered to maximize clinical diagnostic confidence, it uses proprietary deep-learning reconstruction algorithms to capture crystalline images at double the speed of traditional scanners, drastically enhancing patient comfort.",
    specs: {
      "Field Strength": "3.0 Tesla Active Shielded",
      "Bore Diameter": "70 cm Wide Bore",
      "Gradient Strength": "45 mT/m @ 200 T/m/s",
      "Reconstruction Engine": "Zenith AI-DeepSense v2.1",
      "Power consumption": "Reduced by 28% compared to standard models"
    },
    features: [
      "AI-DeepSense Image Reconstruction reduces noise by 45%",
      "WhisperQuiet acoustic attenuation (up to 97% sound reduction)",
      "Ultra-wide bore design reduces patient claustrophobia",
      "ExpressFlow seamless coil docking system"
    ],
    applications: [
      "Advanced Neuro-imaging",
      "Whole-body oncology tracking",
      "High-precision musculoskeletal imaging",
      "Fetal and pediatric diagnostics"
    ],
    imageUrl: "/images/products/spectrum_3t_mri.png",
    techLevel: "Futuristic"
  },
  {
    id: "zenith-scan-ultrasound",
    name: "Aura Precision 5D Ultrasound System",
    category: "Diagnostic Imagers & Scanners",
    shortDesc: "Premium point-of-care 5D ultrasound system with multi-beam holographic imaging.",
    longDesc: "A masterclass in ergonomic clinical utility, the Aura Precision 5D delivers holographic-depth ultrasound images. With active matrix transducer technologies and real-time hemodynamic tracking, it supports practitioners in identifying micro-vascular flow anomalies with absolute certainty.",
    specs: {
      "Display System": "23.8-inch OLED Curved Console",
      "Transducer Channels": "256 Active Elements",
      "Frequency Range": "1.2 MHz - 18 MHz",
      "Holographic Rendering": "Zenith 5D HyperView Renderer",
      "Battery Life": "4 hours active operation"
    },
    features: [
      "Holographic 5D rendering for outstanding tissue volume diagnostics",
      "AI Smart-OB automated biometric measurement scoring",
      "Single-crystal active cooling probe technology",
      "Instant boot-from-sleep in 3.5 seconds for emergency clinical use"
    ],
    applications: [
      "Obstetrics & Gynecology",
      "Cardiovascular hemodynamics",
      "Emergency triage diagnostics",
      "Pediatric organ mapping"
    ],
    imageUrl: "/images/products/aura_5d_ultrasound.png",
    techLevel: "Leading-edge"
  },
  {
    id: "zenith-ecg-pro",
    name: "Zenith CardioTrace 12 Channel ECG",
    category: "ECG & Vitals Monitors",
    shortDesc: "High-fidelity digital 12-channel electrocardiograph with dynamic rhythm analysis.",
    longDesc: "The CardioTrace 12 brings laboratory-grade electrocardiography to any clinic or ward. Equipped with an advanced signal noise filter and a crisp 10.1-inch color capacitive touchscreen, it renders beautiful real-time rhythm waves and generates auto-interpretative reports with high accuracy.",
    specs: {
      "Leads": "Standard 12-lead simultaneous acquisition",
      "Screen": "10.1-inch Multi-touch capacitive screen",
      "Frequency Response": "0.05Hz to 250Hz",
      "A/D Converter": "24-bit high-resolution processor",
      "Data Transfer": "Wi-Fi, Bluetooth, HL7 Integration"
    },
    features: [
      "Clinical interpretation engine calibrated to global cardiology standards",
      "Patented baseline drift filtering for crystalline waveforms",
      "Seamless integration with hospital EHR networks via HL7",
      "Lightweight dynamic build with built-in thermal array printer"
    ],
    applications: [
      "Comprehensive cardiac screening",
      "Emergency room vitals triage",
      "Stress-test ECG telemetry integration",
      "Post-operative recovery monitoring"
    ],
    imageUrl: "/images/products/cardiotrace_12ch_ecg.png",
    techLevel: "Innovative"
  },
  {
    id: "zenith-guardian-monitor",
    name: "Guardian Omni Patient Monitor",
    category: "ECG & Vitals Monitors",
    shortDesc: "Modular patient monitoring system with dynamic alarm safety algorithms.",
    longDesc: "Capable of tracking up to 16 vital metrics simultaneously, the Guardian Omni is the core of modern intensive care beds. Its proprietary smart-alarm technology cross-references vital metrics (like SpO2 and heart rate) to reduce false alarm fatigue for nursing staff while providing instant emergency alerts.",
    specs: {
      "Display Size": "15-inch Anti-glare high resolution display",
      "Vital Parameters": "ECG, SpO2, NIBP, Respiration, Temp, EtCO2, IBP",
      "Modular Expansion": "4 hot-swappable slots",
      "Alarm System": "Smart-Cascade threshold analysis",
      "Storage capacity": "120 hours of continuous data trends"
    },
    features: [
      "Modular design allows rapid swap between ward beds and transport",
      "Dynamic vitals cascade reduces false alarms by 65%",
      "Built-in backup battery with up to 6 hours active runtime",
      "Sturdy drop-tested clinical casing"
    ],
    applications: [
      "Intensive Care Units (ICU)",
      "Neonatal ICU (NICU) tracking",
      "Operating room vital monitoring",
      "Emergency transport recovery"
    ],
    imageUrl: "/images/products/guardian_omni_monitor.png",
    techLevel: "Leading-edge"
  },
  {
    id: "zenith-lux-surgical",
    name: "Zenith Lumina Operating Theater Light",
    category: "Operating Theater & Lighting",
    shortDesc: "Shadowless, cold-light LED surgical light with motorized focal regulation.",
    longDesc: "The Zenith Lumina provides surgical teams with flawless illumination. Utilizing structured multi-lens optical matrices, it actively eliminates shadows caused by surgeons' heads or instruments. The cold-light technology prevents tissue dehydration and ensures a comfortable working environment over long procedures.",
    specs: {
      "Maximum Illuminance": "160,000 Lux per light head",
      "Color Temperature": "3500K - 5000K Adjustable",
      "Color Rendering (Ra)": "98 (Outstanding color index)",
      "Shadow Dilution Rate": "99.8% effective reduction",
      "Focus Adjustment": "Motorized sensor-controlled focus"
    },
    features: [
      "Adaptive LED matrix adjusts to light obstacles automatically",
      "Optimal surgical depth illumination up to 140 cm",
      "Sterilizable handle with integrated surgical control keys",
      "Integrated Ultra-HD surgical cameras inside the light head"
    ],
    applications: [
      "Open heart cardiovascular surgeries",
      "Micro-neurosurgery illumination",
      "Minimally invasive laparoscopic visual support",
      "General trauma theater lighting"
    ],
    imageUrl: "/images/products/lumina_surgical_light.png",
    techLevel: "Innovative"
  },
  {
    id: "zenith-ergo-bed",
    name: "Futura Ergo ICU Electric Bed",
    category: "Hospital Logistics & Furniture",
    shortDesc: "Ultra-premium ICU electric bed with lateral tilting and built-in weighing scale.",
    longDesc: "Designed to maximize patient comfort and simplify clinical handling, the Futura Ergo ICU Bed is equipped with five independent linear actuators. Its smart dashboard enables single-button cardiac chair positioning, dynamic lateral tilting to prevent bedsores, and a highly accurate patient scale that syncs directly to standard nursing stations.",
    specs: {
      "Actuation System": "5 High-force medical linear motors",
      "Safe Working Load": "275 kg (606 lbs)",
      "Tilting Capabilities": "Trendelenburg, Reverse-Trendelenburg, Lateral Tilt",
      "Weighing Precision": "± 50 grams active monitoring",
      "Casing Materials": "Surgical grade ABS antimicrobial plastics"
    },
    features: [
      "Automatic dynamic lateral tilting cycle to prevent pulmonary complications",
      "Instant CPR mechanical release button (deploys in < 2 seconds)",
      "Smart-Nurse panel integrated into the footboard with LCD control",
      "Dual-sided active brakes and smooth direction lock wheels"
    ],
    applications: [
      "Critical Care Units (CCU / ICU)",
      "Long-term post-operative rehabilitation wards",
      "Cardiac recovery units",
      "Premium emergency wards"
    ],
    imageUrl: "/images/products/futura_ergo_bed.png",
    techLevel: "Innovative"
  }
];
