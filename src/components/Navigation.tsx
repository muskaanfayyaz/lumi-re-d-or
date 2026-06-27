import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Star } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onBookClick: () => void;
}

export default function Navigation({ activeSection, setActiveSection, onBookClick }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'experience', label: 'The Experience' },
    { id: 'menu', label: 'Saison Menu' },
    { id: 'story', label: 'The Story' },
    { id: 'private', label: 'Private Dining' },
    { id: 'reservation', label: 'Reservations' }
  ];

  return (
    <>
      <nav 
        className={`fixed top-4 left-1/2 -translate-x-1/2 border border-on-surface/10 shadow-2xl transition-all duration-500 ease-in-out z-50 max-w-7xl flex items-center justify-between px-6 md:px-10 py-4 ${
          isScrolled 
            ? 'w-[92%] sm:w-[90%] lg:w-[85%] bg-surface-container/95 py-3 shadow-primary/5' 
            : 'w-[92%] sm:w-[90%] bg-surface/40 py-5'
        }`}
      >
        {/* Left column: Elegant Wordmark Logo (Aligned left perfectly) */}
        <div className="flex-1 flex justify-start">
          <div 
            onClick={() => {
              setActiveSection('experience');
            }}
            className="flex flex-col items-start cursor-pointer select-none group shrink-0"
          >
            <div className="font-serif text-lg sm:text-xl md:text-2xl tracking-[0.12em] text-on-surface font-light uppercase whitespace-nowrap">
              Lumière <span className="text-primary italic font-light group-hover:text-white transition-colors duration-500">d'Or</span>
            </div>
            <span className="text-[7px] tracking-[0.5em] uppercase font-mono text-on-surface/40 mt-1 whitespace-nowrap">GASTRONOMIE</span>
          </div>
        </div>

        {/* Center column: Desktop Navigation Link Tabs (Perfect horizontal alignment) */}
        <div className="hidden lg:flex justify-center items-center gap-6 xl:gap-8 mx-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
              }}
              className={`font-sans font-semibold text-[11px] tracking-[0.22em] uppercase transition-all duration-300 relative py-1.5 whitespace-nowrap ${
                activeSection === item.id 
                  ? 'text-primary' 
                  : 'text-on-surface/80 hover:text-primary'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-primary" />
              )}
            </button>
          ))}
        </div>

        {/* Right column: Action Button & Mobile/Tablet Menu */}
        <div className="flex-1 flex justify-end items-center gap-4 shrink-0">
          <button 
            onClick={onBookClick}
            className="hidden lg:block border border-on-surface/20 hover:border-primary hover:bg-primary hover:text-surface px-6 py-2.5 text-[9px] tracking-[0.25em] uppercase transition-all duration-300 active:scale-95 font-sans font-semibold whitespace-nowrap"
          >
            BOOK NOW
          </button>
          
          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-on-surface hover:text-primary transition-colors p-1"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile/Tablet Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-surface/98 backdrop-blur-2xl z-40 flex flex-col justify-center px-12 lg:hidden animate-fade-in">
          <div className="flex flex-col gap-10 text-left max-w-md mx-auto w-full">
            <div className="flex flex-col gap-4">
              {navItems.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setActiveSection(item.id);
                  }}
                  className={`font-serif text-3xl transition-all duration-300 text-left flex items-center justify-between py-3.5 border-b border-on-surface/5 ${
                    activeSection === item.id ? 'text-primary pl-4 border-primary/20' : 'text-on-surface/80 hover:text-primary'
                  }`}
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <span>
                    {item.label}
                    {activeSection === item.id && <span className="text-primary italic font-light ml-2">.</span>}
                  </span>
                  <ArrowRight size={18} className="opacity-40" />
                </button>
              ))}
            </div>
            
            <div className="h-px bg-on-surface/10 my-4" />

            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full border border-primary text-primary hover:bg-primary hover:text-surface py-4 text-[11px] tracking-widest uppercase transition-transform active:scale-95 text-center font-sans font-semibold"
            >
              CONFIRM RESERVATION
            </button>
          </div>
        </div>
      )}
    </>
  );
}
