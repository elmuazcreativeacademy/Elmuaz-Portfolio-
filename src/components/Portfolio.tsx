import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects as staticProjects } from '../data';
import { ArrowUpRight } from 'lucide-react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

const categories = ["All", ...Array.from(new Set(staticProjects.map((p) => p.category)))];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const scrollTo = useSmoothScroll();

  const filteredProjects = staticProjects.filter(
    (project) => filter === "All" || project.category === filter
  );


  return (
    <motion.section 
      id="portfolio" 
      className="py-24 bg-transparent relative"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-xs font-bold tracking-widest text-brand-orange uppercase mb-2">My Work</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-brand-navy dark:text-white">
              Recent Projects
            </h3>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                  filter === category
                    ? "bg-brand-navy dark:bg-brand-orange text-white shadow-md border-transparent"
                    : "bg-white dark:bg-slate-800 text-brand-navy dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-card-shadow dark:shadow-none dark:border dark:border-slate-700 hover:shadow-2xl hover:-translate-y-2 dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.5)] transition-all duration-500 flex flex-col"
              >
                <div className={`aspect-[4/3] overflow-hidden relative ${project.bgColor || 'bg-brand-navy'}`}>
                  <div className="absolute inset-0 bg-black/40 opacity-50 group-hover:opacity-20 z-10 transition-opacity duration-300"></div>
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className={`w-full h-full transition-transform duration-700 group-hover:scale-110 ${project.objectFit === 'contain' ? 'object-contain p-4' : 'object-cover'}`}
                  />
                  <div className="absolute inset-0 bg-brand-navy/80 dark:bg-slate-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm z-20">
                    <a href="#contact" onClick={(e) => scrollTo(e, '#contact')} className="w-14 h-14 bg-brand-orange rounded-full flex items-center justify-center text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-xl">
                      <ArrowUpRight size={24} strokeWidth={3} />
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-[10px] font-bold tracking-wider text-brand-orange uppercase mb-1">
                    {project.category}
                  </div>
                  <h4 className="text-xl font-bold text-brand-navy dark:text-white mb-2">
                    {project.title}
                  </h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  );
}
