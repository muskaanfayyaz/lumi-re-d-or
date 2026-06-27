import React, { useState } from 'react';
import { Award, Compass, Heart, Eye } from 'lucide-react';
import { TIMELINE } from '../data';

export default function Story() {
  const [activeTimelineIdx, setActiveTimelineIdx] = useState(0);

  const stories = [
    {
      icon: Compass,
      title: "The Solstice Philosophy",
      desc: "Our menu undergoes a complete transformation four times a year. We follow the rhythm of the solstice, mapping the progression of earth, light, and humidity directly onto the flavors that land on your palate."
    },
    {
      icon: Heart,
      title: "Estate Biodynamics",
      desc: "Ninety percent of our wild herbs, edible micro-greens, and root vegetables are harvested daily from our private estate gardens in Provence, ensuring zero preservation loss."
    },
    {
      icon: Eye,
      title: "The Architecture of Light",
      desc: "Lumière d'Or is physically sculpted around the sunset. Large geometric copper panels collect the natural evening light, bouncing soft golden beams into the dining hall to highlight the natural textures of the food."
    }
  ];

  return (
    <section id="story" className="py-24 bg-surface text-on-surface border-t border-on-surface/5">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Story Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-5">
            <span className="font-sans font-semibold text-primary text-xs tracking-[0.3em] uppercase block mb-4">
              Our Vision
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-on-surface tracking-tight font-normal leading-tight">
              A Dialogue Between <br />
              <span className="italic font-light text-primary">Terroir and Luminescence</span>
            </h2>
            <p className="font-sans text-sm text-on-surface/70 mt-6 leading-relaxed">
              At Lumière d'Or, dining is not merely sustenance; it is a sensory translation of time and geography. Each ingredient is selected for its purity and prepared to respect the raw honesty of the soil.
            </p>
            <div className="h-px bg-on-surface/10 my-8" />
            <blockquote className="font-serif italic text-lg text-on-surface-variant border-l-2 border-primary/30 pl-4 py-1">
              "We do not just plate food; we capture the transient soul of the golden hour in culinary art."
            </blockquote>
            <p className="font-sans font-bold text-[10px] tracking-wider text-primary uppercase mt-4">
              — Julian Vasseur, Executive Chef
            </p>
          </div>

          <div className="lg:col-span-7 relative h-[500px]">
            <div className="absolute inset-0 rounded-t-[140px] rounded-b-none overflow-hidden glass-panel p-2">
              <img 
                className="w-full h-full object-cover rounded-t-[130px] rounded-b-none scale-105 hover:scale-100 transition-transform duration-1000" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYdCAOJ9Fy2srlgtmpJ9HernAvDLEGhnrfm58dhHywbHvOtYlEBbCkXHfG_LlcYMRkfsE7NZ5J8xgdvPM1Ra0L4JE7dIHF_2oB3JT4L-r7r7nIPkmVPErqaLfw4JXSoVq1bAcU1CNTGB6iCRCQqPaNfbJJSQV3XJwd-x9xgMj7Kh6duHR6t3VuJldchkLx8O2axtWyjleGBxe32wNulCgR6CroQ3WHprn_YRmArIXEbj9ttRm5CLnuWIsBjEN8IahDU27eQIBdUe8" 
                alt="Plated dish details"
              />
            </div>
            
            {/* Embedded Lifestyle Parallax Cutout */}
            <div className="absolute -bottom-10 -left-10 w-64 h-80 rounded-none overflow-hidden border border-on-surface/10 shadow-2xl hidden md:block glass-panel p-1.5 z-20">
              <img 
                className="w-full h-full object-cover rounded-none" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFJ20EbqL5_DQoFpnUP9pBIlEwNr5osg74MV7jHN3Gi_oVccGTjEMOvpjn4bAinsFBuywvg5Tavk5T7Y81R-B4ILNNb0wKNERFZsHWdtprod3zuv6-sZn7b64PT2RbBE7ABal13ocq49YW85fLseohwSnAwNeG848vmdSaFhYaGSKTGM51rCpUfqE0yM77EA1iy8BkKhO4sQxpVLeqRod31QWzwZR9RVSMopMTBjRTVnYAipMp5BtIvtMSBBddxfzmdEquY-LPwEQ" 
                alt="Warm ambiance reflection"
              />
            </div>
          </div>
        </div>

        {/* Split Screen Atmosphere Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch mb-24 rounded-none overflow-hidden bg-surface-container-lowest border border-on-surface/5">
          <div className="relative min-h-[350px]">
            <img 
              className="absolute inset-0 w-full h-full object-cover opacity-80" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHo968ydWFq90ZYdf2-4twXnBD3mRLWHcpWlUU1ue4tUn55GA-avJlTVCxHD7CUQBcJMhE3fMNRxDT8ewTUktuw1NOTarXeE87qdWLcKyMRbBRHzRvfdUWl2jyly68F-7EfyU9XDEUE4u2rdv0pZ3zzAl3BOq5EhntQ9l_wUGql4nS8EZrlspGBOo3_579vJQk9rC_-oWIXvgksiP6YpMqLCpAxRNS3GXjopme3QtSTVJ_OAvAnINLPaToXkn3c2AZueVBpByEyMs" 
              alt="Intimate candlelit dining"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface-container-lowest" />
          </div>

          <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
            <span className="font-sans font-semibold text-primary text-[10px] tracking-[0.25em] uppercase block mb-4">
              Exclusivity & Warmth
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-on-surface font-normal leading-tight mb-6">
              The Intimate Dining Salon
            </h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed mb-8">
              Bathed in a silent, golden glow, the dining room has been acoustic-mapped to isolate the hum of Paris, ensuring your table remains a peaceful sanctuary. Custom walnut leather booths and hand-blown crystal create a layout that feels incredibly private yet spacious.
            </p>
            <div className="flex items-center gap-6">
              <div className="text-center bg-surface-container-low px-6 py-4 rounded-none border border-on-surface/5">
                <span className="font-serif text-2xl text-primary font-bold">12</span>
                <p className="font-sans text-[10px] text-on-surface/50 uppercase tracking-widest mt-1">Prime Tables</p>
              </div>
              <div className="text-center bg-surface-container-low px-6 py-4 rounded-none border border-on-surface/5">
                <span className="font-serif text-2xl text-primary font-bold">24k</span>
                <p className="font-sans text-[10px] text-on-surface/50 uppercase tracking-widest mt-1">Gold Accents</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Philosophy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {stories.map((s, idx) => (
            <div 
              key={idx}
              className="glass-panel p-8 rounded-none border border-on-surface/5 hover:border-primary/20 transition-all duration-500 group"
            >
              <div className="w-12 h-12 rounded-none bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-surface transition-colors duration-500">
                <s.icon className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-xl text-on-surface font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                {s.title}
              </h4>
              <p className="font-sans text-xs text-on-surface-variant/80 leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Accolades & Milestones Timeline */}
        <div className="glass-panel p-8 md:p-12 rounded-none border border-on-surface/5">
          <div className="text-center mb-12">
            <span className="font-sans font-semibold text-primary text-[10px] tracking-[0.25em] uppercase block mb-3">
              The Journey
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-normal text-on-surface">
              Our Historic Honors
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Timeline Selection buttons */}
            <div className="lg:col-span-4 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 no-scrollbar">
              {TIMELINE.map((m, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTimelineIdx(idx)}
                  className={`px-6 py-4 rounded-none border text-left transition-all duration-300 flex items-center justify-between min-w-[200px] lg:min-w-0 ${
                    activeTimelineIdx === idx
                      ? 'bg-primary text-surface border-primary font-bold shadow-lg shadow-primary/15'
                      : 'bg-surface-container-low/40 text-on-surface/70 border-on-surface/5 hover:text-on-surface'
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="font-mono text-xs tracking-wider opacity-60">{m.year}</span>
                    <span className="font-serif text-sm mt-0.5">{m.organization}</span>
                  </div>
                  <Award className={`w-5 h-5 ${activeTimelineIdx === idx ? 'text-surface' : 'text-primary/60'}`} />
                </button>
              ))}
            </div>

            {/* Interactive Timeline Detail Panel */}
            <div className="lg:col-span-8 bg-surface-container-lowest/80 p-8 rounded-none border border-on-surface/5 min-h-[220px] flex flex-col justify-center">
              <span className="font-sans text-[10px] text-primary font-bold tracking-widest uppercase mb-2">
                {TIMELINE[activeTimelineIdx].category}
              </span>
              <h4 className="font-serif text-2xl md:text-3xl text-on-surface mb-4">
                {TIMELINE[activeTimelineIdx].title}
              </h4>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                Celebrating exceptional precision, culinary focus, and sensory artistry. This milestone represents our enduring commitment to sourcing raw biodynamic estate ingredients and curating world-class wine pairings.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
