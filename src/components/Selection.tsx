import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Selection() {
  const selectionItems = [
    {
      id: 'sel1',
      name: "Tartare de Bœuf Royale",
      category: "LES ENTREES",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPq2KxTwL7Ysm64e-0kME_h9-0TSptv11TM5fnOKtTxfgTjWJ1G7t6hSwwoW4z76qyK9VnSJCngqZ3eI8fRwng3V9G-J8zaESoS_F62F3qTdMdw3W0cZPs9StYO2U2aamq0vOZ1OPwt9B2asmlQY92O1JKeYKNzKYTrmM-iyC-J0G3mE62Y6bYLVofREhNK50KNl9sqjw3ZtPOSJuTfC3svyhAW-krDDyL_gjWpkQi7nw7UaYOhciOQsa3N6214CJaaE4QfCNsrOc",
      description: "Delicate Wagyu beef tartare plated with gold leaf, cured farm egg yolk sphere, and Périgord truffles.",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      id: 'sel2',
      name: "Sphère de Lumière",
      category: "LES DESSERTS",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7oE2BH9NPy4e6sEFBFQkdLwMeKAcyijJ4E7Kt22bRSMPB_Q70zXem1LI_B_A5T9OGWREGztOyq3GOemPMRT7Ead_9EwNe7s8nF61QSIArI35SaUIFPOIUy5UahhWief0WfACDB5MzFtCKrmSDDV8T5nDvxnokR8RgcjPqE5sGiYP5hoLh6EntlIXpjcig8wLV5Ogw25zBQRjkiCTHTOtTU0--mKpjXr6ojtFAZwLwop-qXxZmnAt5Eu4d08WJhW0kxd-gpKPMIEs",
      description: "White chocolate lacework dome collapsing over a rich dark chocolate ganache and seasonal wild berries.",
      span: "md:col-span-2 md:row-span-1"
    },
    {
      id: 'sel3',
      name: "Velouté de Printemps",
      category: "SAISON CHAUD",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoE9u1dVQRDFN9bZFKEyOL9Ys7YnMPa4WLDKCJUR1nNkENYBofUtui7IN9juWfJUC_skywcgSxl33VlVKJRAaOp9vT1Aj06KIROhyYfj6gAtC_amy_eaHZddPb-JDhEP2hl6IG5QLFPNrbRJgRYj4cUSVOzR99GOK_-8fG9HAPa5VgwKNCbhjWEy6YU_5I0E11iPQQvjQevxskwC23NcQvFOVN9Q4wv96Vm-vzpCGEJz89tJztB6-cv98EmHZPbEhCLRVDBGSyz5s",
      description: "Vibrant wild asparagus velouté poured over freshly poached blue lobster claw and garden nasturtium petals.",
      span: "md:col-span-2 md:row-span-1"
    },
    {
      id: 'sel4',
      name: "Le Pain du Maître",
      category: "L'ARTISANAL",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDc23aPFz7RVOR-U07jHJshWZ1XIKA4bHKpJmVa3wOlCeho6AQk1L-hpdrZhI6JvJtXMzQyRjQ0xoLcLoKEoJGqawfV-wE6dAYAducwjdMt-vwI72eSM4xSCBimjKXlPaJPyI8H29qtiVo3Z3TuI1PczbCpZ8-xW7J5KNoDwvzVByBiSAbsJazd-ytlBruHzAm8qhdCIDScBq0G5AecbkjAvoiHJGYsjHZFFTNCQaG8gc8Tf9JQgixr3jR9KympZNMTfXQzSU0Z3ew",
      description: "Crusty, long-fermentation country sourdough bread served alongside a quenelle of butter smoked in-house.",
      span: "md:col-span-1 md:row-span-1"
    }
  ];

  return (
    <section className="py-24 px-6 bg-surface-container-lowest border-t border-on-surface/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Heading */}
        <div className="text-center mb-20">
          <span className="font-sans font-semibold text-primary text-xs tracking-[0.3em] uppercase block mb-4">
            Curated Gastronomy
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-on-surface tracking-tight font-normal">
            The Plating Selection
          </h2>
          <p className="font-sans text-sm text-on-surface/50 max-w-md mx-auto mt-4 italic">
            Witness the intricate precision behind our world-class signature dishes.
          </p>
        </div>

        {/* Bento/Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {selectionItems.map((item, idx) => (
            <div 
              key={item.id}
              className={`relative overflow-hidden group border border-white/5 glass-panel p-3 transition-all duration-700 hover:scale-[1.01] hover:shadow-2xl hover:shadow-black/50 ${item.span} ${
                idx % 2 === 0 ? 'rounded-t-[100px] rounded-b-none' : 'rounded-none'
              }`}
            >
              <div className={`relative overflow-hidden h-96 w-full bg-surface ${
                idx % 2 === 0 ? 'rounded-t-[90px] rounded-b-none' : 'rounded-none'
              }`}>
                {/* Image element with Grayscale-to-Color hover state */}
                <img 
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                  src={item.image} 
                  alt={item.name}
                />
                
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent opacity-80" />

                {/* Overlaid Copy */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="font-sans font-bold text-[10px] text-primary tracking-widest uppercase mb-1 block">
                        {item.category}
                      </span>
                      <h3 className="font-serif text-xl md:text-2xl text-on-surface font-medium leading-tight">
                        {item.name}
                      </h3>
                    </div>
                    <div className="bg-primary text-surface p-2.5 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-md">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="font-sans text-xs text-on-surface-variant/75 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 leading-relaxed max-w-lg">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
