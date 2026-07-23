import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const scrollTo = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false);
    scrollTo(e, href);
  };


  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'glass-nav py-3' : 'bg-white dark:bg-slate-900 py-4 border-b border-gray-200 dark:border-slate-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="flex items-center gap-3">
              <img src="https://i.ibb.co/FkQsfd8Z/file-000000002d7081f4a48c8efff8b031f1.png" alt="Elmuaz Design Services Logo" className="h-14 sm:h-16 lg:h-20 w-auto object-contain" />
              <div className="flex flex-col justify-center">
                <span className="font-extrabold tracking-tighter text-xl sm:text-2xl lg:text-3xl text-brand-navy dark:text-white leading-none">
                  ELMUAZ
                </span>
                <span className="text-brand-orange text-xs sm:text-sm lg:text-base font-bold tracking-wider mt-0.5">
                  DESIGN SERVICES
                </span>
              </div>
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-sm font-semibold text-gray-500 dark:text-gray-400">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="transition-colors hover:text-brand-orange"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-brand-navy dark:text-gray-100 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <a href="#portfolio" onClick={(e) => handleScrollTo(e, '#portfolio')} className="px-5 py-2.5 bg-brand-orange text-white text-sm font-bold rounded-full hover:shadow-lg transition-all">
              View Portfolio
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-brand-navy dark:text-gray-100 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-navy dark:text-gray-100"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 absolute top-full left-0 w-full overflow-hidden shadow-lg"
          >
            <div className="px-4 pt-4 pb-6 space-y-4">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="block text-brand-navy dark:text-gray-100 hover:text-brand-orange dark:hover:text-brand-orange font-semibold text-lg"
                >
                  {link.name}
                </a>
              ))}
              <a href="#portfolio" onClick={(e) => handleScrollTo(e, '#portfolio')} className="block w-full text-center px-5 py-3 mt-4 bg-brand-orange text-white text-base font-bold rounded-full hover:shadow-lg transition-all">
                View Portfolio
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
