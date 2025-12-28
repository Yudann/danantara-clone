import React from 'react';
import { useApp } from '../utils/store';
import { Reveal } from './Reveal';
import { ArrowLeft, Landmark, TrendingUp, Users, Building2, Wallet, RefreshCw, ChevronRight, User, Milestone } from 'lucide-react';

export const WikiPage: React.FC = () => {
  const { t, setView } = useApp();

  return (
    <div className="min-h-screen bg-white dark:bg-black pt-24 pb-20 px-6 transition-colors duration-500 font-sans">
      
      {/* Navigation Back */}
      <div className="max-w-7xl mx-auto mb-10">
        <button 
          onClick={() => setView('landing')}
          className="group flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-brand-primary dark:hover:text-white transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white dark:group-hover:bg-white/10 transition-all">
            <ArrowLeft className="w-4 h-4" />
          </div>
          <span className="text-sm font-medium font-sans">{t.nav.backToHome}</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <Reveal>
          <div className="mb-20">
            <h1 className="text-4xl md:text-6xl font-bold font-display text-slate-900 dark:text-white mb-6">
              {t.wiki.title}
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed font-sans">
              {t.wiki.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Section 1: History */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32 border-b border-slate-200 dark:border-white/10 pb-20">
          <div className="lg:col-span-4">
             <div className="sticky top-32">
               <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white mb-4 flex items-center gap-3">
                 <div className="w-2 h-8 bg-brand-primary rounded-full"></div>
                 {t.wiki.history.title}
               </h2>
               <div className="text-sm font-mono text-brand-primary mb-2">{t.wiki.history.date}</div>
             </div>
          </div>
          <div className="lg:col-span-8">
             <Reveal>
              <div className="bg-slate-50 dark:bg-[#0A0A0A] p-8 rounded-3xl border border-slate-200 dark:border-white/10">
                <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed font-sans">
                  {t.wiki.history.content}
                </p>
              </div>
             </Reveal>
          </div>
        </div>

        {/* Section 2: Leadership / Governance */}
        <div className="mb-32">
           <Reveal>
             <div className="text-center mb-16">
               <h2 className="text-3xl font-bold font-display text-slate-900 dark:text-white mb-2">{t.wiki.leadership.title}</h2>
               <p className="text-slate-500 dark:text-slate-400 font-sans">{t.wiki.leadership.subtitle}</p>
             </div>
           </Reveal>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {t.wiki.leadership.list.map((leader, index) => (
                <Reveal key={index} delay={index * 0.1} className="h-full">
                  <div className="group h-full bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-3xl p-8 hover:border-brand-primary/50 transition-colors relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 rounded-bl-[80px] -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                    <div className="mb-6">
                       <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center mb-4">
                          <User className="w-8 h-8 text-slate-700 dark:text-white" />
                       </div>
                       <div className="text-xs font-bold text-brand-primary uppercase tracking-wider mb-1 font-display">{leader.role}</div>
                       <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">{leader.name}</h3>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed border-t border-slate-100 dark:border-white/5 pt-4 font-sans">
                       {leader.desc}
                    </p>
                  </div>
                </Reveal>
             ))}
           </div>
        </div>

        {/* Section 3: Roadmap */}
        <div className="mb-32">
           <Reveal>
             <div className="flex items-center gap-3 mb-12">
               <Milestone className="w-6 h-6 text-brand-secondary" />
               <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white">{t.wiki.roadmap.title}</h2>
             </div>
           </Reveal>
           
           <div className="relative border-l-2 border-slate-200 dark:border-white/10 ml-4 md:ml-6 space-y-12">
              {t.wiki.roadmap.steps.map((step, index) => (
                <Reveal key={index} delay={index * 0.1}>
                  <div className="relative pl-8 md:pl-12">
                     <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white dark:bg-black border-4 border-brand-primary"></div>
                     <div className="flex flex-col md:flex-row gap-2 md:gap-8 items-start">
                        <div className="md:w-32 shrink-0 font-display text-brand-primary font-bold text-xl">{step.year}</div>
                        <div>
                           <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white mb-2">{step.title}</h3>
                           <p className="text-slate-600 dark:text-slate-400 max-w-2xl font-sans">{step.desc}</p>
                        </div>
                     </div>
                  </div>
                </Reveal>
              ))}
           </div>
        </div>

        {/* Section 4: How It Works (Visual Flow) */}
        <div className="mb-32">
           <Reveal>
             <div className="text-center mb-16">
               <h2 className="text-3xl font-bold font-display text-slate-900 dark:text-white mb-2">{t.wiki.mechanism.title}</h2>
               <p className="text-slate-500 dark:text-slate-400 font-sans">{t.wiki.mechanism.subtitle}</p>
             </div>
           </Reveal>

           <div className="relative">
             {/* Connecting Line (Desktop) */}
             <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent -translate-y-1/2"></div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Step 1 */}
                <div className="relative group">
                   <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 p-6 rounded-2xl h-full hover:border-brand-primary/50 transition-colors z-10 relative shadow-lg dark:shadow-none">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-xl flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
                         <Landmark className="w-6 h-6" />
                      </div>
                      <div className="absolute -top-3 -right-3 w-8 h-8 bg-slate-900 dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center font-bold text-sm font-display">1</div>
                      <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white mb-2">{t.wiki.mechanism.steps[0].title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-sans">{t.wiki.mechanism.steps[0].desc}</p>
                   </div>
                   <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-20 text-brand-primary/50">
                      <ChevronRight className="w-6 h-6" />
                   </div>
                </div>

                {/* Step 2 */}
                <div className="relative group">
                   <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 p-6 rounded-2xl h-full hover:border-brand-primary/50 transition-colors z-10 relative shadow-lg dark:shadow-none">
                      <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-xl flex items-center justify-center mb-4 text-purple-600 dark:text-purple-400">
                         <RefreshCw className="w-6 h-6 animate-spin-slow" />
                      </div>
                      <div className="absolute -top-3 -right-3 w-8 h-8 bg-slate-900 dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center font-bold text-sm font-display">2</div>
                      <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white mb-2">{t.wiki.mechanism.steps[1].title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-sans">{t.wiki.mechanism.steps[1].desc}</p>
                   </div>
                   <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-20 text-brand-primary/50">
                      <ChevronRight className="w-6 h-6" />
                   </div>
                </div>

                {/* Step 3 */}
                <div className="relative group">
                   <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 p-6 rounded-2xl h-full hover:border-brand-primary/50 transition-colors z-10 relative shadow-lg dark:shadow-none">
                      <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-xl flex items-center justify-center mb-4 text-orange-600 dark:text-orange-400">
                         <Wallet className="w-6 h-6" />
                      </div>
                      <div className="absolute -top-3 -right-3 w-8 h-8 bg-slate-900 dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center font-bold text-sm font-display">3</div>
                      <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white mb-2">{t.wiki.mechanism.steps[2].title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-sans">{t.wiki.mechanism.steps[2].desc}</p>
                   </div>
                   <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-20 text-brand-primary/50">
                      <ChevronRight className="w-6 h-6" />
                   </div>
                </div>

                {/* Step 4 */}
                <div className="relative group">
                   <div className="bg-brand-primary dark:bg-brand-primary/10 border border-brand-primary/20 p-6 rounded-2xl h-full relative z-10 shadow-lg dark:shadow-none">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4 text-white">
                         <TrendingUp className="w-6 h-6" />
                      </div>
                      <div className="absolute -top-3 -right-3 w-8 h-8 bg-white text-brand-primary rounded-full flex items-center justify-center font-bold text-sm font-display">4</div>
                      <h3 className="text-lg font-bold font-display text-white mb-2">{t.wiki.mechanism.steps[3].title}</h3>
                      <p className="text-sm text-white/80 font-sans">{t.wiki.mechanism.steps[3].desc}</p>
                   </div>
                </div>

             </div>
           </div>
        </div>

        {/* Section 5: Assets Grid */}
        <div>
           <Reveal>
             <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-slate-200 dark:border-white/10 pb-6">
               <div>
                  <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                    <Building2 className="w-6 h-6 text-brand-secondary" />
                    {t.wiki.assets.title}
                  </h2>
                  <p className="text-slate-500 dark:text-slate-400 max-w-lg font-sans">{t.wiki.assets.desc}</p>
               </div>
               <div className="text-4xl font-bold font-display text-brand-primary mt-4 md:mt-0">$600B+</div>
             </div>
           </Reveal>

           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {t.wiki.assets.list.map((asset, i) => (
                <div key={i} className="group p-6 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:bg-white dark:hover:bg-white/10 hover:shadow-xl transition-all flex flex-col items-center justify-center text-center h-32">
                   <div className="font-bold font-display text-slate-900 dark:text-white group-hover:text-brand-primary transition-colors">{asset}</div>
                   <div className="mt-2 text-[10px] text-slate-400 uppercase tracking-wider font-sans">Strategic Asset</div>
                </div>
              ))}
              <div className="p-6 rounded-2xl border border-dashed border-slate-300 dark:border-white/10 flex flex-col items-center justify-center text-center h-32 text-slate-400">
                  <div className="text-sm font-medium font-sans">+ Others</div>
                  <div className="text-[10px] font-sans">Future Consolidation</div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};