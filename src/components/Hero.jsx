import React, { useState } from 'react';
import { Star, ShieldCheck, CheckCircle2, ArrowRight, Play, Sparkles, MapPin } from 'lucide-react';

export default function Hero({ onOpenBooking }) {
  const [zipCode, setZipCode] = useState('');
  const [zipChecked, setZipChecked] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);

  const handleZipCheck = (e) => {
    e.preventDefault();
    if (zipCode.trim().length >= 3) {
      setZipChecked(true);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/80 via-white to-slate-50 pt-8 pb-20 lg:pt-16 lg:pb-28">
      {/* Background decorative blobs */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-[600px] h-[600px] rounded-full bg-teal-200/40 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-0 -translate-x-1/3 w-[500px] h-[500px] rounded-full bg-cyan-100/50 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">

            {/* Rating badge */}
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200 mb-6">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs sm:text-sm font-bold text-slate-800">4.9/5 Rating</span>
              <span className="text-slate-300">|</span>
              <span className="text-xs sm:text-sm text-slate-600 font-medium">Over 12,400+ Homes Cleaned</span>
            </div>

            {/* Main Title */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
              Experience the Joy of a <span className="text-teal-600 italic">Spotless</span> Home.
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Professional, fully vetted, and insured cleaning services for residential homes and commercial spaces. Book in under 60 seconds with our 100% happiness guarantee.
            </p>

            {/* Zip code check widget */}
            <div className="bg-white p-3 sm:p-4 rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-200 max-w-xl mx-auto lg:mx-0 mb-8">
              <form onSubmit={handleZipCheck} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <MapPin className="w-5 h-5 text-teal-600" />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter your Zip Code (e.g. 90210)"
                    value={zipCode}
                    onChange={(e) => {
                      setZipCode(e.target.value);
                      setZipChecked(false);
                    }}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer text-sm whitespace-nowrap"
                >
                  <span>Check Availability</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {zipChecked && (
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm animate-fadeIn">
                  <div className="flex items-center gap-2 text-teal-700 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-teal-600" />
                    <span>Great news! We service your area ({zipCode}). Next available slot: <strong className="text-slate-900">Tomorrow</strong></span>
                  </div>
                  <button
                    onClick={onOpenBooking}
                    className="text-teal-600 hover:text-teal-800 font-bold underline text-xs"
                  >
                    Claim $30 Off &rarr;
                  </button>
                </div>
              )}
            </div>

            {/* Quick bullet points */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm text-slate-700 font-medium max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>100% Eco-Friendly</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Vetted & Bonded Cleaners</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>No Contracts Required</span>
              </div>
            </div>

          </div>

          {/* Right Column: Stunning Image Showcase & Floating Cards */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">

              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=900&auto=format&fit=crop"
                  alt="Professional SparklePro Cleaner smiling in pristine living room"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white">
                    <span className="bg-teal-600/90 text-white text-xs px-3 py-1 rounded-full font-semibold mb-2 inline-block">
                      Verified Professional
                    </span>
                    <p className="font-heading text-xl font-bold">Maria S. — Lead Technician</p>
                    <p className="text-xs text-teal-100">Over 1,400 5-star cleans completed</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Insurance */}
              <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-3 animate-float">
                <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Fully Covered</p>
                  <p className="text-sm font-bold text-slate-900">$2M Bonded & Insured</p>
                </div>
              </div>

              {/* Floating Badge 2: Happy Guarantee */}
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-3 animate-float" style={{ animationDelay: '1.5s' }}>
                <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500">
                  <Sparkles className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Guarantee</p>
                  <p className="text-sm font-bold text-slate-900">100% Happiness Re-Clean</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
