import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

export default function Hero() {
  const [typedText1, setTypedText1] = useState("");
  const [typedText2, setTypedText2] = useState("");
  const fullText1 = "Transforming Ideas Into ";
  const fullText2 = "Powerful Designs";
  const scrollTo = useSmoothScroll();

  useEffect(() => {
    let currentText1 = "";
    let currentText2 = "";
    let currentIndex = 0;
    const totalLength = fullText1.length + fullText2.length;

    const interval = setInterval(() => {
      if (currentIndex < fullText1.length) {
        currentText1 += fullText1[currentIndex];
        setTypedText1(currentText1);
      } else if (currentIndex < totalLength) {
        currentText2 += fullText2[currentIndex - fullText1.length];
        setTypedText2(currentText2);
      } else {
        clearInterval(interval);
      }
      currentIndex++;
    }, 75); // Slightly slower for readability

    return () => clearInterval(interval);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    scrollTo(e, id);
  };


  return (
    <section id="home" className="relative min-h-screen pt-24 pb-12 flex flex-col justify-center px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 dot-grid pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full flex-grow flex flex-col justify-center navy-gradient rounded-3xl p-6 sm:p-12 md:p-20 relative overflow-hidden shadow-card-shadow">
        {/* Background Shapes */}
        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-brand-orange opacity-20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-100px] left-[10%] w-96 h-96 bg-blue-400 opacity-10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-2 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange text-sm font-semibold tracking-wider uppercase mb-2">
              Creative Agency & Digital Solutions
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-white tracking-tight leading-tight max-w-5xl mx-auto px-2 break-words">
              {typedText1}
              <br className="hidden md:block" />
              <span className="text-brand-orange">{typedText2}</span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block w-[3px] sm:w-[4px] h-[0.9em] bg-brand-orange align-middle ml-1 sm:ml-2 -mt-1 sm:-mt-2"
              />
            </h1>
            
            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto font-normal leading-relaxed opacity-80">
              Professional Graphic Design, Video Editing, Motion Graphics, Website Development, and Digital Branding Solutions.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a 
                href="#portfolio" 
                onClick={(e) => handleScrollTo(e, '#portfolio')}
                className="w-full sm:w-auto px-8 py-4 bg-brand-orange hover:bg-orange-500 text-white font-bold rounded-xl transition-all duration-300 shadow-xl flex items-center justify-center gap-2"
              >
                Get Started Today
              </a>
              <a 
                href="#contact" 
                onClick={(e) => handleScrollTo(e, '#contact')}
                className="w-full sm:w-auto px-8 py-4 border border-white/20 text-white font-bold rounded-xl glass hover:bg-white/10 transition-all duration-300 flex items-center justify-center"
              >
                Contact Me
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
