import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TrustBadges from './components/TrustBadges.jsx';
import Services from './components/Services.jsx';
import Calculator from './components/Calculator.jsx';
import BeforeAfterGallery from './components/BeforeAfterGallery.jsx';
import About from './components/About.jsx';
import Testimonials from './components/Testimonials.jsx';
import Pricing from './components/Pricing.jsx';
import FAQ from './components/FAQ.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import BookingModal from './components/BookingModal.jsx';
import { Phone, ArrowUp } from 'lucide-react';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when booking modal is open
  useEffect(() => {
    if (isBookingOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isBookingOpen]);

  return (
    <div className="antialiased text-slate-800">
      <Navbar onOpenBooking={openBooking} />

      <main>
        <Hero onOpenBooking={openBooking} />
        <TrustBadges />
        <Services onOpenBooking={openBooking} />
        <Calculator onOpenBooking={openBooking} />
        <BeforeAfterGallery />
        <About onOpenBooking={openBooking} />
        <Testimonials />
        <Pricing onOpenBooking={openBooking} />
        <FAQ />
        <ContactSection />
      </main>

      <Footer onOpenBooking={openBooking} />

      <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />

      {/* Floating action buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-12 h-12 rounded-full bg-white text-slate-700 border border-slate-200 shadow-xl flex items-center justify-center hover:bg-slate-50 transition-all animate-fadeIn cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
        <a
          href="tel:18005557777"
          className="w-14 h-14 rounded-full bg-teal-600 text-white shadow-2xl shadow-teal-600/40 flex items-center justify-center hover:bg-teal-700 hover:scale-105 transition-all cursor-pointer"
          aria-label="Call SparklePro"
        >
          <Phone className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}
