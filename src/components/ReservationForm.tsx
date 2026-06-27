import React, { useState } from 'react';
import { Calendar, Users, Clock, Compass, CheckCircle2, AlertCircle } from 'lucide-react';

interface TableLayout {
  id: string;
  name: string;
  capacity: number;
  location: string;
  isAvailable: boolean;
}

const TABLES_DATA: TableLayout[] = [
  { id: 'T1', name: "Champagne Booth", capacity: 2, location: "Window Side", isAvailable: true },
  { id: 'T2', name: "Golden Alcove", capacity: 4, location: "Hearthside", isAvailable: true },
  { id: 'T3', name: "Chef's Observatory", capacity: 2, location: "Active Counter", isAvailable: false },
  { id: 'T4', name: "La Réserve Vault", capacity: 4, location: "Subterranean Back", isAvailable: true },
  { id: 'T5', name: "The Sommelier Corner", capacity: 2, location: "Wine Display", isAvailable: true },
  { id: 'T6', name: "La Grand Table", capacity: 6, location: "Ornate Center", isAvailable: true }
];

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '2',
    date: '',
    time: '20:00',
    specialRequests: ''
  });

  const [selectedTableId, setSelectedTableId] = useState<string>('T1');
  const [isReserved, setIsSubmitted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setValidationError(null);
  };

  const handleBookTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.date) {
      setValidationError("Kindly provide your Name, Email, Phone, and Preferred Date to validate availability.");
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const generateReservationCode = () => {
    return `LDR-${Math.floor(100000 + Math.random() * 900000)}`;
  };

  const selectedTable = TABLES_DATA.find(t => t.id === selectedTableId);

  return (
    <section id="reservation" className="py-24 px-6 bg-surface-container-low text-on-surface">
      <div className="max-w-5xl mx-auto">
        
        {/* Reservation Intro */}
        <div className="text-center mb-16">
          <span className="font-sans font-semibold text-primary text-xs tracking-[0.3em] uppercase block mb-4">
            Secured Experience
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-on-surface tracking-tight font-normal leading-tight">
            Join Our Table
          </h2>
          <p className="font-sans text-sm text-on-surface-variant max-w-lg mx-auto mt-4 leading-relaxed italic">
            Due to our intimate layout and strictly fresh morning harvests, we highly recommend booking at least two weeks in advance.
          </p>
        </div>

        {isReserved ? (
          /* High-Fidelity Luxurious Confirmation State */
          <div className="glass-panel p-8 md:p-16 rounded-none border border-primary/20 text-center max-w-3xl mx-auto shadow-2xl relative overflow-hidden animate-fade-in">
            {/* Soft decorative background rays */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 to-transparent pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-16 h-16 rounded-none bg-primary/20 text-primary flex items-center justify-center mb-6">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <span className="font-sans text-[10px] text-primary font-bold tracking-widest uppercase mb-1">
                RESERVATION VALIDATED
              </span>
              <h3 className="font-serif text-3xl md:text-4xl text-on-surface mb-6 font-normal">
                An Epicurean Evening Awaits
              </h3>
              
              {/* Receipt/Ticket Card */}
              <div className="w-full bg-surface-container-lowest/80 border border-on-surface/10 rounded-none p-6 text-left space-y-4 max-w-md mx-auto shadow-inner">
                <div className="flex justify-between items-center border-b border-on-surface/5 pb-3">
                  <span className="text-xs font-sans text-on-surface-variant uppercase tracking-wider">Ref Code:</span>
                  <span className="font-mono text-sm text-primary font-bold">{generateReservationCode()}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs font-sans text-on-surface-variant">
                  <div>
                    <span className="opacity-50 block uppercase text-[10px] tracking-wider mb-1">Guest:</span>
                    <span className="text-on-surface font-semibold text-sm">{formData.name}</span>
                  </div>
                  <div>
                    <span className="opacity-50 block uppercase text-[10px] tracking-wider mb-1">Table Type:</span>
                    <span className="text-on-surface font-semibold text-sm">{selectedTable?.name} ({selectedTableId})</span>
                  </div>
                  <div>
                    <span className="opacity-50 block uppercase text-[10px] tracking-wider mb-1">Size:</span>
                    <span className="text-on-surface font-semibold text-sm">{formData.guests} Guests</span>
                  </div>
                  <div>
                    <span className="opacity-50 block uppercase text-[10px] tracking-wider mb-1">Date & Time:</span>
                    <span className="text-on-surface font-semibold text-sm">{formData.date} at {formData.time}</span>
                  </div>
                </div>
                <div className="pt-3 border-t border-on-surface/5 text-center">
                  <span className="font-sans text-[11px] text-primary italic">Seating Coordinates: {selectedTable?.location}</span>
                </div>
              </div>

              <p className="font-sans text-xs text-on-surface-variant mt-8 leading-relaxed max-w-sm">
                A formal invitation and dress code summary have been dispatched to <strong>{formData.email}</strong>. We look forward to receiving you.
              </p>

              <button 
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: '', email: '', phone: '', guests: '2', date: '', time: '20:00', specialRequests: '' });
                }}
                className="mt-8 border border-primary/20 hover:bg-primary hover:text-surface text-primary px-8 py-3 rounded-none font-sans text-[10px] tracking-widest uppercase transition-all duration-300"
              >
                Book Another Seating
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Interactive Floor-Map and Selection panel */}
            <div className="lg:col-span-5 flex flex-col justify-between glass-panel p-8 rounded-none border border-on-surface/5">
              <div className="space-y-4 text-left">
                <div className="flex items-center gap-2 text-primary font-sans font-bold text-[10px] tracking-widest uppercase">
                  <Compass className="w-4 h-4" />
                  <span>Seating Blueprint</span>
                </div>
                <h3 className="font-serif text-2xl font-normal text-on-surface">
                  Observe the Floor Layout
                </h3>
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                  Lumière d'Or offers deliberate, spatial dining. Tap on your preferred table location on the floor plan below to secure your vantage point.
                </p>
              </div>

              {/* Table Buttons Grid representing a high-end restaurant map */}
              <div className="grid grid-cols-2 gap-4 my-8">
                {TABLES_DATA.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    disabled={!t.isAvailable}
                    onClick={() => setSelectedTableId(t.id)}
                    className={`p-4 rounded-none border text-left flex flex-col justify-between min-h-[100px] transition-all duration-300 ${
                      !t.isAvailable
                        ? 'bg-surface-container-lowest/20 border-on-surface/5 opacity-30 cursor-not-allowed'
                        : selectedTableId === t.id
                          ? 'bg-primary text-surface border-primary shadow-lg shadow-primary/10 font-bold scale-[1.03]'
                          : 'bg-surface-container-lowest/60 text-on-surface border-on-surface/5 hover:border-primary/30'
                    }`}
                  >
                    <div className="flex justify-between items-start w-full">
                      <span className="font-mono text-[9px] uppercase tracking-wider">{t.id}</span>
                      <span className="text-[10px] font-sans opacity-75">{t.capacity} Seats</span>
                    </div>
                    <div className="mt-3">
                      <span className="font-serif text-sm block leading-tight">{t.name}</span>
                      <span className={`font-sans text-[10px] block mt-0.5 ${
                        selectedTableId === t.id ? 'text-surface/80' : 'text-on-surface-variant/60'
                      }`}>
                        {t.location}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4 text-xs font-sans text-on-surface-variant/75 pt-4 border-t border-dashed border-on-surface/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  <span>Selected</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-on-surface/10" />
                  <span>Booked</span>
                </div>
              </div>
            </div>

            {/* Standard Guest Details Input Panel */}
            <form onSubmit={handleBookTable} className="lg:col-span-7 glass-panel p-8 md:p-12 rounded-none border border-on-surface/5 flex flex-col justify-between">
              
              {validationError && (
                <div className="bg-bordeaux/20 border border-bordeaux/40 text-tertiary px-4 py-3 rounded-none text-xs font-sans flex items-center gap-3 mb-6">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              <div className="space-y-8">
                {/* Contact Coordinates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col text-left gap-1">
                    <label className="font-sans font-bold text-[9px] tracking-widest uppercase text-primary">Your Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Julian Sterling"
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
                      placeholder="sterling@exclusive.com"
                      className="bg-transparent border-b border-on-surface/20 text-on-surface focus:outline-none focus:border-primary py-2 placeholder:text-on-surface/20 font-serif"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col text-left gap-1">
                    <label className="font-sans font-bold text-[9px] tracking-widest uppercase text-primary">Telephone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+33 6 00 00 00"
                      className="bg-transparent border-b border-on-surface/20 text-on-surface focus:outline-none focus:border-primary py-2 placeholder:text-on-surface/20 font-serif"
                    />
                  </div>
                  <div className="flex flex-col text-left gap-1">
                    <label className="font-sans font-bold text-[9px] tracking-widest uppercase text-primary">Preferred Time Seating</label>
                    <select 
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="bg-transparent border-b border-on-surface/20 text-on-surface focus:outline-none focus:border-primary py-2 cursor-pointer font-serif appearance-none"
                    >
                      <option value="18:30" className="bg-surface">18:30 Solstice Dusk</option>
                      <option value="20:00" className="bg-surface">20:00 Saffron Glow</option>
                      <option value="21:30" className="bg-surface">21:30 Midnight Candlelight</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col text-left gap-1">
                    <label className="font-sans font-bold text-[9px] tracking-widest uppercase text-primary">Reservation Date</label>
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
                    <label className="font-sans font-bold text-[9px] tracking-widest uppercase text-primary">Number of Guests</label>
                    <select 
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      className="bg-transparent border-b border-on-surface/20 text-on-surface focus:outline-none focus:border-primary py-2 cursor-pointer font-serif appearance-none"
                    >
                      <option value="1" className="bg-surface">1 Seat</option>
                      <option value="2" className="bg-surface">2 Seats</option>
                      <option value="3" className="bg-surface">3 Seats</option>
                      <option value="4" className="bg-surface">4 Seats</option>
                      <option value="5" className="bg-surface">5 Seats</option>
                      <option value="6" className="bg-surface">6 Seats</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col text-left gap-1">
                  <label className="font-sans font-bold text-[9px] tracking-widest uppercase text-primary">Special Dietary Milestones / Requests</label>
                  <textarea 
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    placeholder="E.g., extreme allergies, vegan alignment, champagne pairing preference, or specific anniversary details..."
                    rows={2}
                    className="bg-transparent border-b border-on-surface/20 text-on-surface focus:outline-none focus:border-primary py-2 placeholder:text-on-surface/20 font-serif resize-none"
                  />
                </div>
              </div>

              <div className="pt-8">
                <button 
                  type="submit"
                  disabled={isProcessing}
                  className="w-full border border-primary text-primary hover:bg-primary hover:text-surface py-5 rounded-none font-sans font-bold text-xs tracking-widest uppercase transition-all duration-300 shadow-xl shadow-primary/20 active:scale-95 cursor-pointer"
                >
                  {isProcessing ? 'VALIDATING TABLE WITH CONCIERGE...' : `Secure ${selectedTable?.name || 'Seating'}`}
                </button>
              </div>

            </form>

          </div>
        )}

      </div>
    </section>
  );
}
