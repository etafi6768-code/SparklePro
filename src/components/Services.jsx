import React, { useState } from 'react';
import { servicesData } from '../data/cleaningData';
import { Check, Clock, ArrowRight, Sparkles } from 'lucide-react';

export default function Services({ onOpenBooking }) {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <section id="services" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block mb-3">
            Our Professional Services
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Tailored Cleaning Solutions for Every Space
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Whether it is your family home, a bustling corporate office, or a vacation rental turnover, our trained specialists deliver immaculate results every single time.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className={`bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 border transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 hover:shadow-2xl ${
                service.popular ? 'border-teal-500 ring-2 ring-teal-500/20' : 'border-slate-200'
              }`}
            >
              <div>
                {/* Image & Badge Header */}
                <div className="relative h-56 overflow-hidden bg-slate-200">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />

                  {service.popular && (
                    <span className="absolute top-4 right-4 bg-teal-600 text-white font-bold text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> Most Popular
                    </span>
                  )}

                  <div className="absolute bottom-4 left-4 right-4 text-white flex justify-between items-end">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
                        {service.duration}
                      </span>
                      <h3 className="font-heading text-xl font-bold">{service.title}</h3>
                    </div>
                  </div>
                </div>

                {/* Content body */}
                <div className="p-6 sm:p-8">
                  <p className="text-xs font-semibold text-teal-700 mb-2 italic">
                    "{service.tagline}"
                  </p>
                  <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-2.5 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <div className="w-5 h-5 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer / Price & CTA */}
              <div className="p-6 sm:p-8 pt-0 border-t border-slate-100 flex items-center justify-between mt-auto">
                <div>
                  <span className="text-xs text-slate-400 block font-semibold uppercase tracking-wider">Starting at</span>
                  <span className="font-heading font-extrabold text-2xl text-slate-900">{service.price}</span>
                </div>
                <button
                  onClick={onOpenBooking}
                  className="bg-slate-900 hover:bg-teal-600 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <span>Book This</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-gradient-to-r from-teal-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 rounded-full bg-teal-600/20 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl">
            <span className="bg-teal-800 text-teal-200 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 inline-block">
              Customized Clean Plans
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold mb-3">
              Need a specialized commercial or post-construction estimate?
            </h3>
            <p className="text-teal-100/90 text-sm sm:text-base mb-6">
              We offer bespoke commercial janitorial contracts, HOA common area maintenance, and multi-unit apartment complexes with dedicated account managers.
            </p>
            <button
              onClick={onOpenBooking}
              className="bg-white text-teal-900 hover:bg-teal-50 font-bold px-6 py-3 rounded-xl shadow-lg transition-all text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Request Custom Enterprise Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
