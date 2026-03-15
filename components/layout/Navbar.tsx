"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-cream/95 backdrop-blur-md border-b border-noir/10 shadow-sm dark:bg-noir/95 dark:border-cream/10"
          : "bg-cream/80 backdrop-blur-sm dark:bg-noir/80"
      }`}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-6">
        {/* Left: Logo */}
        <Link href="/" className="font-serif text-3xl font-normal tracking-widest uppercase text-noir dark:text-cream">
          {siteConfig.shortName}.
        </Link>

        {/* Center: Desktop Menu */}
        <div className="hidden space-x-8 md:flex">
          <Link href="/services" className="text-sm uppercase tracking-widest hover:text-gold transition-colors text-noir/80 dark:text-cream/80">
            Services
          </Link>
          <Link href="/gallery" className="text-sm uppercase tracking-widest hover:text-gold transition-colors text-noir/80 dark:text-cream/80">
            Gallery
          </Link>
          <Link href="/#contact" className="text-sm uppercase tracking-widest hover:text-gold transition-colors text-noir/80 dark:text-cream/80">
            Contact
          </Link>
        </div>

        {/* Right: CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link href="/booking" className="hidden md:block">
            <Button variant="default">Book Appointment</Button>
          </Link>
          
          <button
            className="md:hidden text-noir dark:text-cream p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {/* Hamburger Icon */}
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-cream dark:bg-noir border-b border-noir/10 dark:border-cream/10 px-6 py-4 flex flex-col gap-4">
          <Link href="/services" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm uppercase tracking-widest text-noir/80 dark:text-cream/80 hover:text-gold py-2 border-b border-noir/5 dark:border-cream/5">
            Services
          </Link>
          <Link href="/gallery" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm uppercase tracking-widest text-noir/80 dark:text-cream/80 hover:text-gold py-2 border-b border-noir/5 dark:border-cream/5">
            Gallery
          </Link>
          <Link href="/#contact" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm uppercase tracking-widest text-noir/80 dark:text-cream/80 hover:text-gold py-2 mb-2">
            Contact
          </Link>
          <Link href="/booking" onClick={() => setIsMobileMenuOpen(false)}>
            <Button variant="default" className="w-full">Book Appointment</Button>
          </Link>
        </div>
      )}
    </nav>
  );
}
