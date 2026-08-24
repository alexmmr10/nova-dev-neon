"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { siteConfig } from "@/lib/site";
import { neonButtonStyles } from "@/components/ui/NeonButton";

const NAV_LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#stack", label: "Stack" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-void/80 backdrop-blur-xl border-b border-purple-500/20 py-3.5 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/40 bg-purple-500/10 shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-transform duration-300 group-hover:scale-105 group-hover:border-fuchsia-400/60">
            <span className="font-mono text-xl font-black text-transparent bg-clip-text bg-gradient-to-tr from-fuchsia-400 to-cyan-300">
              N
            </span>
            <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-fuchsia-500 to-cyan-400 opacity-0 blur transition-opacity duration-300 group-hover:opacity-30" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
            {siteConfig.name}
            <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-pulse" />
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-fuchsia-300 hover:drop-shadow-[0_0_10px_rgba(232,121,249,0.5)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="#contacto" className={neonButtonStyles("primary")}>
            Cotizar Proyecto
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-200"
          aria-label="Abrir menú de navegación"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu drop */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-purple-500/20 bg-void/95 backdrop-blur-2xl px-6 py-6 animate-fadeIn">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 py-2 border-b border-purple-500/10 hover:text-fuchsia-300"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className={`${neonButtonStyles("primary")} w-full text-center`}
              >
                Cotizar Proyecto
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
