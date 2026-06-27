import React, { useState } from 'react';
import { Calendar, Users, Phone, Mail, Award, Check, AlertCircle } from 'lucide-react';
import { SALONS, SPECIAL_OFFERS } from '../data';

export default function PrivateDining() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    guests: '2-8',
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (validationError) setValidationError(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.date) {
      setValidationError("Kindly fill in your Name, Email, and Preferred Date.");
      return;
    }
    
    setIsLoading(true);
    setValidationError(null);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section id="private" className="py-24 bg-surface-container-lowest text-on-surface border-t border-on-surface/5">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Editorial Heading */}
        <div className="text-center mb-20">
          <span className="font-sans font-semibold text-primary text-xs tracking-[0.3em] uppercase block mb-4">
            Curated Elegance
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-on-surface tracking-tight font-normal leading-tight">
            An Atmosphere for the Extraordinary
          </h2>
          <p className="font-sans text-sm text-on-surface-variant max-w-2xl mx-auto mt-4 leading-relaxed">
            From intimate sunset celebrations to corporate milestones, discover our collection of private salons designed for the world's most discerning epicureans.
          </p>
        </div>

        {/* Salons Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {SALONS.map((salon) => (
            <div 
              key={salon.id}
              className="group relative overflow-hidden rounded-none glass-panel p-3 bg-surface-container/50 flex flex-col justify-between min-h-[500px] border border-on-surface/5 hover:border-primary/20 transition-all duration-700 hover:scale-[1.01]"
            >
              <div className="space-y-6">
                {/* Salon Image Frame with premium museum arch */}
                <div className="aspect-[4/3] rounded-t-[80px] rounded-b-none overflow-hidden bg-surface-container-low relative">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    src={salon.image} 
                    alt={salon.name} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <span className="absolute top-4 right-4 bg-primary/95 text-surface font-sans font-bold text-[9px] tracking-wider uppercase px-3 py-1 rounded-none shadow-lg">
                    {salon.capacity}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="font-sans font-bold text-[10px] text-primary tracking-widest uppercase block">
                    {salon.tagline}
                  </span>
                  <h3 className="font-serif text-2xl font-normal text-on-surface group-hover:text-primary transition-colors">
                    {salon.name}
                  </h3>
                  <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                    {salon.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Detail */}
              <div className="pt-6 mt-6 border-t border-dashed border-on-surface/10 flex justify-between items-center text-[10px] font-sans tracking-wider uppercase text-on-surface-variant/60">
                <span>HIGHLIGHT FEATURE:</span>
                <span className="text-primary font-bold">{salon.highlight}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Exclusive Special Packages/Offers Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <span className="font-sans font-semibold text-primary text-[10px] tracking-[0.25em] uppercase block mb-3">
              Elite Tastings
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-normal text-on-surface">
              Bespoke Experiences & Private Masterclasses
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SPECIAL_OFFERS.map((offer) => (
              <div 
                key={offer.id} 
                className="relative overflow-hidden rounded-none glass-panel p-8 border border-on-surface/5 flex flex-col justify-between min-h-[300px] bg-cover bg-center group"
                style={{ backgroundImage: `linear-gradient(to bottom, rgba(10, 10, 10, 0.85), rgba(10, 10, 10, 0.95)), url('${offer.bgImage}')` }}
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-baseline">
                    <span className="bg-bordeaux/50 border border-bordeaux text-primary text-[9px] font-sans font-bold uppercase tracking-widest px-3 py-1 rounded-none">
                      {offer.badge}
                    </span>
                    <span className="font-serif text-lg text-primary font-bold">
                      {offer.price}
                    </span>
                  </div>
                  <h4 className="font-serif text-2xl font-normal text-on-surface group-hover:text-primary transition-colors">
                    {offer.title}
                  </h4>
                  <p className="font-sans text-xs md:text-sm text-on-surface-variant/80 leading-relaxed max-w-xl">
                    {offer.description}
                  </p>
                </div>
                
                <div className="pt-6 border-t border-on-surface/5 flex items-center gap-2 text-xs text-primary font-sans font-medium tracking-wide">
                  <span>* Booking requires 7 days minimum advance validation.</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Private Dining Inquiry Form */}
        <div className="glass-panel p-8 md:p-16 lg:p-20 rounded-none border border-primary/20 relative overflow-hidden max-w-4xl mx-auto">
          {/* Symmetrical glowing backdrop */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
          
          {isSubmitted ? (
            <div className="text-center py-12 flex flex-col items-center">
              <div className="w-16 h-12 rounded-none bg-primary/20 text-primary flex items-center justify-center mb-6">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-3xl text-on-surface mb-4">Inquiry Received</h3>
              <p className="font-sans text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
                Thank you for choosing Lumière d'Or, <strong>{formData.name}</strong>. Our events director will contact you personally at <strong>{formData.email}</strong> within 24 hours to begin designing your bespoke gathering.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="mt-8 border border-primary/20 text-primary px-8 py-3 rounded-none font-sans text-xs tracking-widest uppercase hover:bg-primary hover:text-surface transition-colors"
              >
                Submit New Inquiry
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Form Info Panel */}
              <div className="lg:col-span-5 space-y-6 text-left">
                <h3 className="font-serif text-3xl font-normal text-on-surface">
                  Begin Your Private Inquiry
                </h3>
                <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
                  Allow us to craft your next unforgettable milestone. Please submit your preferences, and our bespoke concierge will design a completely personalized culinary story.
                </p>
                <div className="space-y-4 pt-6">
                  <div className="flex items-center gap-4 text-xs font-sans">
                    <Phone className="w-4 h-4 text-primary" />
                    <span>+33 1 42 68 00 00</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-sans">
                    <Mail className="w-4 h-4 text-primary" />
                    <span>concierge@lumieredor.com</span>
                  </div>
                </div>
              </div>

              {/* Form Interactive Body */}
              <form onSubmit={handleFormSubmit} className="lg:col-span-7 space-y-8">
                {validationError && (
                  <div className="bg-bordeaux/20 border border-bordeaux/40 text-tertiary px-4 py-3 rounded-none text-xs font-sans flex items-center gap-3">
                    <AlertCircle className="w-4 h-4 shrink-0 text-primary" />
                    <span>{validationError}</span>
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col text-left gap-1">
                    <label className="font-sans font-bold text-[9px] tracking-widest uppercase text-primary">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Gilded Guest"
                      className="bg-transparent border-b border-on-surface/20 text-on-surface focus:outline-none focus:border-primary py-2 placeholder:text-on-surface/20 font-serif"
                    />
                  </div>
                  <div className="flex flex-col text-left gap-1">
                    <label className="font-sans font-bold text-[9px] tracking-widest uppercase text-primary">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="guest@exclusive.com"
                      className="bg-transparent border-b border-on-surface/20 text-on-surface focus:outline-none focus:border-primary py-2 placeholder:text-on-surface/20 font-serif"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col text-left gap-1">
                    <label className="font-sans font-bold text-[9px] tracking-widest uppercase text-primary">Date of Gathering</label>
                    <input 
                      type="date" 
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className="bg-transparent border-b border-on-surface/20 text-on-surface focus:outline-none focus:border-primary py-2 [color-scheme:dark] font-serif"
                    />
                  </div>
                  <div className="flex flex-col text-left gap-1">
                    <label className="font-sans font-bold text-[9px] tracking-widest uppercase text-primary">Expected Guests</label>
                    <select 
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      className="bg-transparent border-b border-on-surface/20 text-on-surface focus:outline-none focus:border-primary py-2 cursor-pointer font-serif appearance-none"
                    >
                      <option value="2-8" className="bg-surface">2 - 8 Guests</option>
                      <option value="9-16" className="bg-surface">9 - 16 Guests</option>
                      <option value="17-24" className="bg-surface">17 - 24 Guests</option>
                      <option value="25+" className="bg-surface">Grand Salon (25+)</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col text-left gap-1">
                  <label className="font-sans font-bold text-[9px] tracking-widest uppercase text-primary">Narrative Preferences / Notes</label>
                  <textarea 
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Tell us about the desired mood, dietary milestones, or beverage expectations..."
                    rows={2}
                    className="bg-transparent border-b border-on-surface/20 text-on-surface focus:outline-none focus:border-primary py-2 placeholder:text-on-surface/20 font-serif resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full border border-primary text-primary hover:bg-primary hover:text-surface py-5 rounded-none font-sans font-bold text-xs tracking-widest uppercase transition-all duration-300 shadow-xl shadow-primary/20 cursor-pointer active:scale-95"
                >
                  {isLoading ? 'TRANSLATING INQUIRY...' : 'Submit Request'}
                </button>
              </form>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
