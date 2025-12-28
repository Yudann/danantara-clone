import React from 'react';
import { Reveal } from './Reveal';
import { Target, Flag, CheckCircle2 } from 'lucide-react';
import { useApp } from '../utils/store';

export const VisionMission: React.FC = () => {
  const { t } = useApp();

  return (
    <section id="vision" className="py-32 bg-slate-50 dark:bg-black relative transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Visi Card */}
          <Reveal className="h-full">
            <div className="group relative h-full bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-3xl p-10 overflow-hidden hover:border-brand-secondary/30 transition-all duration-500 shadow-xl dark:shadow-none">
              <div className="absolute inset-0 bg-gradient-to-b from-brand-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center justify-between mb-8">
                   <h2 className="text-4xl font-bold font-display text-slate-900 dark:text-white">{t.visionMission.vision.title}</h2>
                   <div className="p-3 rounded-full bg-brand-secondary/10 border border-brand-secondary/20 group-hover:bg-brand-secondary/20 transition-colors">
                      <Target className="w-8 h-8 text-brand-secondary" />
                   </div>
                </div>
                
                <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-8 font-sans">
                  {t.visionMission.vision.desc}
                </p>

                <div className="mt-auto pt-8 border-t border-slate-100 dark:border-white/5">
                   <p className="text-slate-500 dark:text-white/60 text-sm font-sans">
                      Powering the future with <span className="text-brand-secondary font-semibold">Sustainable Investment</span>
                   </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Misi Card */}
          <Reveal delay={0.2} className="h-full">
             <div className="group relative h-full bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-3xl p-10 overflow-hidden hover:border-brand-primary/30 transition-all duration-500 shadow-xl dark:shadow-none">
              <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center justify-between mb-8">
                   <h2 className="text-4xl font-bold font-display text-slate-900 dark:text-white">{t.visionMission.mission.title}</h2>
                   <div className="p-3 rounded-full bg-brand-primary/10 border border-brand-primary/20 group-hover:bg-brand-primary/20 transition-colors">
                      <Flag className="w-8 h-8 text-brand-primary" />
                   </div>
                </div>
                
                <div className="space-y-6">
                   {t.visionMission.mission.points.map((point, index) => (
                      <div key={index} className="flex gap-4 items-start">
                        <CheckCircle2 className="w-6 h-6 text-brand-primary shrink-0 mt-1" />
                        <p className="text-slate-600 dark:text-slate-300 text-lg font-sans">
                          {point}
                        </p>
                      </div>
                   ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
};