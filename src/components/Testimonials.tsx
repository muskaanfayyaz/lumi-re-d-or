import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, HelpCircle, ChevronDown, Award } from 'lucide-react';
import { TESTIMONIALS, FAQS } from '../data';

export default function Testimonials() {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const handlePrev = () => {
    setActiveTestimonialIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveTestimonialIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  const currentTestimonial = TESTIMONIALS[activeTestimonialIdx];

  return (
    <section className="py-24 bg-surface text-on-surface border-t border-on-surface/5">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Critic Consensus */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="font-sans font-semibold text-primary text-xs tracking-[0.3em] uppercase block">
              The Critical Consensus
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-on-surface tracking-tight font-normal leading-tight">
              Honored by the <br />
              <span className="italic font-light text-primary">World's Elite</span>
            </h2>
            <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
              We are proud to maintain an outstanding reputation among Michelin inspectors and daily epicurean visitors alike. Read verified consensus notes from international gastronomic guides.
            </p>

            <div className="pt-6 flex flex-col sm:flex-row gap-6">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-primary" />
                <div>
                  <span className="font-serif text-sm font-bold block leading-tight">Gault & Millau</span>
                  <span className="font-sans text-[10px] text-on-surface-variant uppercase tracking-wider">19 / 20 Points</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-primary" />
                <div>
                  <span className="font-serif text-sm font-bold block leading-tight">L'Assiette Michelin</span>
                  <span className="font-sans text-[10px] text-on-surface-variant uppercase tracking-wider">2023 - 2024</span>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial slider */}
          <div className="lg:col-span-7 bg-surface-container-lowest/80 p-8 md:p-12 rounded-none border border-on-surface/5 shadow-2xl relative min-h-[300px] flex flex-col justify-between">
            <div className="space-y-6">
              {/* Star Rating */}
              <div className="flex gap-1 text-primary">
                {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary" />
                ))}
              </div>

              {/* Quote Block */}
              <blockquote className="font-serif italic text-xl md:text-2xl text-on-surface leading-relaxed">
                "{currentTestimonial.quote}"
              </blockquote>
            </div>

            {/* Quote author footer and control arrows */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-8 pt-6 border-t border-on-surface/5">
              <div>
                <span className="font-serif text-base text-on-surface block font-bold">{currentTestimonial.name}</span>
                <span className="font-sans text-[11px] text-primary tracking-wider uppercase">{currentTestimonial.role} • {currentTestimonial.date}</span>
              </div>
              <div className="flex gap-3 self-end sm:self-center">
                <button 
                  onClick={handlePrev}
                  className="p-3 bg-surface hover:bg-primary hover:text-surface border border-on-surface/10 rounded-none transition-all duration-300"
                  aria-label="Previous quote"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  onClick={handleNext}
                  className="p-3 bg-surface hover:bg-primary hover:text-surface border border-on-surface/10 rounded-none transition-all duration-300"
                  aria-label="Next quote"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* FAQs Accordion Grid */}
        <div className="max-w-4xl mx-auto space-y-8 pt-12 border-t border-on-surface/5">
          <div className="text-center mb-12">
            <span className="font-sans font-semibold text-primary text-[10px] tracking-[0.25em] uppercase block mb-3">
              Frictionless Seating
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-normal text-on-surface">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div 
                key={idx}
                className="glass-panel rounded-none border border-on-surface/5 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 hover:bg-surface-container-low/20 transition-colors"
                >
                  <span className="font-serif text-base md:text-lg text-on-surface font-semibold">
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-primary shrink-0 transition-transform duration-500 ${
                    openFaqIdx === idx ? 'rotate-180' : ''
                  }`} />
                </button>
                
                {openFaqIdx === idx && (
                  <div className="px-6 pb-6 text-left animate-fade-in">
                    <p className="font-sans text-xs md:text-sm text-on-surface-variant/80 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
