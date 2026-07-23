import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { testimonials } from '../data';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.section 
      className="py-24 bg-transparent overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-brand-orange uppercase mb-4">Client Reviews</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-brand-navy dark:text-white mb-6 leading-tight">
            Trusted by Professionals
          </h3>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12 z-10 hidden sm:block">
            <button onClick={prev} className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 shadow-card-shadow flex items-center justify-center text-brand-navy dark:text-gray-100 hover:text-brand-orange dark:hover:text-brand-orange hover:shadow-xl transition-all">
              <ChevronLeft size={24} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 z-10 hidden sm:block">
            <button onClick={next} className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 shadow-card-shadow flex items-center justify-center text-brand-navy dark:text-gray-100 hover:text-brand-orange dark:hover:text-brand-orange hover:shadow-xl transition-all">
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="glass-card p-8 md:p-16 text-center relative max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex justify-center gap-1 mb-6 text-brand-orange">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={24} fill="currentColor" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-brand-navy dark:text-gray-100 font-medium leading-relaxed mb-8">
                  "{testimonials[currentIndex].text}"
                </p>
                <div>
                  <h4 className="text-lg font-bold text-brand-navy dark:text-white">{testimonials[currentIndex].name}</h4>
                  <p className="text-brand-orange text-sm font-medium">{testimonials[currentIndex].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
          <div className="flex justify-center mt-8 gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'bg-brand-orange w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
