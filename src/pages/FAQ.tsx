/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  { q: "What documents do I need to hire a car?", a: "You need a valid driver's license (South African or international with English translation), a valid ID or Passport, and a credit or debit card for the security deposit." },
  { q: "Is there a minimum rental period?", a: "Our minimum rental period is 24 hours. We also offer great rates for weekly and monthly rentals." },
  { q: "Do you offer one-way rentals?", a: "Yes! We specialize in one-way rentals between Durban, Cape Town, and other major South African cities. Drop-off fees may apply." },
  { q: "What is included in the daily rate?", a: "Our rates generally include standard insurance cover, 24/7 breakdown assistance, and a standard kilometer allowance (unlimited options available)." },
  { q: "Do you offer airport pickup?", a: "Yes, we offer convenient transfer services or vehicle meet-and-greets at King Shaka International Airport (DUR)." },
  { q: "Is a deposit required?", a: "Yes, a security deposit is held on your card during the rental. This is released once the vehicle is returned in its original condition." }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-secondary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex p-3 bg-accent/10 text-accent rounded-2xl mb-4">
            <HelpCircle size={24} />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-black text-primary mb-6">Got Questions?</h1>
          <p className="text-gray-500 font-medium">Everything you need to know about renting with AroundAboutCars in Durban.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`bg-white rounded-3xl overflow-hidden border transition-all ${openIndex === i ? 'border-accent/30 shadow-xl' : 'border-gray-100'}`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 text-left flex justify-between items-center group"
              >
                <span className={`font-bold transition-colors ${openIndex === i ? 'text-accent' : 'text-primary group-hover:text-accent'}`}>{faq.q}</span>
                {openIndex === i ? <ChevronUp className="text-accent" /> : <ChevronDown className="text-gray-400" />}
              </button>
              
              {openIndex === i && (
                <div className="px-6 pb-6 text-sm text-gray-500 leading-relaxed font-medium border-t border-secondary pt-4">
                  {faq.a}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Still have questions? */}
        <div className="mt-16 p-10 bg-primary rounded-3xl text-center text-white">
          <h3 className="text-2xl font-display font-bold mb-4">Still have questions?</h3>
          <p className="text-gray-400 mb-8 font-medium">Our friendly team is ready to assist you personally.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+27214224022" className="bg-accent px-8 py-4 rounded-2xl font-bold">Call 021 422 4022</a>
            <a href="mailto:info@aroundaboutcars.com" className="bg-white/10 px-8 py-4 rounded-2xl font-bold border border-white/20">Email Us</a>
          </div>
        </div>
      </div>
    </div>
  );
}
