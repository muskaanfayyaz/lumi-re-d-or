import React, { useState } from 'react';
import { Mail, MapPin, Navigation, Clock, Check, Instagram, Send } from 'lucide-react';

export default function LocationAndFooter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    setEmail('');
  };

  const instagramPosts = [
    { id: 'ig1', image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPq2KxTwL7Ysm64e-0kME_h9-0TSptv11TM5fnOKtTxfgTjWJ1G7t6hSwwoW4z76qyK9VnSJCngqZ3eI8fRwng3V9G-J8zaESoS_F62F3qTdMdw3W0cZPs9StYO2U2aamq0vOZ1OPwt9B2asmlQY92O1JKeYKNzKYTrmM-iyC-J0G3mE62Y6bYLVofREhNK50KNl9sqjw3ZtPOSJuTfC3svyhAW-krDDyL_gjWpkQi7nw7UaYOhciOQsa3N6214CJaaE4QfCNsrOc" },
    { id: 'ig2', image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7oE2BH9NPy4e6sEFBFQkdLwMeKAcyijJ4E7Kt22bRSMPB_Q70zXem1LI_B_A5T9OGWREGztOyq3GOemPMRT7Ead_9EwNe7s8nF61QSIArI35SaUIFPOIUy5UahhWief0WfACDB5MzFtCKrmSDDV8T5nDvxnokR8RgcjPqE5sGiYP5hoLh6EntlIXpjcig8wLV5Ogw25zBQRjkiCTHTOtTU0--mKpjXr6ojtFAZwLwop-qXxZmnAt5Eu4d08WJhW0kxd-gpKPMIEs" },
    { id: 'ig3', image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoE9u1dVQRDFN9bZFKEyOL9Ys7YnMPa4WLDKCJUR1nNkENYBofUtui7IN9juWfJUC_skywcgSxl33VlVKJRAaOp9vT1Aj06KIROhyYfj6gAtC_amy_eaHZddPb-JDhEP2hl6IG5QLFPNrbRJgRYj4cUSVOzR99GOK_-8fG9HAPa5VgwKNCbhjWEy6YU_5I0E11iPQQvjQevxskwC23NcQvFOVN9Q4wv96Vm-vzpCGEJz89tJztB6-cv98EmHZPbEhCLRVDBGSyz5s" },
    { id: 'ig4', image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDc23aPFz7RVOR-U07jHJshWZ1XIKA4bHKpJmVa3wOlCeho6AQk1L-hpdrZhI6JvJtXMzQyRjQ0xoLcLoKEoJGqawfV-wE6dAYAducwjdMt-vwI72eSM4xSCBimjKXlPaJPyI8H29qtiVo3Z3TuI1PczbCpZ8-xW7J5KNoDwvzVByBiSAbsJazd-ytlBruHzAm8qhdCIDScBq0G5AecbkjAvoiHJGYsjHZFFTNCQaG8gc8Tf9JQgixr3jR9KympZNMTfXQzSU0Z3ew" }
  ];

  return (
    <footer className="bg-surface-container-lowest text-on-surface border-t border-on-surface/5 overflow-hidden">
      
      {/* Location, Opening Hours & Valet details */}
      <div className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start border-b border-on-surface/5">
        
        {/* Contact info and landmarks */}
        <div className="lg:col-span-4 space-y-6 text-left">
          <span className="font-sans font-semibold text-primary text-[10px] tracking-[0.25em] uppercase block">
            Directions & Entry
          </span>
          <h3 className="font-serif text-3xl font-normal text-on-surface">
            Find the Light
          </h3>
          <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Lumière d'Or is situated in the historical heart of Paris. Enter through the ornate gilded brass archway under the arches on the north side of the square.
          </p>
          <div className="space-y-4 pt-4">
            <div className="flex gap-4 items-start">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <div>
                <span className="font-serif text-sm font-bold block">12 Place Vendôme</span>
                <span className="font-sans text-[11px] text-on-surface-variant">75001 Paris, France</span>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Navigation className="w-5 h-5 text-primary shrink-0" />
              <div>
                <span className="font-serif text-sm font-bold block">Complimentary White-Glove Valet</span>
                <span className="font-sans text-[11px] text-on-surface-variant">Available directly at our primary courtyard entrance.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Hours panel */}
        <div className="lg:col-span-4 bg-surface-container-low/60 p-8 rounded-none border border-on-surface/5 space-y-6 text-left">
          <div className="flex items-center gap-3 text-primary">
            <Clock className="w-5 h-5" />
            <h4 className="font-serif text-xl font-normal">Opening Hours</h4>
          </div>
          <div className="space-y-3 font-sans text-sm text-on-surface-variant">
            <div className="flex justify-between items-center py-2 border-b border-on-surface/5">
              <span>Monday — Thursday</span>
              <span className="font-mono text-on-surface font-semibold text-xs">18:30 — 23:30</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-on-surface/5">
              <span>Friday — Saturday</span>
              <span className="font-mono text-on-surface font-semibold text-xs">18:00 — 00:30</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span>Sunday Seating</span>
              <span className="text-primary uppercase text-[10px] font-bold tracking-widest">Closed</span>
            </div>
          </div>
          <p className="font-sans text-[11px] text-on-surface-variant/60 leading-relaxed italic">
            * Our lounge remains open for digestifs and cigars up to one hour past our scheduled kitchen closings.
          </p>
        </div>

        {/* Symmetrical Landmark Explorer */}
        <div className="lg:col-span-4 space-y-6 text-left">
          <span className="font-sans font-semibold text-primary text-[10px] tracking-[0.25em] uppercase block">
            Historic Landmarks
          </span>
          <h4 className="font-serif text-xl font-normal">In Our Neighborhood</h4>
          <ul className="space-y-3 font-sans text-xs text-on-surface-variant">
            <li className="flex justify-between border-b border-on-surface/5 pb-2">
              <span>Opéra Garnier</span>
              <span className="font-semibold text-on-surface">5 mins walk</span>
            </li>
            <li className="flex justify-between border-b border-on-surface/5 pb-2">
              <span>Louvre Museum</span>
              <span className="font-semibold text-on-surface">8 mins walk</span>
            </li>
            <li className="flex justify-between pb-2">
              <span>Jardin des Tuileries</span>
              <span className="font-semibold text-on-surface">4 mins walk</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Instagram Feed Mockup */}
      <div className="py-24 max-w-7xl mx-auto px-6 border-b border-on-surface/5">
        <div className="text-center mb-12">
          <div className="flex justify-center gap-2 items-center text-primary font-sans font-bold text-[10px] tracking-widest uppercase mb-3">
            <Instagram className="w-4 h-4" />
            <span>@lumieredor.paris</span>
          </div>
          <h3 className="font-serif text-2xl md:text-3xl font-normal text-on-surface">
            Immerse In Our Stream
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {instagramPosts.map((post) => (
            <a 
              href="#" 
              key={post.id}
              className="relative aspect-square overflow-hidden rounded-none bg-surface group border border-on-surface/5"
            >
              <img 
                src={post.image} 
                alt="Instagram plated post" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-surface/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Instagram className="w-6 h-6 text-primary" />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Newsletter and Footer details */}
      <div className="py-20 max-w-7xl mx-auto px-6 space-y-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Elegant Brand name */}
          <div className="lg:col-span-6 text-left space-y-4">
            <div className="font-serif text-3xl md:text-4xl text-on-surface/85 uppercase tracking-[0.25em]">
              Lumière d'Or
            </div>
            <p className="font-sans text-xs md:text-sm text-on-surface-variant max-w-md leading-relaxed">
              Curating high-end French gastronomy and sensory atmospheres since 2019. Thank you for walking alongside our solstice narratives.
            </p>
          </div>

          {/* Interactive Newsletter */}
          <div className="lg:col-span-6 bg-surface-container-low/40 p-8 rounded-none border border-on-surface/5">
            {isSubscribed ? (
              <div className="text-center flex flex-col items-center">
                <div className="w-10 h-10 rounded-none bg-primary/20 text-primary flex items-center justify-center mb-3">
                  <Check className="w-5 h-5" />
                </div>
                <h5 className="font-serif text-lg text-on-surface font-semibold">Consensus Subscription Active</h5>
                <p className="font-sans text-[11px] text-on-surface-variant mt-1">
                  You are now on our exclusive list. Pre-release tables and seasonal news will follow soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-4">
                <h5 className="font-serif text-lg text-on-surface text-left font-semibold">Join The Registry</h5>
                <p className="font-sans text-xs text-on-surface-variant/80 text-left">
                  Subscribe to receive notifications of upcoming solstice menu releases and exclusive sommelier allocations.
                </p>
                <div className="flex gap-3">
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="epicurus@registry.com"
                    className="flex-1 bg-transparent border-b border-on-surface/20 text-on-surface focus:outline-none focus:border-primary py-2 text-sm placeholder:text-on-surface/20 font-serif"
                  />
                  <button 
                    type="submit"
                    className="p-3 bg-primary hover:bg-white text-surface rounded-none transition-colors duration-300"
                    aria-label="Subscribe"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Global Copyright details */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-10 border-t border-on-surface/5 gap-4">
          <p className="font-sans text-[11px] text-on-surface-variant/50">
            © 2026 Lumière d'Or. Crafted strictly for the epicurean. All rights reserved.
          </p>
          <div className="flex gap-6 font-sans text-[11px] text-on-surface-variant/60">
            <a href="#" className="hover:text-primary transition-colors">Privacy Charter</a>
            <a href="#" className="hover:text-primary transition-colors">Wine Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Press Archives</a>
          </div>
        </div>

      </div>

    </footer>
  );
}
