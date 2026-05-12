/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="inline-block">
              <span className="text-2xl font-display font-bold">AroundAboutCars</span>
              <span className="text-accent text-[10px] uppercase tracking-widest block font-bold">Durban Central</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Providing flexible and affordable car hire in Durban since 1995. Whether it's for work or play, we've got the wheels for you.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-accent transition-colors"><Instagram size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-accent transition-colors"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-accent transition-colors"><Twitter size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/fleet" className="hover:text-accent transition-colors">Our Fleet</Link></li>
              <li><Link to="/book" className="hover:text-accent transition-colors">Book a Quote</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/faq" className="hover:text-accent transition-colors">FAQs</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Visit Us</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin className="text-accent shrink-0" size={18} />
                <span>222 Mahatma Gandhi Rd, Durban Central, 4001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-accent shrink-0" size={18} />
                <a href="tel:+27214224022" className="hover:text-white transition-colors">021 422 4022</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-accent shrink-0" size={18} />
                <a href="mailto:info@aroundaboutcars.com" className="hover:text-white transition-colors">info@aroundaboutcars.com</a>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="text-accent shrink-0" size={18} />
                <div>
                  <p>Mon - Fri: 8am - 5pm</p>
                  <p>Sat: 8am - 1pm</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Accreditation */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-lg mb-6">Trust & Safety</h3>
            <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-center space-x-4">
              <div className="bg-accent/20 p-2 rounded-lg">
                <ShieldCheck className="text-accent" size={24} />
              </div>
              <p className="text-xs leading-snug">Fully covered insurance & breakdown assistance included.</p>
            </div>
            <div className="pt-2">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Member of SAVRALA</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-[10px] text-gray-500 uppercase tracking-[0.2em] font-medium">
          © {new Date().getFullYear()} AroundAboutCars Durban. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
