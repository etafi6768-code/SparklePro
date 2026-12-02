import React, { useState } from 'react';
import { X, Calendar, Clock, CheckCircle2, ShieldCheck, CreditCard, Sparkles, User, MapPin } from 'lucide-react';

export default function BookingModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    serviceType: 'Standard Residential',
    bedrooms: '2 Bedrooms',
    bathrooms: '2 Bathrooms',
    frequency: 'Bi-Weekly (15% Off)',
    date: '',
    timeSlot: 'Morning (8am - 12pm)',
    fullName: '',
    email: '',
    phone: '',
    address: '',
    zip: '',
    notes: ''
  });

  const [bookingComplete, setBookingComplete] = useState(false);

  if (!isOpen) return null;

  const handleNext = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setBookingComplete(true);
    }
  };

  const handleReset = () => {
    setStep(1);
    setBookingComplete(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">

        {/* Header */}
        <div className="sticky top-0 bg-white z-10 border-b border-slate-100 p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-heading font-bold text-xl text-slate-900">
              Book SparklePro Clean
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar */}
        {!bookingComplete && (
          <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
            <span className={step >= 1 ? 'text-teal-600' : ''}>1. Service Details</span>
            <span>&rarr;</span>
            <span className={step >= 2 ? 'text-teal-600' : ''}>2. Date & Time</span>
            <span>&rarr;</span>
            <span className={step >= 3 ? 'text-teal-600' : ''}>3. Address & Confirm</span>
          </div>
        )}

        {/* Body Content */}
        <div className="p-6 sm:p-8">
          {bookingComplete ? (
            <div className="text-center py-8 space-y-4 animate-fadeIn">
              <div className="w-20 h-20 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full inline-block">
                Booking Confirmed
              </span>
              <h3 className="font-heading text-3xl font-extrabold text-slate-900">
                You're All Set, {bookingData.fullName || 'Valued Client'}!
              </h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                We've assigned a top-rated, background-checked SparklePro team to your home. A confirmation email with cleaner details has been sent to <strong className="text-slate-900">{bookingData.email || 'your inbox'}</strong>.
              </p>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left max-w-md mx-auto text-xs space-y-2 text-slate-700 my-6">
                <p><strong>Service:</strong> {bookingData.serviceType} ({bookingData.bedrooms}, {bookingData.bathrooms})</p>
                <p><strong>Scheduled Slot:</strong> {bookingData.date || 'Tomorrow'} — {bookingData.timeSlot}</p>
                <p><strong>Location:</strong> {bookingData.address || 'Your home address'}</p>
                <p><strong>Happiness Guarantee:</strong> 100% Guaranteed</p>
              </div>

              <button
                onClick={handleReset}
                className="bg-teal-600 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg hover:bg-teal-700 transition-all text-sm"
              >
                Return to Website
              </button>
            </div>
          ) : (
            <form onSubmit={handleNext} className="space-y-6">

              {/* STEP 1: SERVICE SELECT */}
              {step === 1 && (
                <div className="space-y-4 animate-fadeIn">
                  <h4 className="font-heading text-xl font-bold text-slate-900">Select Cleaning Parameters</h4>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Service Type</label>
                    <select
                      value={bookingData.serviceType}
                      onChange={(e) => setBookingData({ ...bookingData, serviceType: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800"
                    >
                      <option>Standard Residential</option>
                      <option>Comprehensive Deep Clean</option>
                      <option>Move-In / Move-Out Clean</option>
                      <option>Vacation Rental / Airbnb Turnover</option>
                      <option>Commercial Office Cleaning</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Bedrooms</label>
                      <select
                        value={bookingData.bedrooms}
                        onChange={(e) => setBookingData({ ...bookingData, bedrooms: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800"
                      >
                        <option>1 Bedroom</option>
                        <option>2 Bedrooms</option>
                        <option>3 Bedrooms</option>
                        <option>4 Bedrooms</option>
                        <option>5+ Bedrooms</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Bathrooms</label>
                      <select
                        value={bookingData.bathrooms}
                        onChange={(e) => setBookingData({ ...bookingData, bathrooms: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800"
                      >
                        <option>1 Bathroom</option>
                        <option>2 Bathrooms</option>
                        <option>3 Bathrooms</option>
                        <option>4+ Bathrooms</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Frequency</label>
                    <select
                      value={bookingData.frequency}
                      onChange={(e) => setBookingData({ ...bookingData, frequency: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800"
                    >
                      <option>Weekly (Save 25%)</option>
                      <option>Bi-Weekly (Save 15%)</option>
                      <option>Monthly (Save 10%)</option>
                      <option>One-Time Clean</option>
                    </select>
                  </div>
                </div>
              )}

              {/* STEP 2: DATE & TIME */}
              {step === 2 && (
                <div className="space-y-4 animate-fadeIn">
                  <h4 className="font-heading text-xl font-bold text-slate-900">Choose Date & Preferred Arrival Window</h4>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Preferred Date</label>
                    <input
                      type="date"
                      required
                      value={bookingData.date}
                      onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Arrival Time Window</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        'Morning (8am - 12pm)',
                        'Afternoon (12pm - 4pm)',
                        'Evening (4pm - 7pm)'
                      ].map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setBookingData({ ...bookingData, timeSlot: slot })}
                          className={`p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                            bookingData.timeSlot === slot
                              ? 'bg-teal-600 text-white border-teal-600'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Special Instructions / Key Access</label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Key is under mat, dog will be in crate, focus on kitchen cabinets..."
                      value={bookingData.notes}
                      onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: CONTACT & ADDRESS */}
              {step === 3 && (
                <div className="space-y-4 animate-fadeIn">
                  <h4 className="font-heading text-xl font-bold text-slate-900">Service Location & Contact Details</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Sarah Miller"
                        value={bookingData.fullName}
                        onChange={(e) => setBookingData({ ...bookingData, fullName: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="sarah@example.com"
                        value={bookingData.email}
                        onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Street Address *</label>
                      <input
                        type="text"
                        required
                        placeholder="123 Oak Street, Apt 4B"
                        value={bookingData.address}
                        onChange={(e) => setBookingData({ ...bookingData, address: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Zip Code *</label>
                      <input
                        type="text"
                        required
                        placeholder="90210"
                        value={bookingData.zip}
                        onChange={(e) => setBookingData({ ...bookingData, zip: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div className="bg-teal-50 p-4 rounded-xl border border-teal-100 flex items-center gap-3 text-xs text-teal-800">
                    <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" />
                    <span><strong>Zero-Risk Booking:</strong> You will not be charged until after your cleaner completes the service and you confirm satisfaction.</span>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    &larr; Back
                  </button>
                ) : <div />}

                <button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-6 py-3 rounded-xl shadow-md text-sm transition-all"
                >
                  {step === 3 ? 'Confirm & Book Appointment' : 'Continue Step →'}
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
}
