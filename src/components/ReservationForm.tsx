import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Clock, MessageSquare, Phone, User, CheckCircle2, X } from 'lucide-react';
import { Reservation } from '../types';

export default function ReservationForm() {
  const [formData, setFormData] = useState<Reservation>({
    name: '',
    phone: '',
    guests: 4,
    date: '',
    time: '19:30', // Default dinner time 7:30 PM
    specialRequest: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [bookingCode, setBookingCode] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value, 10) || 1 : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      alert('Please fill in your Name, Phone Number, and Date of reservation.');
      return;
    }

    setIsLoading(true);

    // Simulate luxury API call with timeout
    setTimeout(() => {
      setIsLoading(false);
      // Generate unique traditional booking code
      const code = `MALHAR-${Math.floor(1000 + Math.random() * 9000)}`;
      setBookingCode(code);
      setShowSuccessModal(true);
    }, 1500);
  };

  const handleCloseSuccess = () => {
    setShowSuccessModal(false);
    // Reset form
    setFormData({
      name: '',
      phone: '',
      guests: 4,
      date: '',
      time: '19:30',
      specialRequest: '',
    });
  };

  return (
    <section id="contact" className="py-20 bg-beige relative overflow-hidden">
      {/* Background visual accents */}
      <div className="absolute top-0 left-0 right-0 h-[6px] bg-gradient-to-r from-transparent via-gold to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Side Info Desk / Map */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 md:p-10 rounded-3xl bg-wood text-cream border-2 border-gold/30 shadow-xl relative overflow-hidden">
            {/* Soft decorative background glow */}
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-maroon rounded-full blur-3xl opacity-50 -z-10" />

            <div>
              <span className="font-marathi text-gold text-lg font-bold tracking-widest block mb-2">
                ।। संपर्क आणि स्थान, आदरातिथ्य निरंतर ।।
              </span>
              <span className="font-serif text-xs text-gold/80 tracking-[0.3em] uppercase font-bold block mb-4">
                VISIT & EXPERIENCE
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-cream font-bold leading-tight mb-6">
                Come Visit Our Heritage Dining Palace
              </h2>
              <div className="h-[2px] w-16 bg-gold/50 mb-8" />

              {/* Contact Card Fields */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-sm font-bold text-gold tracking-wider uppercase mb-1">Our Address</h3>
                  <p className="font-sans text-sm text-cream/90 font-light leading-relaxed">
                    3297/A/11A, Ganesh Puri,<br />
                    Hanuman Nagar, Bhusawal - 425201<br />
                    Maharashtra, India
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-sm font-bold text-gold tracking-wider uppercase mb-1">Phone Numbers</h3>
                  <p className="font-sans text-sm text-cream/90 font-light leading-relaxed">
                    +91 98765 43210<br />
                    +91 2582 240108
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-sm font-bold text-gold tracking-wider uppercase mb-1">E-mail</h3>
                  <p className="font-sans text-sm text-cream/90 font-light leading-relaxed">
                    info@hotelmalharbhusawal.com
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-sm font-bold text-gold tracking-wider uppercase mb-1">Opening Hours</h3>
                  <p className="font-sans text-sm text-cream/90 font-light leading-relaxed">
                    Monday - Sunday: 11:00 AM - 11:00 PM<br />
                    <span className="text-gold/90 font-medium text-xs">Lunch: 11:00 AM - 4:00 PM | Dinner: 7:00 PM - 11:00 PM</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps Iframe integration */}
            <div className="mt-8 rounded-xl overflow-hidden border border-gold/30 h-48 bg-cream/10 shadow-inner relative">
              <iframe
                title="Hotel Malhar Google Maps Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14894.6186358826!2d75.7833!3d21.0500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd90ea8832a51ff%3A0xc6cbfa05f2bf0528!2sBhusawal%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000"
                className="w-full h-full border-0 grayscale saturate-150 contrast-125"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Side Luxury Reservation Form */}
          <div className="lg:col-span-7 bg-[#FFF8F0] p-8 md:p-12 rounded-3xl border border-gold/20 shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div>
              <span className="font-marathi text-maroon text-base font-bold tracking-widest block mb-1">
                ।। टेबल आरक्षित करा, आनंद द्विगुणित करा ।।
              </span>
              <span className="font-serif text-xs text-gold tracking-[0.25em] uppercase font-bold block mb-3">
                SECURE YOUR TABLE
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-wood font-bold tracking-normal leading-tight">
                Luxury Table Booking
              </h2>
              <p className="font-sans text-dark-brown/70 text-sm mt-3 mb-8 font-light">
                Secure your family's heritage dining table. We will set aside our finest wooden seating and coordinate your customized specifications.
              </p>

              {/* Form Element */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Name Input */}
                  <div className="relative">
                    <label className="block text-xs font-serif font-bold text-wood tracking-widest uppercase mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gold absolute left-3 top-1/2 transform -translate-y-1/2" />
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Rajesh Patil"
                        className="w-full pl-10 pr-4 py-3 bg-beige/45 border border-gold/35 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon focus:ring-1 focus:ring-maroon transition-all text-dark-brown placeholder-dark-brown/40"
                      />
                    </div>
                  </div>

                  {/* Phone Input */}
                  <div className="relative">
                    <label className="block text-xs font-serif font-bold text-wood tracking-widest uppercase mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-gold absolute left-3 top-1/2 transform -translate-y-1/2" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full pl-10 pr-4 py-3 bg-beige/45 border border-gold/35 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon focus:ring-1 focus:ring-maroon transition-all text-dark-brown placeholder-dark-brown/40"
                      />
                    </div>
                  </div>

                  {/* Guests Selector */}
                  <div className="relative">
                    <label className="block text-xs font-serif font-bold text-wood tracking-widest uppercase mb-2">
                      Number of Guests
                    </label>
                    <div className="relative">
                      <Users className="w-4 h-4 text-gold absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-beige/45 border border-gold/35 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon focus:ring-1 focus:ring-maroon transition-all text-dark-brown appearance-none cursor-pointer"
                      >
                        <option value="1">1 Person</option>
                        <option value="2">2 Persons (Couple)</option>
                        <option value="4">4 Persons (Standard Family)</option>
                        <option value="6">6 Persons (Large Family)</option>
                        <option value="8">8 Persons (Party Panel)</option>
                        <option value="10">10+ Persons (Joint Family Celebration)</option>
                      </select>
                    </div>
                  </div>

                  {/* Date Input */}
                  <div className="relative">
                    <label className="block text-xs font-serif font-bold text-wood tracking-widest uppercase mb-2">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-gold absolute left-3 top-1/2 transform -translate-y-1/2" />
                      <input
                        type="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-beige/45 border border-gold/35 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon focus:ring-1 focus:ring-maroon transition-all text-dark-brown cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Time Selector */}
                  <div className="relative md:col-span-2">
                    <label className="block text-xs font-serif font-bold text-wood tracking-widest uppercase mb-2">
                      Preferred Dinner / Lunch Slot
                    </label>
                    <div className="relative">
                      <Clock className="w-4 h-4 text-gold absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-beige/45 border border-gold/35 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon focus:ring-1 focus:ring-maroon transition-all text-dark-brown appearance-none cursor-pointer"
                      >
                        <optgroup label="Lunch Slots">
                          <option value="11:30">11:30 AM (Early Lunch)</option>
                          <option value="12:30">12:30 PM</option>
                          <option value="13:30">01:30 PM (Peak Lunch)</option>
                          <option value="14:30">02:30 PM</option>
                        </optgroup>
                        <optgroup label="Dinner Slots">
                          <option value="19:00">07:00 PM (Early Dinner)</option>
                          <option value="19:30">07:30 PM</option>
                          <option value="20:30">08:30 PM (Peak Dinner)</option>
                          <option value="21:30">09:30 PM</option>
                          <option value="22:00">10:00 PM (Late Dinner)</option>
                        </optgroup>
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div className="relative md:col-span-2">
                    <label className="block text-xs font-serif font-bold text-wood tracking-widest uppercase mb-2">
                      Special Requests (Jain Preparation, High-Chair, Anniversary setup)
                    </label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 text-gold absolute left-3 top-4" />
                      <textarea
                        name="specialRequest"
                        value={formData.specialRequest}
                        onChange={handleChange}
                        placeholder="e.g. Please arrange a baby high-chair, and prepare 2 thalis strictly in Satvik Jain style."
                        rows={3}
                        className="w-full pl-10 pr-4 py-3 bg-beige/45 border border-gold/35 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon focus:ring-1 focus:ring-maroon transition-all text-dark-brown placeholder-dark-brown/40 resize-none"
                      />
                    </div>
                  </div>

                </div>

                {/* Submit button with loader */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-gradient-to-r from-gold to-yellow-500 hover:from-maroon hover:to-red-950 text-dark-brown hover:text-cream font-serif font-bold tracking-widest text-sm rounded-xl border border-gold/50 shadow-[0_10px_30px_rgba(212,175,55,0.25)] hover:shadow-[0_10px_30px_rgba(110,44,44,0.3)] transition-all duration-500 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-dark-brown border-t-transparent rounded-full animate-spin" />
                      <span>PREPARING YOUR RECEIPT...</span>
                    </div>
                  ) : (
                    <span>CONFIRM TABLE RESERVATION</span>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* Success Modal Lightbox Overlay */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="bg-[#FFF8F0] rounded-3xl border-2 border-gold max-w-lg w-full overflow-hidden shadow-2xl relative"
            >
              {/* Header Wood Pattern background */}
              <div className="bg-wood p-8 text-center text-cream border-b border-gold/40 relative">
                <button
                  onClick={handleCloseSuccess}
                  className="absolute top-4 right-4 text-cream/70 hover:text-gold transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="w-14 h-14 bg-maroon rounded-full border-2 border-gold flex items-center justify-center mx-auto mb-4 text-gold shadow-lg">
                  <CheckCircle2 className="w-8 h-8 text-gold fill-current" />
                </div>
                <h3 className="font-serif text-xl md:text-2xl font-bold tracking-wide">Table Reserved Successfully!</h3>
                <p className="font-marathi text-gold text-sm font-semibold tracking-wider mt-1">।। अतिथी देवो भव: ।।</p>
              </div>

              {/* Booking Voucher Slip Body */}
              <div className="p-6 md:p-8 space-y-6">
                <p className="font-sans text-dark-brown/80 text-sm font-light text-center leading-relaxed">
                  Namaste <strong className="font-semibold text-wood">{formData.name}</strong>, your table is securely reserved at Hotel Malhar, Bhusawal. We look forward to serving your family.
                </p>

                {/* Receipt fields */}
                <div className="bg-beige/65 p-5 rounded-2xl border border-gold/15 space-y-3.5">
                  <div className="flex justify-between text-xs border-b border-gold/10 pb-2">
                    <span className="font-serif font-bold text-dark-brown/65 uppercase tracking-wider">Booking Code</span>
                    <span className="font-sans font-black text-maroon text-sm">{bookingCode}</span>
                  </div>
                  
                  <div className="flex justify-between text-xs border-b border-gold/10 pb-2">
                    <span className="font-serif font-bold text-dark-brown/65 uppercase tracking-wider">Guest Count</span>
                    <span className="font-sans font-bold text-wood">{formData.guests} People</span>
                  </div>

                  <div className="flex justify-between text-xs border-b border-gold/10 pb-2">
                    <span className="font-serif font-bold text-dark-brown/65 uppercase tracking-wider">Preferred Slot</span>
                    <span className="font-sans font-bold text-wood">{formData.date} at {formData.time}</span>
                  </div>

                  <div className="flex justify-between text-xs border-b border-gold/10 pb-2">
                    <span className="font-serif font-bold text-dark-brown/65 uppercase tracking-wider">Contact Number</span>
                    <span className="font-sans font-bold text-wood">{formData.phone}</span>
                  </div>

                  {formData.specialRequest && (
                    <div className="text-left text-[11px] pt-1">
                      <span className="font-serif font-bold text-dark-brown/65 uppercase tracking-wider block mb-1">Custom Request</span>
                      <p className="font-sans text-dark-brown/80 leading-relaxed italic">"{formData.specialRequest}"</p>
                    </div>
                  )}
                </div>

                <div className="text-center">
                  <p className="text-[11px] text-dark-brown/60 font-sans font-light">
                    A confirmation SMS voucher with directions is dispatched to your mobile.
                  </p>
                </div>

                <button
                  onClick={handleCloseSuccess}
                  className="w-full py-3 bg-maroon hover:bg-wood text-cream font-serif font-bold tracking-widest text-xs uppercase rounded-xl border border-gold/25 shadow-md transition-all cursor-pointer text-center"
                >
                  DISMISS VOUCHER
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
