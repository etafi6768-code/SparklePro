import React, { useState } from 'react';
import { Calculator as CalcIcon, Check, Sparkles, ArrowRight, Home, Building2, Calendar, ShieldCheck } from 'lucide-react';

export default function Calculator({ onOpenBooking }) {
  const [propertyType, setPropertyType] = useState('residential');
  const [bedrooms, setBedrooms] = useState(2);
  const [bathrooms, setBathrooms] = useState(2);
  const [frequency, setFrequency] = useState('biweekly');
  const [selectedExtras, setSelectedExtras] = useState([]);

  const extrasList = [
    { id: 'fridge', name: 'Inside Refrigerator', price: 40 },
    { id: 'oven', name: 'Inside Oven', price: 45 },
    { id: 'windows', name: 'Interior Windows (per room)', price: 15 },
    { id: 'pets', name: 'Deep Pet Hair Removal', price: 30 },
    { id: 'cabinets', name: 'Interior Cabinets', price: 50 },
    { id: 'laundry', name: 'Wash & Fold Laundry (2 loads)', price: 35 }
  ];

  const toggleExtra = (id) => {
    if (selectedExtras.includes(id)) {
      setSelectedExtras(selectedExtras.filter(item => item !== id));
    } else {
      setSelectedExtras([...selectedExtras, id]);
    }
  };

  // Base pricing calculation formula
  const basePrice = propertyType === 'commercial' ? 250 : 90 + (bedrooms * 35) + (bathrooms * 30);

  // Frequency discount multiplier
  const freqMultipliers = {
    weekly: 0.75,   // 25% off
    biweekly: 0.85, // 15% off
    monthly: 0.90,  // 10% off
    onetime: 1.0    // Full price
  };

  const extrasTotal = selectedExtras.reduce((sum, extraId) => {
    const item = extrasList.find(e => e.id === extraId);
    return sum + (item ? item.price : 0);
  }, 0);

  const subtotal = (basePrice + extrasTotal) * freqMultipliers[frequency];
  const finalPrice = Math.round(subtotal);
  const savings = Math.round((basePrice + extrasTotal) - subtotal);

  return (
    <section id="calculator" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block mb-3">
            Instant Estimate
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Calculate Your Price in Seconds
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            No hidden fees or surprise upcharges. Customize your home size and frequency for an instant transparent quote.
          </p>
        </div>

        {/* Calculator Card Wrapper */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-w-5xl mx-auto">

          {/* Left Column: Interactive Inputs */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-8">

            {/* 1. Property Type */}
            <div>
              <label className="block text-sm font-bold text-slate-900 mb-3">
                1. Select Property Type
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setPropertyType('residential')}
                  className={`p-4 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                    propertyType === 'residential'
                      ? 'bg-teal-600 text-white border-teal-600 shadow-lg shadow-teal-600/30'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-teal-300'
                  }`}
                >
                  <Home className="w-5 h-5 shrink-0" />
                  <div className="text-left">
                    <p className="font-bold text-sm">Residential Home</p>
                    <p className={`text-xs ${propertyType === 'residential' ? 'text-teal-100' : 'text-slate-500'}`}>Houses & Apartments</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPropertyType('commercial')}
                  className={`p-4 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                    propertyType === 'commercial'
                      ? 'bg-teal-600 text-white border-teal-600 shadow-lg shadow-teal-600/30'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-teal-300'
                  }`}
                >
                  <Building2 className="w-5 h-5 shrink-0" />
                  <div className="text-left">
                    <p className="font-bold text-sm">Commercial Space</p>
                    <p className={`text-xs ${propertyType === 'commercial' ? 'text-teal-100' : 'text-slate-500'}`}>Offices & Studios</p>
                  </div>
                </button>
              </div>
            </div>

            {propertyType === 'residential' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-fadeIn">
                {/* Bedrooms */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-bold text-slate-900">Bedrooms</label>
                    <span className="bg-teal-100 text-teal-800 font-bold px-3 py-0.5 rounded-lg text-sm">{bedrooms}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setBedrooms(num)}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                          bedrooms === num
                            ? 'bg-teal-600 text-white border-teal-600 shadow-md'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bathrooms */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-bold text-slate-900">Bathrooms</label>
                    <span className="bg-teal-100 text-teal-800 font-bold px-3 py-0.5 rounded-lg text-sm">{bathrooms}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {[1, 1.5, 2, 2.5, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setBathrooms(num)}
                        className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                          bathrooms === num
                            ? 'bg-teal-600 text-white border-teal-600 shadow-md'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. Cleaning Frequency */}
            <div>
              <label className="block text-sm font-bold text-slate-900 mb-3">
                2. Select Cleaning Frequency (Save up to 25%)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'weekly', label: 'Weekly', badge: 'Save 25%' },
                  { id: 'biweekly', label: 'Bi-Weekly', badge: 'Save 15%' },
                  { id: 'monthly', label: 'Monthly', badge: 'Save 10%' },
                  { id: 'onetime', label: 'One-Time', badge: 'Flexible' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFrequency(item.id)}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col justify-between ${
                      frequency === item.id
                        ? 'bg-teal-600 text-white border-teal-600 shadow-md'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-teal-300'
                    }`}
                  >
                    <span className="font-bold text-sm block mb-1">{item.label}</span>
                    <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      frequency === item.id ? 'bg-teal-700 text-teal-100' : 'bg-teal-50 text-teal-700'
                    }`}>
                      {item.badge}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Optional Add-ons */}
            <div>
              <label className="block text-sm font-bold text-slate-900 mb-3">
                3. Customize with Add-on Services
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {extrasList.map((extra) => {
                  const isSelected = selectedExtras.includes(extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      onClick={() => toggleExtra(extra.id)}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-teal-50 border-teal-500 text-teal-900 ring-1 ring-teal-500'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                          isSelected ? 'bg-teal-600 border-teal-600 text-white' : 'border-slate-300 bg-white'
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <span className="text-xs sm:text-sm font-semibold">{extra.name}</span>
                      </div>
                      <span className="text-xs font-bold text-teal-700">+${extra.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Live Price Summary & CTA */}
          <div className="lg:col-span-5 bg-teal-900 text-white p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute right-0 bottom-0 translate-x-1/3 translate-y-1/3 w-80 h-80 rounded-full bg-teal-600/30 blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-2 text-teal-300 text-xs font-bold uppercase tracking-wider mb-4">
                <CalcIcon className="w-4 h-4" />
                <span>Live Estimate Summary</span>
              </div>

              <h3 className="font-heading text-2xl font-bold mb-6">
                Your Custom Clean Plan
              </h3>

              <div className="space-y-4 mb-8 text-sm border-b border-teal-800 pb-6">
                <div className="flex justify-between">
                  <span className="text-teal-200">Property:</span>
                  <span className="font-bold capitalize">{propertyType} {propertyType === 'residential' && `(${bedrooms} Bed, ${bathrooms} Bath)`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-teal-200">Schedule:</span>
                  <span className="font-bold capitalize">{frequency === 'onetime' ? 'One-Time Clean' : `${frequency} Clean`}</span>
                </div>
                {selectedExtras.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-teal-200">Add-ons ({selectedExtras.length}):</span>
                    <span className="font-bold">+${extrasTotal}</span>
                  </div>
                )}
                {savings > 0 && (
                  <div className="flex justify-between text-emerald-300 font-semibold">
                    <span>Frequency Discount:</span>
                    <span>-${savings} applied</span>
                  </div>
                )}
              </div>

              {/* Total Price Display */}
              <div className="mb-8">
                <span className="text-xs text-teal-300 uppercase tracking-widest font-semibold block mb-1">Estimated Total</span>
                <div className="flex items-baseline gap-2">
                  <span className="font-heading text-4xl sm:text-5xl font-extrabold text-white">${finalPrice}</span>
                  <span className="text-teal-200 text-sm">/ cleaning</span>
                </div>
                <p className="text-xs text-teal-300 mt-2">
                  Includes all eco-friendly supplies, equipment & $2M liability insurance.
                </p>
              </div>
            </div>

            <div className="relative z-10 space-y-4">
              <button
                onClick={onOpenBooking}
                className="w-full bg-white hover:bg-teal-50 text-teal-900 font-bold py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer text-base"
              >
                <span>Book This Plan Now</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-teal-200">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                <span>No charges until cleaning is completed</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
