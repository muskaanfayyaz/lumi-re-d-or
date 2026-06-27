import React, { useState } from 'react';
import { Sparkles, Wine, Leaf, Flame, HelpCircle } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

export default function MenuSection() {
  const [activeCategory, setActiveSection] = useState<'entrée' | 'plat' | 'dessert' | 'wine'>('entrée');
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  
  // Custom interactive feature: Culinary Experience Builder
  // Users select menu items to build their custom chef experience and view total price/course overview
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);

  const handleSelectItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedItemIds.includes(id)) {
      setSelectedItemIds(selectedItemIds.filter(item => item !== id));
    } else {
      setSelectedItemIds([...selectedItemIds, id]);
    }
  };

  const currentItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  const calculateTotalExperienceCost = () => {
    return selectedItemIds.reduce((sum, id) => {
      const item = MENU_ITEMS.find(i => i.id === id);
      return sum + (item ? item.price : 0);
    }, 0);
  };

  const getCategoryLabel = (cat: string) => {
    switch(cat) {
      case 'entrée': return 'Les Entrées';
      case 'plat': return 'Plats Principaux';
      case 'dessert': return 'Fin de Repas';
      case 'wine': return 'Sommelier Wines';
      default: return cat;
    }
  };

  return (
    <section id="menu" className="py-24 bg-surface text-on-surface border-t border-on-surface/5">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Editorial Heading */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl text-left">
            <span className="font-sans font-semibold text-primary text-xs tracking-[0.3em] uppercase block mb-4">
              Seasonal Selection
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-on-surface tracking-tight font-normal leading-tight">
              Carte Blanche <span className="italic text-primary font-light">du Jour</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-on-surface-variant/80 max-w-sm leading-relaxed text-left md:text-right">
            Our menu is crafted strictly according to morning harvests. Select items to construct your custom tasting narrative.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex justify-start md:justify-center gap-4 md:gap-8 border-b border-on-surface/10 pb-6 mb-16 overflow-x-auto no-scrollbar">
          {(['entrée', 'plat', 'dessert', 'wine'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveSection(cat)}
              className={`font-sans font-bold text-xs md:text-sm tracking-[0.2em] uppercase py-2 px-4 transition-all duration-300 relative shrink-0 ${
                activeCategory === cat 
                  ? 'text-primary' 
                  : 'text-on-surface/40 hover:text-on-surface'
              }`}
            >
              {getCategoryLabel(cat)}
              {activeCategory === cat && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-primary" />
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Menu List Column */}
          <div className="lg:col-span-8 space-y-8">
            {currentItems.map((item) => (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredItemId(item.id)}
                onMouseLeave={() => setHoveredItemId(null)}
                className="group relative p-6 -mx-4 rounded-none hover:bg-surface-container-low/40 border border-transparent hover:border-on-surface/5 transition-all duration-300 cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  {/* Item Name & Sub-badges */}
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-serif text-xl md:text-2xl text-on-surface font-medium group-hover:text-primary transition-colors duration-300">
                        {item.name}
                      </h3>
                      <div className="flex gap-2">
                        {item.isSignature && (
                          <span className="bg-primary/10 text-primary border border-primary/20 text-[9px] font-sans font-bold px-2 py-0.5 rounded-none uppercase tracking-wider">
                            Signature
                          </span>
                        )}
                        {item.isChefRecommendation && (
                          <span className="bg-bordeaux/20 text-tertiary border border-bordeaux/30 text-[9px] font-sans font-bold px-2 py-0.5 rounded-none uppercase tracking-wider flex items-center gap-1">
                            <Sparkles className="w-2.5 h-2.5" />
                            Chef Recommended
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Pricing and Experience builders */}
                  <div className="flex items-center gap-6 self-start md:self-end justify-between md:justify-end w-full md:w-auto pt-4 md:pt-0 border-t border-on-surface/5 md:border-none">
                    <span className="font-serif text-xl text-primary font-semibold">
                      €{item.price}
                    </span>
                    <button
                      onClick={(e) => handleSelectItem(item.id, e)}
                      className={`px-4 py-1.5 border font-sans text-[10px] font-bold tracking-wider uppercase transition-all duration-300 ${
                        selectedItemIds.includes(item.id)
                          ? 'bg-primary text-surface border-primary font-extrabold shadow-md rounded-none'
                          : 'border-on-surface/20 text-on-surface hover:bg-on-surface hover:text-surface rounded-none'
                      }`}
                    >
                      {selectedItemIds.includes(item.id) ? 'Selected' : '+ Tasting'}
                    </button>
                  </div>
                </div>

                {/* Dietary Tags */}
                <div className="flex gap-4 mt-4">
                  {item.isGlutenFree && (
                    <span className="flex items-center gap-1 text-on-surface-variant/60 font-sans text-[10px] tracking-wide uppercase">
                      <Leaf className="w-3 h-3 text-emerald-500" /> Gluten Free
                    </span>
                  )}
                  {item.isVegetarian && (
                    <span className="flex items-center gap-1 text-on-surface-variant/60 font-sans text-[10px] tracking-wide uppercase">
                      <Leaf className="w-3 h-3 text-emerald-500" /> Vegetarian
                    </span>
                  )}
                  {item.isSpicy && (
                    <span className="flex items-center gap-1 text-on-surface-variant/60 font-sans text-[10px] tracking-wide uppercase">
                      <Flame className="w-3 h-3 text-primary" /> Spicy Accents
                    </span>
                  )}
                </div>

                {/* Ingredient hover detail expansion */}
                <div className="mt-4 pt-4 border-t border-dashed border-on-surface/10 flex flex-wrap gap-2 items-center">
                  <span className="font-mono text-[9px] text-primary tracking-widest uppercase">Organic Elements:</span>
                  {item.ingredients.map((ing, i) => (
                    <span key={i} className="font-sans text-[11px] text-on-surface-variant">
                      {ing}{i < item.ingredients.length - 1 ? ' • ' : ''}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Premium Preview & Interactive Builder Sidebar */}
          <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            
            {/* Visual Item Preview Frame - Elegant architectural arch top */}
            <div className="glass-panel p-2 rounded-t-[100px] rounded-b-none border border-on-surface/5 overflow-hidden">
              <div className="aspect-[4/3] rounded-t-[90px] rounded-b-none overflow-hidden bg-surface-container-lowest relative group">
                {hoveredItemId ? (
                  (() => {
                    const item = MENU_ITEMS.find(i => i.id === hoveredItemId);
                    return item && item.image ? (
                      <>
                        <img 
                          className="w-full h-full object-cover transition-transform duration-1000 scale-105"
                          src={item.image} 
                          alt={item.name}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <span className="font-sans text-[9px] text-primary font-bold uppercase tracking-widest">
                            Plated Narrative
                          </span>
                          <h4 className="font-serif text-lg text-white font-medium">
                            {item.name}
                          </h4>
                        </div>
                      </>
                    ) : null;
                  })()
                ) : (
                  <div className="w-full h-full flex flex-col justify-center items-center text-center p-8 bg-surface-container-lowest">
                    <Wine className="w-8 h-8 text-primary/50 mb-3 animate-pulse" />
                    <p className="font-sans text-xs text-on-surface-variant/80">
                      Hover over any dish to preview its elegant culinary plating composition.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Custom Degustation Experience Summary */}
            <div className="glass-panel p-8 rounded-none border border-primary/20 relative overflow-hidden bg-surface-container-low/30">
              <span className="font-sans font-semibold text-primary text-[10px] tracking-widest uppercase block mb-2">
                Bespoke Builder
              </span>
              <h4 className="font-serif text-xl font-normal text-on-surface mb-6">
                Your Tasting Suite
              </h4>
              
              {selectedItemIds.length > 0 ? (
                <div className="space-y-4">
                  <div className="max-h-40 overflow-y-auto pr-2 space-y-3 no-scrollbar">
                    {selectedItemIds.map(id => {
                      const item = MENU_ITEMS.find(i => i.id === id);
                      return item ? (
                        <div key={id} className="flex justify-between items-center text-sm font-sans">
                          <span className="text-on-surface/80 truncate pr-4">{item.name}</span>
                          <span className="font-serif text-primary font-semibold">€{item.price}</span>
                        </div>
                      ) : null;
                    })}
                  </div>
                  
                  <div className="h-px bg-on-surface/10 my-4" />
                  
                  <div className="flex justify-between items-center">
                    <span className="font-sans text-xs text-on-surface-variant uppercase tracking-wider">Total Custom Degustation:</span>
                    <span className="font-serif text-2xl text-primary font-bold">€{calculateTotalExperienceCost()}</span>
                  </div>

                  <p className="font-sans text-[11px] text-on-surface/50 italic leading-relaxed pt-2">
                    Our sommelier will automatically match these custom selections with premium wines upon seating.
                  </p>
                </div>
              ) : (
                <p className="font-sans text-xs text-on-surface-variant/60 leading-relaxed">
                  No courses selected yet. Use the <strong>+ Tasting</strong> button beside dishes to build a personalized degustation story.
                </p>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
