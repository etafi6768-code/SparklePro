import React, { useState } from 'react';
import { testimonialsData } from '../data/cleaningData';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prevIdx) => (prevIdx === 0 ? testimonialsData.length - 1 : prevIdx - 1));
  };

  const next = () => {
    setCurrentIndex((prevIdx) => (prevIdx === testimonialsData.length - 1 ? 0 : prevIdx + 1));
  };

  const current = testimonialsData[currentIndex];

  return (
    <section id="reviews" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block mb-3">
            Real Feedback
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Loved by Thousands of Homeowners
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Read authentic reviews from clients who trust SparklePro for their weekly maintenance, deep cleans, and rentals.
          </p>
        </div>

        {/* Carousel / Card Feature */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-200 relative">
          <Quote className="w-16 h-16 text-teal-100 absolute top-6 right-6 pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            {/* Avatar */}
            <div className="shrink-0 text-center">
              <img
                src={current.avatar}
                alt={current.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-teal-100 shadow-md mx-auto mb-3"
              />
              <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                Verified Client
              </span>
            </div>

            {/* Content */}
            <div className="flex-1 text-center md:text-left">
              {/* Rating stars */}
              <div className="flex items-center justify-center md:justify-start text-amber-400 mb-3">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400" />
                ))}
              </div>

              {/* Comment */}
              <p className="text-slate-700 text-lg sm:text-xl font-medium italic mb-6 leading-relaxed">
                "{current.comment}"
              </p>

              {/* Author info */}
              <div>
                <h4 className="font-heading font-bold text-lg text-slate-900">{current.name}</h4>
                <p className="text-xs text-slate-500 font-semibold">{current.role} &bull; <span className="text-teal-600">{current.service}</span></p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-6 mt-8">
            <div className="flex gap-2">
              {testimonialsData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx ? 'bg-teal-600 w-8' : 'bg-slate-200 hover:bg-slate-300'
                  }`}
                  aria-label={`Go to review ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-teal-600 hover:text-white hover:border-teal-600 transition-all cursor-pointer shadow-sm"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-teal-600 hover:text-white hover:border-teal-600 transition-all cursor-pointer shadow-sm"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
