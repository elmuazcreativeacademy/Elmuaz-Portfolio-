import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeProvider';
import Home from './pages/Home';

export default function App() {
  return (
    <ThemeProvider>
      <HelmetProvider>
        
          
            <Home />
          
        
      </HelmetProvider>
    </ThemeProvider>
  );
}
