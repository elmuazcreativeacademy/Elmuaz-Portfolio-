import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Send, Loader2, CheckCircle, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFeedback('Thank you! Your message has been sent successfully.');
        setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setFeedback(data.message || data.error || 'Failed to send message.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
      setFeedback('An unexpected error occurred. Please try again later.');
    }

    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <motion.section 
      id="contact" 
      className="py-24 bg-transparent"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-5/12 space-y-8"
          >
            <div>
              <h2 className="text-xs font-bold tracking-widest text-brand-orange uppercase mb-4">Get in touch</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-brand-navy dark:text-white mb-6 leading-tight">
                Let's Work Together
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                Ready to elevate your brand's visual identity? Reach out today to discuss your project requirements and receive a custom solution.
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-gray-200 dark:border-slate-700">
              <a href="tel:09115109589" className="group flex items-center gap-4 hover:opacity-80 transition-opacity cursor-pointer w-fit">
                <div className="w-12 h-12 rounded-xl bg-brand-orange/10 group-hover:bg-brand-orange group-hover:text-white flex items-center justify-center text-brand-orange shrink-0 transition-all duration-300 relative">
                  <Phone size={24} className="group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute -top-1 -right-1 bg-white dark:bg-slate-900 rounded-full p-0.5 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight size={12} className="text-brand-orange dark:text-brand-orange" />
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 mb-0.5 leading-tight uppercase tracking-widest">Call / WhatsApp</p>
                  <p className="text-sm sm:text-base font-bold text-brand-navy dark:text-white whitespace-nowrap">09115109589</p>
                </div>
              </a>
              
              <a href="mailto:elmuazdesignservices@gmail.com" className="group flex items-center gap-4 hover:opacity-80 transition-opacity cursor-pointer w-fit overflow-hidden">
                <div className="w-12 h-12 rounded-xl bg-brand-orange/10 group-hover:bg-brand-orange group-hover:text-white flex items-center justify-center text-brand-orange shrink-0 transition-all duration-300 relative">
                  <Mail size={24} className="group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute -top-1 -right-1 bg-white dark:bg-slate-900 rounded-full p-0.5 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight size={12} className="text-brand-orange dark:text-brand-orange" />
                  </div>
                </div>
                <div className="flex flex-col justify-center overflow-hidden">
                  <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 mb-0.5 leading-tight uppercase tracking-widest">Email Address</p>
                  <p className="text-sm sm:text-base font-bold text-brand-navy dark:text-white whitespace-nowrap overflow-hidden text-ellipsis">elmuazdesignservices@gmail.com</p>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <div className="navy-gradient rounded-3xl p-8 md:p-10 shadow-card-shadow text-white">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <input 
                      type="text" 
                      id="fullName" 
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all text-white placeholder-white/50"
                      placeholder="Full Name *"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      id="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all text-white placeholder-white/50"
                      placeholder="Email Address *"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all text-white placeholder-white/50"
                      placeholder="Phone Number"
                    />
                  </div>
                  <div>
                    <input 
                      type="text" 
                      id="subject" 
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all text-white placeholder-white/50"
                      placeholder="Subject"
                    />
                  </div>
                </div>

                <div>
                  <textarea 
                    id="message" 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all resize-none text-white placeholder-white/50"
                    placeholder="Project Details *"
                  />
                </div>

                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 bg-green-50 text-green-700 border border-green-200 rounded-lg flex items-center gap-2"
                    >
                      <CheckCircle size={20} />
                      <span className="font-medium text-sm">{feedback}</span>
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg"
                    >
                      <span className="font-medium text-sm">{feedback}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="w-full bg-brand-navy hover:bg-brand-orange text-white font-bold py-4 px-8 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <>
                      Send Message
                      <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
