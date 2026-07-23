import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import Process from '../components/Process';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ScrollProgress from '../components/ScrollProgress';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-white dark:bg-brand-navy flex flex-col items-center justify-center pointer-events-none"
          >
            <img src="https://i.ibb.co/FkQsfd8Z/file-000000002d7081f4a48c8efff8b031f1.png" alt="Elmuaz Design Services" className="h-32 sm:h-40 w-auto mb-8 animate-pulse object-contain" />
            <div className="w-12 h-12 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="min-h-screen flex flex-col font-sans text-gray-900 dark:text-gray-100 selection:bg-brand-orange selection:text-white transition-colors duration-300"
      >
        <ScrollProgress />
        <Helmet>
        <title>Elmuaz Design Services | Graphic Design & Web Development</title>
        <meta name="description" content="Professional Graphic Design, Video Editing, Motion Graphics, Website Development, and Digital Branding Solutions in Nigeria." />
        <meta name="keywords" content="Graphic Designer in Nigeria, Professional Logo Designer, Flyer Design Services, Video Editing Services, Motion Graphics Designer, Website Developer Nigeria, Branding Services" />
        
        <meta property="og:title" content="Elmuaz Design Services" />
        <meta property="og:description" content="Transforming Ideas Into Powerful Designs. Professional creative solutions." />
        <meta property="og:type" content="website" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "name": "Elmuaz Design Services",
            "founder": {
              "@type": "Person",
              "name": "MUAZZAM S ABDULLAHI (ELMUAZ)"
            },
            "description": "Professional Graphic Design, Video Editing, Motion Graphics, Website Development, and Digital Branding Solutions.",
            "telephone": "09115109589",
            "email": "elmuazdesignservices@gmail.com",
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "NG"
            }
          })}
        </script>
      </Helmet>
      
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Features />
        <Testimonials />
        <Process />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </motion.div>
    </>
  );
}
