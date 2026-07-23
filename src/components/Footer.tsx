import React from 'react';
import { Facebook, Instagram, ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

export default function Footer() {
  const scrollTo = useSmoothScroll();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    scrollTo(e, href);
  };

  return (
    <footer className="w-full bg-[#060a1f] text-white pt-16 pb-8 border-t border-[#1a224a] mt-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex flex-col justify-center">
              <span className="font-extrabold tracking-tighter text-2xl text-white leading-none">
                ELMUAZ
              </span>
              <span className="text-brand-orange text-xs font-bold tracking-wider mt-1">
                DESIGN SERVICES
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Transforming ideas into powerful digital experiences. We specialize in graphic design, motion graphics, and web development to elevate your brand.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.facebook.com/elmuaz.design" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-brand-orange flex items-center justify-center transition-colors text-white" aria-label="Facebook">
                <Facebook size={18} strokeWidth={2} />
              </a>
              <a href="https://www.instagram.com/elmuaz_design_services?igsh=MTloNWFiNXNobjJkZg==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-brand-orange flex items-center justify-center transition-colors text-white" aria-label="Instagram">
                <Instagram size={18} strokeWidth={2} />
              </a>
              <a href="https://vm.tiktok.com/ZS9rH7U4Aq96f-J3tZM/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-brand-orange flex items-center justify-center transition-colors text-white" aria-label="TikTok">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="w-4 h-4 fill-current">
                  <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="text-gray-400 hover:text-brand-orange transition-colors text-sm font-medium">Home</a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleScrollTo(e, '#about')} className="text-gray-400 hover:text-brand-orange transition-colors text-sm font-medium">About Us</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleScrollTo(e, '#services')} className="text-gray-400 hover:text-brand-orange transition-colors text-sm font-medium">Our Services</a>
              </li>
              <li>
                <a href="#portfolio" onClick={(e) => handleScrollTo(e, '#portfolio')} className="text-gray-400 hover:text-brand-orange transition-colors text-sm font-medium">Portfolio</a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleScrollTo(e, '#contact')} className="text-gray-400 hover:text-brand-orange transition-colors text-sm font-medium">Contact</a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Our Services</h3>
            <ul className="space-y-4">
              <li className="text-gray-400 text-sm font-medium">Graphic Design</li>
              <li className="text-gray-400 text-sm font-medium">Video Editing</li>
              <li className="text-gray-400 text-sm font-medium">Motion Graphics</li>
              <li className="text-gray-400 text-sm font-medium">Website Development</li>
              <li className="text-gray-400 text-sm font-medium">Brand Identity</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm font-medium">
                <Phone size={18} className="text-brand-orange shrink-0 mt-0.5" />
                <span>0911 510 9589</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm font-medium">
                <Mail size={18} className="text-brand-orange shrink-0 mt-0.5" />
                <a href="mailto:elmuazdesignservices@gmail.com" className="hover:text-brand-orange transition-colors break-all">
                  elmuazdesignservices@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm font-medium">
                <MapPin size={18} className="text-brand-orange shrink-0 mt-0.5" />
                <span>Nigeria</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1a224a] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs sm:text-sm font-medium tracking-wide">
            © {new Date().getFullYear()} Elmuaz Design Services. All Rights Reserved.
          </p>
          <button 
            onClick={scrollToTop} 
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-brand-orange text-white flex items-center justify-center transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
