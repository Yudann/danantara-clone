import React from 'react';
import { Reveal } from './Reveal';
import { Quote } from 'lucide-react';
import { useApp } from '../utils/store';

export const QuoteSection: React.FC = () => {
  const { t } = useApp();

  return (
    <section className="relative py-40 bg-white dark:bg-black overflow-hidden flex items-center justify-center border-y border-slate-100 dark:border-white/5 transition-colors duration-500">
      
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 opacity-5 dark:opacity-20" 
           style={{ 
             backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`, 
             backgroundSize: '30px 30px' 
           }}>
      </div>
      
      {/* Glowing Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-b from-transparent via-brand-primary to-transparent opacity-50"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <Reveal width="100%">
          <div className="flex justify-center mb-10">
            <div className="w-20 h-20 rounded-2xl bg-brand-gold/10 dark:bg-brand-surface/50 border border-brand-gold/20 dark:border-white/10 flex items-center justify-center shadow-[0_0_30px_-5px_rgba(255,215,0,0.3)] dark:shadow-[0_0_30px_-5px_rgba(255,215,0,0.1)]">
              <Quote className="w-10 h-10 text-brand-gold fill-brand-gold/20" />
            </div>
          </div>
          
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-slate-900 dark:text-white leading-tight italic mb-12 tracking-wide">
            “{t.quote.text.split('kemakmuran')[0]} <span className="text-brand-primary dark:text-brand-gold">kemakmuran</span> {t.quote.text.split('kemakmuran')[1] || ''}”
          </h2>
          
          <div className="flex flex-col items-center gap-4">
            <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white uppercase tracking-[0.3em]">{t.quote.author}</h3>
            <div className="flex items-center gap-3">
               <div className="h-[1px] w-12 bg-slate-300 dark:bg-white/20"></div>
               <p className="text-slate-500 text-sm font-mono font-sans">
                 {t.quote.context}
               </p>
               <div className="h-[1px] w-12 bg-slate-300 dark:bg-white/20"></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};