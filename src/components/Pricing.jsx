import React from 'react';
import { pricingPackages } from '../data/cleaningData';
import { Check, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Pricing({ onOpenBooking }) {
  return (
    <section id="pricing" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block mb-3">
            Simple Transparent Pricing
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Recurring Plans tailored for your peace of mind
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Save up to 25% when you schedule recurring cleans. Cancel, pause, or reschedule anytime with zero penalty fees.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPackages.map((pkg, idx) => {
            const isPopular = pkg.name === 'Weekly Refresh';

            return (
              <div
                key={idx}
                className={`rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between relative ${
                  isPopular
                    ? 'bg-teal-900 text-white shadow-2xl scale-105 border-2 border-teal-500'
                    : 'bg-slate-50 text-slate-900 border border-slate-200 hover:shadow-xl'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-teal-500 text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Most Popular Choice
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-heading text-2xl font-bold">{pkg.name}</h3>
                      <p className={`text-xs mt-1 ${isPopular ? 'text-teal-200' : 'text-slate-500'}`}>
                        {pkg.description}
                      </p>
                    </div>
                  </div>

                  <div className="my-6">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${
                      isPopular ? 'bg-teal-800 text-teal-200' : 'bg-teal-100 text-teal-800'
                    }`}>
                      {pkg.discount}
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xs uppercase font-bold text-slate-400">Starting at</span>
                      <span className="font-heading text-4xl font-extrabold">
                        ${Math.round(149 * pkg.priceMultiplier)}
                      </span>
                      <span className={`text-sm ${isPopular ? 'text-teal-200' : 'text-slate-500'}`}>/ visit</span>
                    </div>
                  </div>

                  <div className="space-y-3 my-8 border-t border-b py-6 border-slate-200/20">
                    {pkg.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-3 text-sm">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          isPopular ? 'bg-teal-800 text-teal-300' : 'bg-teal-100 text-teal-700'
                        }`}>
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className={isPopular ? 'text-teal-50' : 'text-slate-700'}>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={onOpenBooking}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                    isPopular
                      ? 'bg-white text-teal-900 hover:bg-teal-50'
                      : 'bg-teal-600 hover:bg-teal-700 text-white'
                  }`}
                >
                  <span>Select {pkg.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>
            );
          })}
        </div>

        {/* Guarantee footer banner */}
        <div className="mt-16 text-center max-w-2xl mx-auto bg-slate-50 p-6 rounded-2xl border border-slate-200 flex items-center justify-center gap-4 text-sm text-slate-700">
          <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" />
          <p className="text-left font-medium">
            <strong>100% Risk-Free Guarantee:</strong> If you are not delighted with any area of your clean, notify us within 24 hours and we will re-clean it free of charge.
          </p>
        </div>

      </div>
    </section>
  );
}
