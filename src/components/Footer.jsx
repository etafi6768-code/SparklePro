import React from 'react';
import { Sparkles, Phone, Mail, MapPin, ShieldCheck, Heart } from 'lucide-react';

export default function Footer({ onOpenBooking }) {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">

          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-lg">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="font-heading text-2xl font-bold tracking-tight text-white">
                  Sparkle<span className="text-teal-400">Pro</span>
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-teal-400 font-semibold -mt-1">
                  Cleaning Co.
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              America's top-rated eco-conscious residential and commercial cleaning service. Vetted, bonded, and backed by a 100% Happiness Guarantee.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-teal-400 font-semibold">
              <ShieldCheck className="w-4 h-4 text-teal-500" />
              <span>$2,000,000 General Liability Insured</span>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Cleaning Services</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Standard Residential Clean</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Comprehensive Deep Cleaning</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Move-In / Move-Out Service</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Commercial & Office Janitorial</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Airbnb Vacation Rental Turnover</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Post-Construction Restoration</a></li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#about" className="hover:text-teal-400 transition-colors">About SparklePro</a></li>
              <li><a href="#calculator" className="hover:text-teal-400 transition-colors">Instant Quote</a></li>
              <li><a href="#pricing" className="hover:text-teal-400 transition-colors">Pricing Plans</a></li>
              <li><a href="#gallery" className="hover:text-teal-400 transition-colors">Before & After</a></li>
              <li><a href="#reviews" className="hover:text-teal-400 transition-colors">Client Reviews</a></li>
              <li><a href="#faq" className="hover:text-teal-400 transition-colors">Help & FAQ</a></li>
            </ul>
          </div>

          {/* Col 4: Contact & CTA */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Need Immediate Clean?</h4>
            <p className="text-xs text-slate-400">Book online in under 60 seconds or call our care center.</p>

            <button
              onClick={onOpenBooking}
              className="w-full bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 rounded-xl shadow-lg transition-all text-sm cursor-pointer"
            >
              Book Online Now
            </button>

            <div className="text-xs text-slate-400 space-y-1">
              <p><strong>Phone:</strong> (800) 555-7777</p>
              <p><strong>Email:</strong> support@sparkleproclean.com</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; {new Date().getFullYear()} SparklePro Cleaning Co. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
