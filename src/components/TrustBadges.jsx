import React from 'react';
import { ShieldCheck, Award, HeartHandshake, Clock, ThumbsUp, Leaf } from 'lucide-react';

export default function TrustBadges() {
  const perks = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-teal-600" />,
      title: 'Vetted & Background Checked',
      description: 'Rigorous 7-point background checks for all cleaning specialists.'
    },
    {
      icon: <Leaf className="w-6 h-6 text-teal-600" />,
      title: 'Eco-Friendly & Safe',
      description: 'Non-toxic, pet & child safe botanical formulas that smell amazing.'
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-teal-600" />,
      title: '100% Happiness Guarantee',
      description: 'Not thrilled? We return within 24 hours to re-clean for free.'
    },
    {
      icon: <Clock className="w-6 h-6 text-teal-600" />,
      title: 'Easy 60-Second Booking',
      description: 'Instant online scheduling, rescheduling, and secure payments.'
    }
  ];

  return (
    <section className="bg-white py-14 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Why Homeowners & Businesses Trust SparklePro
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            We combine rigorous professional standards with absolute reliability and warm customer care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {perks.map((perk, index) => (
            <div
              key={index}
              className="bg-slate-50/80 hover:bg-teal-50/40 p-6 rounded-2xl border border-slate-200/80 hover:border-teal-200 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white shadow-md shadow-slate-200 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white transition-all text-teal-600">
                {React.cloneElement(perk.icon, {
                  className: "w-6 h-6 group-hover:text-white transition-colors"
                })}
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 mb-2">
                {perk.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {perk.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
