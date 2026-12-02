import React, { useState } from 'react';
import { galleryData } from '../data/cleaningData';
import { Sparkles, ArrowLeftRight, CheckCircle2 } from 'lucide-react';

export default function BeforeAfterGallery() {
  const [activeItem, setActiveItem] = useState(0);
  const [showAfter, setShowAfter] = useState(true);

  const item = galleryData[activeItem];

  return (
    <section id="gallery" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-teal-800 text-teal-200 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block mb-3">
            Transformations
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            See the SparklePro Difference
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Toggle between before and after views to witness our meticulous attention to detail on real client homes.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {galleryData.map((galleryItem, index) => (
            <button
              key={galleryItem.id}
              onClick={() => {
                setActiveItem(index);
                setShowAfter(true);
              }}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                activeItem === index
                  ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {galleryItem.category}
            </button>
          ))}
        </div>

        {/* Interactive Viewer Box */}
        <div className="max-w-4xl mx-auto bg-slate-800/80 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl">
          <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-slate-900 overflow-hidden">
            <img
              src={showAfter ? item.afterImage : item.beforeImage}
              alt={item.title}
              className="w-full h-full object-cover transition-all duration-500"
            />

            {/* Badge overlay indicating Before or After */}
            <div className="absolute top-4 left-4 z-20">
              <span className={`px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest shadow-lg ${
                showAfter ? 'bg-teal-600 text-white' : 'bg-amber-500 text-slate-900'
              }`}>
                {showAfter ? '✨ After SparklePro Clean' : '⚠️ Before Cleaning'}
              </span>
            </div>

            {/* Toggle Switch Overlay */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 bg-slate-900/90 backdrop-blur-md p-1.5 rounded-2xl border border-slate-700 flex items-center gap-2 shadow-2xl">
              <button
                onClick={() => setShowAfter(false)}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  !showAfter ? 'bg-amber-500 text-slate-900 shadow' : 'text-slate-300 hover:text-white'
                }`}
              >
                Before
              </button>
              <button
                onClick={() => setShowAfter(true)}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  showAfter ? 'bg-teal-600 text-white shadow' : 'text-slate-300 hover:text-white'
                }`}
              >
                After
              </button>
            </div>
          </div>

          {/* Description Footer */}
          <div className="p-6 sm:p-8 bg-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="font-heading text-xl font-bold text-white mb-1">{item.title}</h3>
              <p className="text-sm text-slate-300">{item.description}</p>
            </div>
            <div className="flex items-center gap-2 text-teal-400 text-xs font-semibold shrink-0">
              <CheckCircle2 className="w-4 h-4" />
              <span>Professional Detail Clean</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
