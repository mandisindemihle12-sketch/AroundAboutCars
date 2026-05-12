/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { fleet, Car } from '../data/fleet';
import FleetCard from '../components/FleetCard';
import { Search, Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Fleet() {
  const [filter, setFilter] = useState<string>('All');
  const [search, setSearch] = useState('');

  const filteredFleet = fleet.filter(car => {
    const matchesType = filter === 'All' || car.type === filter;
    const matchesSearch = car.name.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  const categories = ['All', 'Economy', 'SUV', 'Bakkie', 'Luxury'];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-display font-black text-primary mb-6">Our Diverse Fleet</h1>
          <p className="text-gray-500 font-medium max-w-2xl mx-auto">From fuel-efficient city cars to rugged bakkies for the KZN terrain, we have the perfect vehicle for your journey.</p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-center bg-white p-4 rounded-3xl shadow-sm border border-gray-100">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search car model..." 
              className="w-full bg-secondary py-4 pl-12 pr-4 rounded-2xl focus:ring-2 ring-accent/20 outline-none font-medium transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button 
                onClick={() => setSearch('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
              >
                <X size={18} />
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-3 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            <div className="flex items-center gap-2 bg-secondary px-4 py-4 rounded-2xl text-gray-400">
              <Filter size={18} />
              <span className="text-xs font-black uppercase tracking-widest whitespace-nowrap">Filter By:</span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-4 rounded-2xl text-sm font-bold transition-all whitespace-nowrap ${
                  filter === cat ? 'bg-accent text-white shadow-lg shadow-accent/25' : 'bg-transparent text-gray-500 hover:bg-secondary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredFleet.length > 0 ? (
              filteredFleet.map((car) => (
                <div key={car.id}>
                  <FleetCard car={car} />
                </div>
              ))
            ) : (
              <div className="col-span-full py-32 text-center">
                <div className="text-6xl mb-6">🚗</div>
                <h3 className="text-2xl font-display font-bold text-primary mb-2">No cars found</h3>
                <p className="text-gray-500 font-medium">Try adjusting your filters or search terms.</p>
                <button 
                  onClick={() => {setFilter('All'); setSearch('')}}
                  className="mt-6 text-accent font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
