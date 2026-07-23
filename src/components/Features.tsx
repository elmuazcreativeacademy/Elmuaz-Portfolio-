import React from 'react';
import { motion } from 'motion/react';
import { Award, Clock, Tag, Lightbulb, MonitorSmartphone, Headphones, Smile, Sparkles } from 'lucide-react';
import { features } from '../data';

const iconMap: Record<string, React.ReactNode> = {
  Award: <Award size={24} />,
  Clock: <Clock size={24} />,
  Tag: <Tag size={24} />,
  Lightbulb: <Lightbulb size={24} />,
  MonitorSmartphone: <MonitorSmartphone size={24} />,
  Headphones: <Headphones size={24} />,
  Smile: <Smile size={24} />,
  Sparkles: <Sparkles size={24} />,
};

export default function Features() {
  return (
    <motion.section 
      className="py-24 bg-transparent relative"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="navy-gradient rounded-3xl p-8 md:p-16 lg:p-20 shadow-card-shadow text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange opacity-10 rounded-full blur-3xl pointer-events-none transform translate-x-1/3 -translate-y-1/3" />
          
          <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
            <h2 className="text-xs font-bold tracking-widest text-brand-orange uppercase mb-4">Why Choose Me</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              The Elmuaz Advantage
            </h3>
            <p className="text-xl text-blue-100/80 leading-relaxed">
              Combining creativity with strategy to deliver phenomenal results.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors duration-300 backdrop-blur-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-orange text-white flex items-center justify-center mb-4 shadow-lg shadow-brand-orange/20">
                  {iconMap[feature.icon]}
                </div>
                <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
                <p className="text-sm text-blue-100/70 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
