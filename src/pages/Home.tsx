/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Star, CheckCircle, ArrowRight, Shield, Award, MapPin, MessageCircle } from 'lucide-react';
import QuoteWidget from '../components/QuoteWidget';
import FleetCard from '../components/FleetCard';
import { fleet } from '../data/fleet';
import { Link } from 'react-router-dom';

export default function Home() {
  const featuredCars = fleet.slice(0, 3);

  const stats = [
    { label: 'Happy Clients', value: '15k+' },
    { label: 'Vehicles', value: '250+' },
    { label: 'Experience', value: '25y+' },
    { label: 'Rating', value: '4.8/5' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1621274403997-37aae1848bfa?auto=format&fit=crop&q=80&w=2000" 
            alt="Durban Beachfront" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:max-w-2xl px-4 md:px-0"
          >
            <span className="bg-accent/20 text-accent font-bold px-4 py-2 rounded-full text-xs uppercase tracking-widest mb-6 inline-block backdrop-blur-sm border border-accent/20">
              #1 Rated Car Hire in KZN
            </span>
            <h1 className="text-4xl md:text-7xl font-display font-black text-white leading-[1.1] mb-6">
              Durban's Trusted <br />
              <span className="text-accent underline decoration-white/20 underline-offset-8">Car Hire.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed font-medium">
              Flexible daily, weekly & monthly rentals from <span className="text-white font-bold">R350/day</span>. 
              Easy pickup at our Mahatma Gandhi Rd branch.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pb-10">
              <Link 
                to="/fleet" 
                className="bg-accent text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 transition-all shadow-xl shadow-accent/20"
              >
                View Our Fleet <ArrowRight size={20} />
              </Link>
              <Link 
                to="/book" 
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/20 transition-all text-center"
              >
                Book Now
              </Link>
            </div>

            <div className="flex items-center gap-6 justify-center md:justify-start">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img 
                    key={i} 
                    src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                    className="w-10 h-10 rounded-full border-2 border-primary" 
                    alt="User"
                  />
                ))}
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex text-accent">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                </div>
                <p className="text-xs text-gray-100 font-bold uppercase tracking-widest">3.7/5 Based on Reviews</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quote Widget Wrapper */}
      <section className="px-4 mb-24 relative z-20">
        <QuoteWidget />
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-black text-primary mb-6">Why AroundAboutCars?</h2>
            <p className="text-gray-500 font-medium">Since 1995, we've provided unmatched service with transparency at the core of everything we do.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MapPin, title: 'Central Location', desc: 'Find us at 222 Mahatma Gandhi Rd for easy pickup/drop-off.' },
              { icon: Shield, title: 'No Hidden Fees', desc: "What you see is what you pay. No shockers at the end of your trip." },
              { icon: Award, title: 'Personal Service', desc: "Speak directly with our Durban team. We treat you like family." },
              { icon: CheckCircle, title: 'Flexible Terms', desc: "Daily, weekly or monthly rentals with unlimited KM options." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-secondary hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all group"
              >
                <div className="bg-accent/10 p-4 rounded-2xl w-fit mb-6 group-hover:bg-accent group-hover:text-white transition-colors text-accent">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Highlights */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-display font-black text-primary mb-4">Our Fleet Favorites</h2>
              <p className="text-gray-500 font-medium tracking-tight">Explore a curated selection of our most popular Durban rental cars.</p>
            </div>
            <Link 
              to="/fleet" 
              className="group flex items-center gap-2 text-accent font-bold hover:translate-x-2 transition-transform"
            >
              View Full Fleet <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car) => (
              <div key={car.id}>
                <FleetCard car={car} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-4xl md:text-6xl font-display font-black text-accent mb-2">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest font-bold text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-black text-primary mb-6">What Our Clients Say</h2>
            <div className="flex justify-center items-center gap-2 text-accent mb-2">
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
            </div>
            <p className="font-bold text-primary">3.7/5 Average Google Rating</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
             {[
              { name: "John Doe", text: "Great service and the car was in perfect condition. Easy pickup at the Durban central office." },
              { name: "Sarah Smith", text: "Very affordable rates compared to the big brands. Loved the freedom of the unlimited KM option." },
              { name: "Michael Van Wyk", text: "Staff were friendly and helpful. Will definitely rent again for my next business trip to Durban." }
             ].map((review, i) => (
               <div key={i} className="p-8 rounded-3xl bg-secondary relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Star size={80} />
                 </div>
                 <p className="text-gray-600 mb-6 italic leading-relaxed font-medium">"{review.text}"</p>
                 <div className="font-bold text-primary">— {review.name}</div>
               </div>
             ))}
          </div>

          <div className="text-center">
             <a 
              href="https://g.page/r/CWjF-8V..." 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-secondary px-8 py-4 rounded-2xl font-bold text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
             >
               Leave a Review on Google <Star size={18} className="text-accent" />
             </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto bg-accent rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          
          <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-8 relative z-10 leading-tight">Ready to Hit the <br /> Durban Roads?</h2>
          <p className="text-white/80 font-medium mb-12 max-w-2xl mx-auto relative z-10">Don't wait! Our best rates are online. Secure your vehicle today and start your journey with peace of mind.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link to="/book" className="bg-white text-accent px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 active:scale-95 transition-all shadow-2xl">Book Now</Link>
            <a 
              href="https://wa.me/27214224022" 
              className="bg-primary text-white border border-white/20 px-10 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-2xl"
            >
              <MessageCircle /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
