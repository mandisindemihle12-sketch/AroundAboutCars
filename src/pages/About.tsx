/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MapPin, Users, History, CheckCircle2, Phone, Mail } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24 bg-secondary min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-display font-black text-primary mb-6">About Us</h1>
          <p className="text-gray-500 font-medium max-w-3xl mx-auto leading-relaxed">
            Durban's premier local car hire service with over 25 years of experience. We pride ourselves on transparent pricing, flexible terms, and a fleet that fits your lifestyle.
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 flex flex-col gap-6">
            <div className="bg-accent/10 p-4 rounded-2xl w-fit text-accent">
              <History size={32} />
            </div>
            <h2 className="text-3xl font-display font-black text-primary">Our Legacy</h2>
            <p className="text-gray-500 leading-relaxed font-medium">
              Established in 1995, AroundAboutCars was born out of a desire to provide travelers with an affordable, honest alternative to global rental conglomerates. We began with just a few cars and a small office in Cape Town, and today we're proud to be a staple in Durban's transportation landscape.
            </p>
          </div>
          <div className="bg-primary p-10 rounded-[3rem] shadow-sm flex flex-col gap-6 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 -mr-10 -mt-10 opacity-10">
                <Users size={200} />
             </div>
            <div className="bg-accent p-4 rounded-2xl w-fit text-white">
              <Users size={32} />
            </div>
            <h2 className="text-3xl font-display font-black">Our Team</h2>
            <p className="text-gray-300 leading-relaxed font-medium">
              Our Durban branch is staffed by local KZN experts who know the region inside out. Whether you need the best route to the Midlands or the most fuel-efficient car for a coastal drive, our team is here to ensure your journey is seamless.
            </p>
          </div>
        </div>

        {/* Quality Promises */}
        <div className="mb-24">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-display font-black text-primary">Our Reliable Promise</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                    "No hidden booking fees",
                    "Unlimited KM options available",
                    "Full insurance coverage",
                    "24/7 Breakdown assistance",
                    "Flexible drop-off points",
                    "Competitive local rates"
                ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-gray-100">
                        <CheckCircle2 className="text-accent" />
                        <span className="font-bold text-primary">{item}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* Contact/Map Section */}
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-10 md:p-16 flex flex-col justify-center">
                    <h2 className="text-3xl font-display font-black text-primary mb-8">Visit Our Branch</h2>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-secondary p-3 rounded-xl text-accent"><MapPin size={24} /></div>
                            <div>
                                <h4 className="font-bold text-primary">Location</h4>
                                <p className="text-sm text-gray-500">222 Mahatma Gandhi Rd, Durban Central, 4001</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-secondary p-3 rounded-xl text-accent"><Phone size={24} /></div>
                            <div>
                                <h4 className="font-bold text-primary">Phone</h4>
                                <a href="tel:+27214224022" className="text-sm text-gray-500 hover:text-accent">021 422 4022</a>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-secondary p-3 rounded-xl text-accent"><Mail size={24} /></div>
                            <div>
                                <h4 className="font-bold text-primary">Email</h4>
                                <a href="mailto:info@aroundaboutcars.com" className="text-sm text-gray-500 hover:text-accent">info@aroundaboutcars.com</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="h-96 lg:h-auto bg-gray-100 relative grayscale hover:grayscale-0 transition-all duration-700">
                    {/* Placeholder for Map */}
                    <img 
                        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" 
                        alt="Map" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-4">
                            <div className="bg-accent p-3 rounded-xl text-white"><MapPin /></div>
                            <div>
                                <div className="font-black text-primary">Find Us Here</div>
                                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Mahatma Gandhi Rd</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
