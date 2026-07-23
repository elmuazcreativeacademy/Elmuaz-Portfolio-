import React from 'react';
import { motion } from 'motion/react';
import { PenTool, Video, Globe, MessageCircle } from 'lucide-react';
import { services as staticServices } from '../data';

const iconMap: Record<string, React.ReactNode> = {
  PenTool: <PenTool size={32} />,
  Video: <Video size={32} />,
  Globe: <Globe size={32} />,
};

export default function Services() {
  const displayServices = staticServices;

  return (
    <motion.section 
      id="services" 
      className="py-24 bg-transparent relative overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-brand-orange uppercase tracking-widest mb-4">What I Do</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-brand-navy dark:text-white mb-6 leading-tight">
            Comprehensive Digital Services for Modern Brands
          </h3>
          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            From striking graphics to robust web applications, we provide end-to-end solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-card gap-4"
            >
              <div className="flex justify-between items-center mb-2 border-b border-gray-100 dark:border-slate-700 pb-4">
                <h3 className="text-lg font-bold text-brand-navy dark:text-white">{service.title}</h3>
                <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                  {iconMap[service.icon] || <PenTool size={32} />}
                </div>
              </div>
              <div className="space-y-3">
                {service.items?.map((item: string, i: number) => {
                  const message = `Hello Elmuaz Design Services, I would like to request your "${item}" service. Please let me know the details.`;
                  const whatsappUrl = `https://wa.me/2349115109589?text=${encodeURIComponent(message)}`;
                  
                  return (
                    <a 
                      key={i} 
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-gray-200 dark:border-slate-600 shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-brand-orange/50 dark:hover:border-brand-orange/50 transition-all duration-300 group cursor-pointer"
                      title={`Inquire about ${item} on WhatsApp`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-brand-orange mt-0.5">•</span>
                        <span className="text-sm font-semibold text-gray-900 dark:text-gray-100 group-hover:text-brand-orange transition-colors">{item}</span>
                      </div>
                      <div className="bg-brand-orange/10 p-1.5 rounded-full group-hover:bg-brand-orange transition-colors shrink-0">
                        <MessageCircle size={14} className="text-brand-orange group-hover:text-white transition-colors" />
                      </div>
                    </a>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
