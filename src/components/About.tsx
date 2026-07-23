import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const stats = [
    { label: "Years Experience", value: "4+" },
    { label: "Projects Completed", value: "250+" },
    { label: "Happy Clients", value: "125+" }
  ];

  return (
    <motion.section 
      id="about" 
      className="py-24 bg-transparent relative"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12"
          >
            <div className="glass-card mt-0 overflow-hidden relative p-8">
              <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-brand-orange opacity-10 rounded-full blur-3xl pointer-events-none" />
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-brand-navy shadow-lg relative z-10">
                <img 
                  src="https://i.ibb.co/NnmNjv5f/Screenshot-2025-12-12-22-24-10-28.jpg" 
                  alt="MUAZZAM S ABDULLAHI (ELMUAZ)" 
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-sm sm:text-base lg:text-[1.1rem] font-bold text-white mb-1 whitespace-nowrap tracking-tight">MUAZZAM S ABDULLAHI (ELMUAZ)</h3>
                  <p className="text-brand-orange text-sm font-medium">Founder/CEO</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-7/12 space-y-8 glass-card p-8 md:p-12"
          >
            <div>
              <h2 className="text-xs font-bold text-brand-orange uppercase tracking-widest mb-4">Who I Am</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-brand-navy dark:text-white mb-6 leading-tight">
                Designing with Purpose, Building with Passion.
              </h3>
              <div className="space-y-4 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                <p>
                  Hello, I'm MUAZZAM S ABDULLAHI (ELMUAZ), founder/CEO of Elmuaz Design Services.
                </p>
                <p>
                  I help businesses, schools, organizations, entrepreneurs, and brands create professional visual identities through creative design, video production, motion graphics, and digital solutions.
                </p>
                <p>
                  My mission is to deliver high-quality designs that help clients attract attention, build trust, and grow their businesses.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-6 border-t border-gray-100 dark:border-slate-700">
              {stats.map((stat, index) => (
                <div key={index} className="text-center sm:text-left">
                  <p className="text-3xl font-extrabold text-brand-navy dark:text-white mb-1">{stat.value}</p>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase font-bold tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
