import Link from "next/link";

export default function Footer() {
  const quickLinks = [
    { name: "About Us", path: "/about" },
    { name: "Supplier Community", path: "/about#supplier" },
    { name: "Technical Service", path: "/about#technical" },
    { name: "Business Development", path: "/about#business" },
    { name: "Contact Us", path: "/contact" }
  ];

  const categories = [
    { name: "Diagnostic Imagers", path: "/products?cat=imagers" },
    { name: "ECG & Vital Monitors", path: "/products?cat=monitors" },
    { name: "Operating Theater", path: "/products?cat=theater" },
    { name: "Hospital Furniture", path: "/products?cat=furniture" }
  ];

  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-16 relative overflow-hidden text-left">
      {/* Decorative medical background mesh grid */}
      <div className="absolute inset-0 medical-grid opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center">
              <img
                src="/zenith-logo.png"
                alt="Zenith Global Logo"
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="text-xs text-slate-600 font-light leading-relaxed">
              Specialists in the import and distribution of dynamic, cutting-edge medical equipment. Empowering hospitals and clinics across Sri Lanka with inspirational treatment systems.
            </p>
          </div>

          {/* Quick Links Matrix */}
          <div>
            <h4 className="text-[10px] font-semibold tracking-widest text-slate-900 uppercase font-mono mb-4">
              Company Sections
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="text-xs text-slate-600 hover:text-brand-cyan focus-ring rounded transition-colors px-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="text-[10px] font-semibold tracking-widest text-slate-900 uppercase font-mono mb-4">
              Equipment Categories
            </h4>
            <ul className="flex flex-col gap-2.5">
              {categories.map((cat) => (
                <li key={cat.name}>
                  <Link
                    href={cat.path}
                    className="text-xs text-slate-600 hover:text-brand-cyan focus-ring rounded transition-colors px-1"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h4 className="text-[10px] font-semibold tracking-widest text-slate-900 uppercase font-mono mb-4">
              Support Center
            </h4>
            <address className="not-italic flex flex-col gap-2 text-xs text-slate-600 font-light leading-relaxed">
              <p>Zenith Global Headquarters</p>
              <p>Colombo, Sri Lanka</p>
              <div className="mt-2 pt-2 border-t border-slate-200 flex flex-col gap-1 text-[10px] font-mono">
                <p className="text-brand-cyan font-semibold">support@zenithglobal.lk</p>
                <p className="text-slate-500">+94 11 234 5678</p>
              </div>
            </address>
          </div>
        </div>

        {/* Lower Legal Row */}
        <div className="border-t border-slate-200 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500 font-mono tracking-wider">
          <p>© 2026 Zenith Global Pvt Ltd. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-1.5">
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
                className="h-3.5 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
