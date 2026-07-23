import React from 'react';
import { motion } from 'motion/react';
import { processSteps } from '../data';

export default function Process() {
  return (
    <motion.section 
      className="py-24 bg-transparent relative"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold tracking-widest text-brand-orange uppercase mb-4">My Process</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-brand-navy dark:text-white">
            How Value is Created
          </h3>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute top-[45px] left-[50px] right-[50px] h-0.5 bg-gray-200 dark:bg-slate-700">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.2 }}
              className="h-full bg-brand-orange" 
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative flex flex-row lg:flex-col items-center gap-6 lg:gap-8 glass-card sm:bg-transparent sm:dark:bg-transparent sm:shadow-none sm:dark:shadow-none sm:dark:border-transparent sm:p-0"
              >
                <div className="w-[60px] h-[60px] lg:w-[90px] lg:h-[90px] shrink-0 rounded-full bg-white dark:bg-slate-800 border-4 border-brand-orange shadow-lg flex items-center justify-center text-xl lg:text-3xl font-extrabold text-brand-navy dark:text-white relative z-10">
                  {step.step}
                </div>
                <div className="lg:text-center mt-0 sm:mt-4">
                  <h4 className="text-xl font-bold text-brand-navy dark:text-white mb-2">{step.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 lg:px-2 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
