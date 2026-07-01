"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Blog & Insights", path: "/blog" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-350 ${
          mobileMenuOpen
            ? "bg-white border-b border-slate-200 py-3 shadow-sm"
            : scrolled
            ? "bg-white/80 backdrop-blur-md border-b border-slate-200/80 py-3 shadow-sm"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Branding */}
          <Link href="/" className="flex items-center group">
            <img
              src="/zenith-logo.png"
              alt="Zenith Global Logo"
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {links.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`relative py-1 px-1 text-xs tracking-widest font-semibold font-mono uppercase transition-colors focus-ring rounded-md ${
                    isActive ? "text-brand-cyan" : "text-slate-600 hover:text-brand-cyan"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-[-4px] left-0 w-full h-[2px] bg-brand-cyan shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-widest text-white bg-brand-cyan rounded-md hover:bg-brand-cyan-hover btn-tactile focus-ring shadow-sm"
            >
              REQUEST DETAILS
            </Link>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-600 hover:text-brand-cyan p-2 focus-ring rounded-md"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation overlay (nested inside header with absolute top-full) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 w-full bg-white border-b border-slate-200 py-6 px-4 shadow-lg text-left z-40 max-h-[calc(100vh-60px)] overflow-y-auto"
            >
              <nav className="flex flex-col gap-4">
                {links.map((link) => {
                  const isActive = pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      href={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-xs tracking-widest font-mono uppercase font-semibold py-2.5 px-2 border-b border-slate-100 focus-ring rounded-md ${
                        isActive 
                          ? "text-brand-cyan pl-2 border-l-2 border-l-brand-cyan" 
                          : "text-slate-600 hover:text-brand-cyan"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-3 w-full text-center py-3 text-xs font-semibold tracking-widest text-white bg-brand-cyan rounded-md btn-tactile focus-ring"
                >
                  REQUEST DETAILS
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
