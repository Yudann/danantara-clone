import React from 'react';
import { Reveal } from './Reveal';
import { Zap, Hourglass, Map, ArrowUpRight, Layers, Box, Cpu } from 'lucide-react';
import { useApp } from '../utils/store';

export const About: React.FC = () => {
  const { t, setView, language } = useApp();

  return (
    <section id="highlights" className="py-32 bg-slate-50 dark:bg-black relative overflow-hidden transition-colors duration-500">
      
      {/* Ambient background light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <Reveal className="mb-20 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-secondary/10 border border-brand-secondary/20 text-brand-secondary text-xs font-bold uppercase tracking-wider mb-6 font-display">
            <Layers className="w-3 h-3" />
            {t.about.badge}
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-slate-900 dark:text-white leading-tight mb-6">
            {t.about.title} <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-brand-primary">{t.about.title_highlight}</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-sans">
            {t.about.desc}
          </p>
        </Reveal>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(180px,auto)]">
          
          {/* Card 1: Large Left */}
          <div className="md:col-span-2 row-span-2 relative group overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] shadow-xl dark:shadow-none hover:border-brand-primary/30 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="p-10 h-full flex flex-col justify-between relative z-10">
               <div>
                  <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 dark:bg-brand-primary/20 border border-brand-primary/20 dark:border-brand-primary/30 flex items-center justify-center mb-6">
                    <Zap className="w-7 h-7 text-brand-primary" />
                  </div>
                  <h3 className="text-3xl font-bold font-display text-slate-900 dark:text-white mb-4">{t.about.cards.daya.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-md font-sans">
                    {t.about.cards.daya.desc}
                  </p>
               </div>
               <button 
                  onClick={() => {
                     setView('wiki');
                     window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center gap-2 text-brand-primary dark:text-brand-secondary font-semibold mt-8 group-hover:translate-x-2 transition-transform cursor-pointer font-sans"
               >
                  {language === 'id' ? 'Pelajari Lebih Lanjut' : 'Learn More'} <ArrowUpRight className="w-4 h-4" />
               </button>
            </div>
            {/* Abstract visual decor */}
            <div className="absolute right-0 bottom-0 w-64 h-64 bg-gradient-to-tl from-brand-primary/10 to-transparent rounded-tl-[100px] opacity-50 group-hover:scale-110 transition-transform duration-700"></div>
          </div>

          {/* Card 2: Top Right */}
          <div className="relative group overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] shadow-xl dark:shadow-none hover:border-brand-secondary/50 transition-all duration-300">
            <div className="p-8 h-full flex flex-col">
               <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-500/20 flex items-center justify-center">
                    <Hourglass className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <Cpu className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-colors" />
               </div>
               <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white mb-2">{t.about.cards.anagata.title}</h3>
               <p className="text-slate-600 dark:text-slate-400 text-sm font-sans">{t.about.cards.anagata.desc}</p>
            </div>
          </div>

          {/* Card 3: Middle Right */}
          <div className="relative group overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] shadow-xl dark:shadow-none hover:border-brand-accent/50 transition-all duration-300">
             <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-full blur-2xl"></div>
             <div className="p-8 h-full flex flex-col">
               <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-500/20 flex items-center justify-center">
                    <Map className="w-6 h-6 text-brand-accent" />
                  </div>
                  <Box className="w-5 h-5 text-slate-400 group-hover:text-brand-accent transition-colors" />
               </div>
               <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white mb-2">{t.about.cards.nusantara.title}</h3>
               <p className="text-slate-600 dark:text-slate-400 text-sm font-sans">{t.about.cards.nusantara.desc}</p>
            </div>
          </div>

          {/* Card 4: Bottom Full Width */}
          <div className="md:col-span-3 relative group overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-gradient-to-r from-slate-100 to-white dark:from-[#0f0f0f] dark:to-black p-1 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-xl dark:shadow-none">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 dark:opacity-20"></div>
             <div className="flex flex-col md:flex-row items-center justify-between p-8 md:px-12 gap-8 relative z-10">
                <div className="flex-1">
                   <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white mb-2">{t.about.cards.mandate.title}</h3>
                   <p className="text-slate-600 dark:text-slate-400 font-sans">
                      {t.about.cards.mandate.desc}
                   </p>
                </div>
                <div className="flex gap-4 md:gap-12 text-center md:text-left flex-wrap md:flex-nowrap justify-center">
                   {t.about.cards.mandate.stats.map((stat, i) => (
                      <React.Fragment key={i}>
                         <div>
                            <div className="text-xl md:text-2xl font-bold font-display text-slate-900 dark:text-white mb-1">{stat.split(' ')[0]}</div>
                            <div className="text-xs text-brand-primary dark:text-brand-secondary uppercase tracking-widest font-sans">{stat.split(' ').slice(1).join(' ')}</div>
                         </div>
                         {i !== 2 && <div className="hidden md:block w-px h-12 bg-slate-300 dark:bg-white/10"></div>}
                      </React.Fragment>
                   ))}
                </div>
             </div>
          </div>

        </div>

      </div>
    </section>
  );
};