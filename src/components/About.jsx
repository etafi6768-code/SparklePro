import React from 'react';
import { ShieldCheck, Heart, Award, Users, CheckCircle2, Sparkles } from 'lucide-react';

export default function About({ onOpenBooking }) {
  const stats = [
    { number: '12,400+', label: 'Homes Cleaned' },
    { number: '99.4%', label: 'Satisfaction Rate' },
    { number: '55+', label: 'Vetted Cleaners' },
    { number: '100%', label: 'Non-Toxic Products' }
  ];

  const coreValues = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-teal-600" />,
      title: 'Trust & Uncompromising Security',
      description: 'We treat your home like our own. All cleaners undergo background checks, drug testing, and wear trackable uniforms.'
    },
    {
      icon: <Award className="w-6 h-6 text-teal-600" />,
      title: 'Hospital-Grade Standards',
      description: 'We utilize color-coded microfiber systems and HEPA-filtration vacuums to eliminate cross-contamination.'
    },
    {
      icon: <Heart className="w-6 h-6 text-teal-600" />,
      title: 'Living-Wage Employer',
      description: 'We compensate our cleaning technicians 40% above industry averages, creating low turnover and dedicated care.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Grid: Story & Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">

          {/* Left Column: Visual Stack */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-100 aspect-[4/3] bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=900&auto=format&fit=crop"
                  alt="SparklePro cleaning team posing happily"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Inset floating stat card */}
              <div className="absolute -bottom-8 -right-6 bg-teal-900 text-white p-6 rounded-3xl shadow-xl max-w-xs hidden sm:block">
                <p className="font-heading font-extrabold text-3xl text-teal-300">10+ Years</p>
                <p className="text-xs text-teal-100 font-medium mt-1">Setting the national standard for eco-conscious residential cleaning excellence.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Story Text */}
          <div className="lg:col-span-6">
            <span className="bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block mb-3">
              About SparklePro
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
              Founded on Trust, Driven by Perfection.
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mb-4 leading-relaxed">
              SparklePro Cleaning Co. began in 2014 with a simple mission: bring total reliability, modern technology, and hospital-grade sanitization into American homes.
            </p>
            <p className="text-slate-600 text-base mb-6 leading-relaxed">
              Where traditional cleaning companies relied on vague quotes and inconsistent independent contractors, we built a career-based company with background-checked employees who take true pride in their craftsmanship.
            </p>

            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3 text-slate-800 font-semibold text-sm">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                <span>Fully Licensed, Bonded & $2,000,000 Insured</span>
              </div>
              <div className="flex items-center gap-3 text-slate-800 font-semibold text-sm">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                <span>100% Pet-Safe, Eco-Friendly Organic Supplies</span>
              </div>
              <div className="flex items-center gap-3 text-slate-800 font-semibold text-sm">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                <span>Dedicated Customer Support Team Available 7 Days/Week</span>
              </div>
            </div>

            <button
              onClick={onOpenBooking}
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-teal-600/30 transition-all text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Experience SparklePro Today</span>
            </button>
          </div>

        </div>

        {/* Stats Strip */}
        <div className="bg-teal-50/80 rounded-3xl p-8 sm:p-12 border border-teal-100 mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, idx) => (
              <div key={idx}>
                <p className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-teal-700 mb-1">
                  {stat.number}
                </p>
                <p className="text-xs sm:text-sm font-bold text-slate-700 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              Our Core Guiding Principles
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((val, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
                <div className="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center mb-6">
                  {val.icon}
                </div>
                <h4 className="font-heading font-bold text-xl text-slate-900 mb-3">{val.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
