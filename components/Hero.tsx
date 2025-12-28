import React from 'react';
import { ArrowRight, Activity, Globe, Shield, Wallet, BarChart3, TrendingUp, Zap } from 'lucide-react';
import { useApp } from '../utils/store';
import { ThreeBackground } from './ThreeBackground';

interface HeroProps {
  enableEntrance?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ enableEntrance = false }) => {
  const { t } = useApp();

  // Helper for staged entrance animations
  const getEntranceStyle = (delayMs: number) => ({
    opacity: enableEntrance ? 1 : 0,
    transform: enableEntrance ? 'translateY(0)' : 'translateY(30px)',
    transition: `all 1000ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`
  });

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-white dark:bg-black transition-colors duration-500">
      
      {/* 3D Background */}
      <ThreeBackground />

      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radial Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-black"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-white/50 via-transparent to-white/50 dark:from-black/80 dark:via-transparent dark:to-black/80"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 w-full z-10 flex flex-col items-center text-center">
        
        {/* 1. Tagline Pill */}
        <div style={getEntranceStyle(600)}> {/* Starts after Navbar (approx 500ms) */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-md mb-8 hover:bg-white/80 dark:hover:bg-white/10 transition-colors shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary dark:bg-brand-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary dark:bg-brand-secondary"></span>
                </span>
                <span className="text-xs font-semibold tracking-widest text-slate-600 dark:text-slate-300 uppercase font-sans">{t.hero.tag}</span>
            </div>
        </div>

        {/* 2. Main Title */}
        <h1 
            className="text-6xl md:text-8xl lg:text-9xl font-bold font-display text-slate-900 dark:text-white leading-[0.9] tracking-tight mb-8 max-w-5xl"
            style={getEntranceStyle(700)}
        >
            {t.hero.title} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-brand-primary to-brand-secondary dark:from-brand-secondary dark:via-brand-primary dark:to-brand-primary/50 filter drop-shadow-2xl">
                {t.hero.title2}
            </span>
        </h1>

        {/* 3. Subtitle */}
        <p 
            className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed max-w-2xl mx-auto font-sans"
            style={getEntranceStyle(800)}
        >
            {t.hero.subtitle}
        </p>

        {/* 4. CTA Buttons */}
        <div 
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-16"
            style={getEntranceStyle(900)}
        >
            <a href="#about" className="group relative px-8 py-4 bg-brand-black dark:bg-white text-white dark:text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl shadow-brand-primary/20">
                <div className="absolute inset-0 bg-gradient-to-r from-brand-secondary to-brand-primary opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <span className="relative flex items-center justify-center gap-2 font-sans">
                {t.hero.cta_primary}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
            </a>
            <a href="#vision" className="px-8 py-4 bg-white/50 dark:bg-white/5 text-slate-900 dark:text-white font-semibold rounded-full border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 transition-all hover:border-slate-300 dark:hover:border-white/20 backdrop-blur-sm font-sans">
                {t.hero.cta_secondary}
            </a>
        </div>

        {/* 5. Central Holographic Dashboard (Visual Anchor) */}
        <div 
            className="w-full max-w-4xl relative perspective-1000"
            style={getEntranceStyle(1000)}
        >
            {/* Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-32 bg-brand-primary/20 blur-[100px] rounded-full"></div>

            {/* The Glass Console */}
            <div className="relative bg-white/40 dark:bg-[#0A0A0A]/60 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl md:rounded-[2rem] p-2 shadow-2xl overflow-hidden transform md:rotate-x-12 transition-transform duration-700 hover:rotate-x-0 group">
                
                {/* Glossy Reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>

                <div className="bg-slate-50/50 dark:bg-black/40 rounded-xl md:rounded-3xl border border-white/10 p-4 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Left Panel: Asset Value */}
                    <div className="flex flex-col justify-between p-4 rounded-2xl bg-white/50 dark:bg-white/5 border border-white/10">
                         <div className="flex items-center gap-2 mb-4">
                            <div className="p-2 rounded-lg bg-green-500/10 text-green-500">
                                <Wallet className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-bold font-display text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total AUM</span>
                         </div>
                         <div>
                             <div className="text-3xl font-bold font-display text-slate-900 dark:text-white mb-1">$600.5B</div>
                             <div className="flex items-center gap-1 text-sm text-green-600 dark:text-green-400 font-medium font-mono">
                                <TrendingUp className="w-3 h-3" /> +12.4% <span className="text-slate-400 ml-1">YoY</span>
                             </div>
                         </div>
                         {/* Mini Chart */}
                         <div className="h-10 mt-4 flex items-end gap-1">
                             {[40, 60, 45, 70, 85, 60, 90].map((h, i) => (
                                 <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-brand-primary/20 rounded-sm"></div>
                             ))}
                         </div>
                    </div>

                    {/* Middle Panel: Map / Connectivity */}
                    <div className="md:col-span-2 relative rounded-2xl bg-slate-900 border border-white/10 overflow-hidden flex flex-col justify-between p-6 group-hover:border-brand-primary/30 transition-colors">
                        <div className="absolute inset-0 opacity-30">
                           {/* Simplified Map Grid */}
                           <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                        </div>
                        
                        <div className="relative z-10 flex justify-between items-start">
                            <div>
                                <h3 className="text-white font-bold font-display text-lg flex items-center gap-2">
                                    <Globe className="w-4 h-4 text-brand-secondary" /> Global Network
                                </h3>
                                <p className="text-xs text-slate-400 font-sans">Real-time asset tracking</p>
                            </div>
                            <div className="flex items-center gap-2 px-2 py-1 rounded bg-green-500/20 border border-green-500/30">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                <span className="text-[10px] text-green-400 font-bold uppercase font-mono">Live</span>
                            </div>
                        </div>

                        <div className="relative z-10 mt-6 grid grid-cols-3 gap-4">
                            <div className="text-center">
                                <div className="text-2xl font-bold font-display text-white">7</div>
                                <div className="text-[10px] text-slate-400 uppercase font-sans">Strategic Assets</div>
                            </div>
                            <div className="text-center border-x border-white/10">
                                <div className="text-2xl font-bold font-display text-brand-secondary">34</div>
                                <div className="text-[10px] text-slate-400 uppercase font-sans">Global Partners</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold font-display text-brand-primary">A+</div>
                                <div className="text-[10px] text-slate-400 uppercase font-sans">ESG Rating</div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar of Console */}
                <div className="mt-2 flex items-center justify-between px-4 text-[10px] text-slate-400 font-display">
                    <div className="flex gap-4">
                        <span>SYS: ONLINE</span>
                        <span>LAT: 3.5ms</span>
                    </div>
                    <div>DANANTARA OS v2.0</div>
                </div>

            </div>
        </div>

        {/* 6. Footer Badges */}
        <div 
            className="mt-16 flex flex-wrap justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500"
            style={getEntranceStyle(1100)}
        >
            <div className="flex items-center gap-2 text-slate-900 dark:text-white">
                <Shield className="w-5 h-5 text-brand-primary" />
                <span className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 font-display">{t.hero.stats.backed}</span>
            </div>
            <div className="w-px h-4 bg-slate-300 dark:bg-white/10 hidden sm:block"></div>
            <div className="flex items-center gap-2 text-slate-900 dark:text-white">
                <Globe className="w-5 h-5 text-brand-secondary" />
                <span className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 font-display">{t.hero.stats.reach}</span>
            </div>
            <div className="w-px h-4 bg-slate-300 dark:bg-white/10 hidden sm:block"></div>
            <div className="flex items-center gap-2 text-slate-900 dark:text-white">
                <Zap className="w-5 h-5 text-brand-accent" />
                <span className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 font-display">{t.hero.stats.secure}</span>
            </div>
        </div>

      </div>
    </section>
  );
};