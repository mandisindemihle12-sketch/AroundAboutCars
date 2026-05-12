/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi AroundAboutCars! I have an inquiry.\nName: ${formData.name}\nSubject: ${formData.subject}\nMessage: ${formData.message}`;
    window.open(`https://wa.me/27214224022?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="pt-32 pb-24 bg-secondary min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-display font-black text-primary mb-6">Contact Our Team</h1>
          <p className="text-gray-500 font-medium max-w-2xl mx-auto">We're here to help you get on the road. Reach out via form, phone, or visit our central Durban office.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-start gap-6 group hover:shadow-xl transition-all">
                <div className="bg-orange-50 p-4 rounded-2xl text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <Phone size={24} />
                </div>
                <div>
                    <h3 className="font-display font-bold text-primary mb-1">Call Us</h3>
                    <p className="text-sm text-gray-500 mb-2">General inquiries and bookings.</p>
                    <a href="tel:+27214224022" className="font-black text-accent">021 422 4022</a>
                </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-start gap-6 group hover:shadow-xl transition-all">
                <div className="bg-orange-50 p-4 rounded-2xl text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <Mail size={24} />
                </div>
                <div>
                    <h3 className="font-display font-bold text-primary mb-1">Email Support</h3>
                    <p className="text-sm text-gray-500 mb-2">Send us your documents or queries.</p>
                    <a href="mailto:info@aroundaboutcars.com" className="font-black text-accent">info@aroundaboutcars.com</a>
                </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-start gap-6 group hover:shadow-xl transition-all">
                <div className="bg-orange-50 p-4 rounded-2xl text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <MapPin size={24} />
                </div>
                <div>
                    <h3 className="font-display font-bold text-primary mb-1">Office Location</h3>
                    <p className="text-sm text-gray-500 mb-2">222 Mahatma Gandhi Rd.</p>
                    <span className="font-black text-accent">Durban Central, 4001</span>
                </div>
            </div>

             <div className="bg-primary p-8 rounded-[2.5rem] shadow-sm text-white flex items-start gap-6">
                <div className="bg-accent p-4 rounded-2xl">
                    <Clock size={24} />
                </div>
                <div>
                    <h3 className="font-display font-bold mb-1">Business Hours</h3>
                    <div className="text-xs text-gray-400 font-bold uppercase tracking-widest leading-loose">
                        <p>Mon - Fri: 08:00 - 17:00</p>
                        <p>Sat: 08:00 - 13:00</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-[3rem] p-8 md:p-16 shadow-sm border border-gray-100 min-h-[600px] flex flex-col">
            <div className="mb-10">
                <h2 className="text-3xl font-display font-black text-primary mb-2">Send a Message</h2>
                <p className="text-gray-500 font-medium">Quick responses guaranteed for all inquiries.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 flex-grow flex flex-col">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 pl-4">Your Name</label>
                        <input 
                            type="text" 
                            required 
                            className="w-full bg-secondary p-5 rounded-2xl focus:ring-2 ring-accent/20 outline-none font-bold placeholder:text-gray-300"
                            placeholder="John Smith"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 pl-4">Email Address</label>
                        <input 
                            type="email" 
                            required 
                            className="w-full bg-secondary p-5 rounded-2xl focus:ring-2 ring-accent/20 outline-none font-bold placeholder:text-gray-300"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 pl-4">Subject</label>
                    <input 
                        type="text" 
                        required 
                        className="w-full bg-secondary p-5 rounded-2xl focus:ring-2 ring-accent/20 outline-none font-bold placeholder:text-gray-300"
                        placeholder="e.g. Long-term rental inquiry"
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    />
                </div>

                <div className="space-y-2 flex-grow">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 pl-4">Message</label>
                    <textarea 
                        required 
                        rows={6}
                        className="w-full bg-secondary p-5 rounded-2xl focus:ring-2 ring-accent/20 outline-none font-bold placeholder:text-gray-300 resize-none h-full"
                        placeholder="How can we help you today?"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                    />
                </div>

                <button 
                    type="submit" 
                    className="w-full bg-accent text-white p-6 rounded-3xl font-black text-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-accent/30 mt-6"
                >
                    <MessageCircle size={24} />
                    <span>Send via WhatsApp</span>
                </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
