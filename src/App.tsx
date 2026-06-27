import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Selection from './components/Selection';
import Story from './components/Story';
import MenuSection from './components/MenuSection';
import PrivateDining from './components/PrivateDining';
import ReservationForm from './components/ReservationForm';
import Testimonials from './components/Testimonials';
import LocationAndFooter from './components/LocationAndFooter';

export default function App() {
  const [activeSection, setActiveSection] = useState('experience');

  // Scroll to top on active page changes for realistic multipage SPA behavior
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeSection]);

  const handleNavigateToBook = () => {
    setActiveSection('reservation');
  };

  const renderActivePage = () => {
    switch (activeSection) {
      case 'experience':
        return (
          <motion.div
            key="experience"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full"
          >
            <Hero onReserveClick={handleNavigateToBook} />
            <Selection />
            <Testimonials />
          </motion.div>
        );
      case 'menu':
        return (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full pt-24"
          >
            <MenuSection />
          </motion.div>
        );
      case 'story':
        return (
          <motion.div
            key="story"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full pt-24"
          >
            <Story />
          </motion.div>
        );
      case 'private':
        return (
          <motion.div
            key="private"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full pt-24"
          >
            <PrivateDining />
          </motion.div>
        );
      case 'reservation':
        return (
          <motion.div
            key="reservation"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full pt-24"
          >
            <ReservationForm />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/30 selection:text-primary relative overflow-x-hidden flex flex-col justify-between">
      {/* Dynamic atmospheric noise overlay */}
      <div className="noise-overlay" />

      {/* Floating Header Navigation */}
      <Navigation 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        onBookClick={handleNavigateToBook}
      />

      {/* Main Pages Flow with AnimatePresence */}
      <main className="relative flex-grow">
        <AnimatePresence mode="wait">
          {renderActivePage()}
        </AnimatePresence>
      </main>

      {/* Global location, contact, and news subscription footer */}
      <LocationAndFooter />
    </div>
  );
}
