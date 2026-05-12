/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Users, Fuel, Wind, Briefcase, Info } from 'lucide-react';
import { Car } from '../data/fleet';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function FleetCard({ car }: { car: Car }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img 
          src={car.image} 
          alt={car.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-primary uppercase tracking-widest shadow-sm">
            {car.type}
          </span>
        </div>
        <div className="absolute top-4 right-4 group-hover:translate-x-1 transition-transform">
          <div className="bg-accent text-white p-2 rounded-full shadow-lg">
            <Info size={16} />
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-display font-bold text-primary group-hover:text-accent transition-colors">{car.name}</h3>
            <p className="text-xs text-gray-500 font-medium">Or similar vehicle</p>
          </div>
          <div className="text-right">
            <span className="text-sm text-gray-400 font-medium uppercase tracking-tighter">From</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-display font-black text-primary">R{car.price}</span>
              <span className="text-xs text-gray-400 font-bold uppercase">/Day</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-y-3 mb-8">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Users size={16} className="text-gray-400" />
            <span>{car.seats} Seats</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Fuel size={16} className="text-gray-400" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Wind size={16} className="text-gray-400" />
            <span>A/C Included</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Briefcase size={16} className="text-gray-400" />
            <span>{car.luggage} Cases</span>
          </div>
        </div>

        <Link 
          to="/book" 
          className="block w-full bg-primary text-white text-center py-4 rounded-2xl font-bold hover:bg-accent transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-primary/10"
        >
          Book Now
        </Link>
      </div>
    </motion.div>
  );
}
