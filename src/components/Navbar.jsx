import React, { useState, useEffect } from 'react';
import { Sparkles, Phone, Calendar, Menu, X, ShieldCheck, Award } from 'lucide-react';

export default function Navbar({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-teal-900 text-teal-50 text-xs sm:text-sm py-2 px-4 text-center font-medium flex items-center justify-center gap-3">
        <span className="bg-teal-800 text-teal-200 text-xs px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">Special Offer</span>
        <span>Get $30 off your first deep cleaning with code <strong className="text-white underline">SPARKLE30</strong></span>
        <span className="hidden md:inline text-teal-300">| Fully Bonded & Insured ($2M Coverage)</span>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
            : 'bg-white/90 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-lg shadow-teal-600/30 group-hover:scale-105 transition-transform">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                Sparkle<span className="text-teal-600">Pro</span>
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-slate-500 font-semibold -mt-1">
                Cleaning Co.
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-700">
            <a href="#services" className="hover:text-teal-600 transition-colors">Services</a>
            <a href="#calculator" className="hover:text-teal-600 transition-colors">Instant Quote</a>
            <a href="#gallery" className="hover:text-teal-600 transition-colors">Before & After</a>
            <a href="#about" className="hover:text-teal-600 transition-colors">About Us</a>
            <a href="#pricing" className="hover:text-teal-600 transition-colors">Pricing</a>
            <a href="#reviews" className="hover:text-teal-600 transition-colors">Reviews</a>
            <a href="#faq" className="hover:text-teal-600 transition-colors">FAQ</a>
          </nav>

          {/* Right Action buttons */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href="tel:18005557777"
              className="flex items-center gap-2 text-slate-700 hover:text-teal-600 transition-colors text-sm font-bold"
            >
              <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
                <Phone className="w-4 h-4" />
              </div>
              <span className="hidden xl:inline">(800) 555-SPARK</span>
            </a>

            <button
              onClick={onOpenBooking}
              className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-teal-600/25 hover:shadow-xl hover:shadow-teal-600/35 transition-all duration-200 flex items-center gap-2 text-sm cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Online</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={onOpenBooking}
              className="bg-teal-600 text-white font-medium px-3.5 py-2 rounded-lg text-xs sm:text-sm flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-xl py-5 px-6 flex flex-col gap-4 animate-fadeIn">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 font-semibold text-lg hover:text-teal-600 transition-colors py-1 border-b border-slate-100"
            >
              Services
            </a>
            <a
              href="#calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 font-semibold text-lg hover:text-teal-600 transition-colors py-1 border-b border-slate-100"
            >
              Instant Quote Calculator
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 font-semibold text-lg hover:text-teal-600 transition-colors py-1 border-b border-slate-100"
            >
              Before & After Gallery
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 font-semibold text-lg hover:text-teal-600 transition-colors py-1 border-b border-slate-100"
            >
              About Us
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 font-semibold text-lg hover:text-teal-600 transition-colors py-1 border-b border-slate-100"
            >
              Pricing & Plans
            </a>
            <a
              href="#reviews"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 font-semibold text-lg hover:text-teal-600 transition-colors py-1 border-b border-slate-100"
            >
              Customer Reviews
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 font-semibold text-lg hover:text-teal-600 transition-colors py-1 border-b border-slate-100"
            >
              FAQ
            </a>

            <div className="pt-2 flex flex-col gap-3">
              <a
                href="tel:18005557777"
                className="flex items-center justify-center gap-2 bg-slate-100 text-slate-800 font-bold py-3 rounded-xl"
              >
                <Phone className="w-4 h-4 text-teal-600" />
                <span>Call (800) 555-7777</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-teal-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-teal-600/30 text-center"
              >
                Book Your Clean Now
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
