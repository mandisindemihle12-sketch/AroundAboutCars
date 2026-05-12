/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Send, MessageCircle, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { fleet } from '../data/fleet';

export default function Book() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    pickupDate: '',
    returnDate: '',
    carType: 'Economy',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `*NEW BOOKING REQUEST*\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Vehicle:* ${formData.carType}\n*Period:* ${formData.pickupDate} to ${formData.returnDate}`;
    window.open(`https://wa.me/27214224022?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-secondary">
      <div className="max-w-3xl mx-auto px-4 md:px-0">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-primary/5 border border-gray-100">
          <div className="text-center mb-12">
            <span className="bg-orange-50 text-accent font-black px-4 py-2 rounded-full text-[10px] uppercase tracking-[0.2em] mb-4 inline-block">Booking Request</span>
            <h1 className="text-4xl md:text-5xl font-display font-black text-primary mb-4">Let's Get You Rolling.</h1>
            <p className="text-gray-500 font-medium">Complete the form below and our team will confirm availability within 60 minutes via WhatsApp.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 pl-4">Full Name</label>
                <input 
                  type="text" 
                  required 
                  className="w-full bg-secondary p-5 rounded-2xl focus:ring-2 ring-accent/20 outline-none font-bold"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 pl-4">Phone Number</label>
                <input 
                  type="tel" 
                  required 
                  className="w-full bg-secondary p-5 rounded-2xl focus:ring-2 ring-accent/20 outline-none font-bold"
                  placeholder="e.g. 021 422 4022"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400 pl-4">Email Address</label>
              <input 
                type="email" 
                required 
                className="w-full bg-secondary p-5 rounded-2xl focus:ring-2 ring-accent/20 outline-none font-bold"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 pl-4">Pickup Date</label>
                <input 
                  type="date" 
                  required 
                  className="w-full bg-secondary p-5 rounded-2xl focus:ring-2 ring-accent/20 outline-none font-bold"
                  value={formData.pickupDate}
                  onChange={(e) => setFormData({...formData, pickupDate: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 pl-4">Return Date</label>
                <input 
                  type="date" 
                  required 
                  className="w-full bg-secondary p-5 rounded-2xl focus:ring-2 ring-accent/20 outline-none font-bold"
                  value={formData.returnDate}
                  onChange={(e) => setFormData({...formData, returnDate: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400 pl-4">Interested Vehicle Type</label>
              <select 
                className="w-full bg-secondary p-5 rounded-2xl focus:ring-2 ring-accent/20 outline-none font-bold appearance-none cursor-pointer"
                value={formData.carType}
                onChange={(e) => setFormData({...formData, carType: e.target.value})}
              >
                <option>Economy</option>
                <option>SUV</option>
                <option>Bakkie</option>
                <option>Luxury</option>
              </select>
            </div>

            <div className="bg-orange-50 p-6 rounded-3xl flex gap-4 items-start border border-accent/10">
              <AlertCircle className="text-accent shrink-0" size={20} />
              <p className="text-xs text-primary/70 font-medium leading-relaxed">
                <span className="font-bold text-primary block mb-1 uppercase tracking-tight">Important Notice:</span>
                This is a booking request. No payment is required now. We will contact you shortly to confirm the availability of your selected vehicle class for the requested dates.
              </p>
            </div>

            <button 
              type="submit" 
              className="w-full bg-accent text-white p-6 rounded-3xl font-black text-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-accent/30"
            >
              <MessageCircle size={24} />
              <span>Submit via WhatsApp</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
