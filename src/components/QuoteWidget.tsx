/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Search, MapPin, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function QuoteWidget({ variant = 'horizontal' }: { variant?: 'horizontal' | 'vertical' }) {
  const [formData, setFormData] = useState({
    pickupDate: '',
    returnDate: '',
    vehicleClass: 'Economy',
  });

  const handleQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi! I'd like to get a quote for a ${formData.vehicleClass} car.\nPickup: ${formData.pickupDate}\nReturn: ${formData.returnDate}`;
    window.open(`https://wa.me/27214224022?text=${encodeURIComponent(text)}`, '_blank');
  };

  const containerClasses = variant === 'horizontal' 
    ? 'flex flex-col md:flex-row gap-4 p-4 md:p-6 bg-white shadow-2xl rounded-2xl md:rounded-full border border-gray-100 max-w-5xl mx-auto relative z-10 -mt-12'
    : 'flex flex-col gap-6 p-8 bg-white shadow-xl rounded-3xl border border-gray-100 w-full';

  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className={containerClasses}
    >
      <div className={`flex-1 grid grid-cols-1 ${variant === 'horizontal' ? 'md:grid-cols-3' : 'grid-cols-1'} gap-4`}>
        {/* Pickup */}
        <div className="flex flex-col group">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-4 mb-1">Pickup Date</label>
          <div className="flex items-center px-4 py-3 bg-secondary rounded-xl md:rounded-full group-focus-within:ring-2 ring-accent/20 transition-all">
            <Calendar size={18} className="text-accent mr-3" />
            <input 
              type="date" 
              className="bg-transparent text-sm font-bold w-full focus:outline-none"
              onChange={(e) => setFormData({...formData, pickupDate: e.target.value})}
              required
            />
          </div>
        </div>

        {/* Return */}
        <div className="flex flex-col group">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-4 mb-1">Return Date</label>
          <div className="flex items-center px-4 py-3 bg-secondary rounded-xl md:rounded-full group-focus-within:ring-2 ring-accent/20 transition-all">
            <Calendar size={18} className="text-accent mr-3" />
            <input 
              type="date" 
              className="bg-transparent text-sm font-bold w-full focus:outline-none"
              onChange={(e) => setFormData({...formData, returnDate: e.target.value})}
              required
            />
          </div>
        </div>

        {/* Vehicle Class */}
        <div className="flex flex-col group">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-4 mb-1">Vehicle Type</label>
          <div className="flex items-center px-4 py-3 bg-secondary rounded-xl md:rounded-full group-focus-within:ring-2 ring-accent/20 transition-all">
            <Search size={18} className="text-accent mr-3" />
            <select 
              className="bg-transparent text-sm font-bold w-full focus:outline-none appearance-none cursor-pointer"
              onChange={(e) => setFormData({...formData, vehicleClass: e.target.value})}
            >
              <option>Economy</option>
              <option>SUV</option>
              <option>Bakkie</option>
              <option>Luxury</option>
            </select>
          </div>
        </div>
      </div>

      <button 
        onClick={handleQuote}
        className={`bg-accent text-white font-display font-bold rounded-xl md:rounded-full px-10 py-4 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-accent/25 ${variant === 'vertical' ? 'w-full' : ''}`}
      >
        <span>Get Instant Quote</span>
        <ChevronRight size={18} />
      </button>
    </motion.div>
  );
}
