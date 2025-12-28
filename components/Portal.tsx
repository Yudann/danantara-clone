import React, { useState } from 'react';
import { useApp } from '../utils/store';
import { ArrowLeft, Lock, Mail, ChevronRight, Sparkles } from 'lucide-react';

export const Portal: React.FC = () => {
  const { t, setView } = useApp();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulation of login
    setTimeout(() => {
      setIsLoading(false);
      setView('dashboard'); // Direct access to dashboard
    }, 1000);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-white dark:bg-black overflow-hidden transition-colors duration-500 font-sans">
      
      {/* Background Effects (Matching Hero) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMTIwLCAxMjAsIDEyMCwgMC4xKSIvPjwvc3ZnPg==')] opacity-20"></div>
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[120px] animate-blob"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-brand-secondary/10 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        
        {/* Back Button */}
        <button 
          onClick={() => setView('landing')}
          className="group absolute -top-24 left-6 flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-brand-primary dark:hover:text-white transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white dark:group-hover:bg-white/10 transition-all">
            <ArrowLeft className="w-4 h-4" />
          </div>
          <span className="text-sm font-medium">{t.nav.backToHome}</span>
        </button>

        {/* Card */}
        <div className="bg-white/80 dark:bg-[#0A0A0A]/90 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-8 shadow-2xl dark:shadow-none animate-float">
          
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-primary/10 dark:bg-brand-primary/20 border border-brand-primary/20 mb-4">
              <Sparkles className="w-6 h-6 text-brand-primary dark:text-brand-secondary" />
            </div>
            <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white mb-2">{t.portal.title}</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-sans">
              {t.portal.subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider ml-1">
                {t.portal.email}
              </label>
              <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-primary transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <input 
                  type="email" 
                  required
                  className="w-full bg-slate-50 dark:bg-black/50 border border-slate-200 dark:border-white/10 rounded-xl py-3 pl-10 pr-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-primary/50 focus:ring-2 focus:ring-brand-primary/20 transition-all font-sans"
                  placeholder="name@danantara.id"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  {t.portal.password}
                </label>
                <a href="#" className="text-xs text-brand-primary hover:text-brand-secondary transition-colors">
                  {t.portal.forgot}
                </a>
              </div>
              <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-primary transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <input 
                  type="password" 
                  required
                  className="w-full bg-slate-50 dark:bg-black/50 border border-slate-200 dark:border-white/10 rounded-xl py-3 pl-10 pr-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-primary/50 focus:ring-2 focus:ring-brand-primary/20 transition-all font-sans"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-3.5 bg-brand-black dark:bg-white text-white dark:text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-brand-primary dark:hover:bg-slate-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed group relative overflow-hidden font-sans"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white dark:border-black/30 dark:border-t-black rounded-full animate-spin"></div>
              ) : (
                <>
                  <span className="relative z-10">{t.portal.button}</span>
                  <ChevronRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-brand-secondary to-brand-primary opacity-0 group-hover:opacity-10 dark:group-hover:opacity-0 transition-opacity"></div>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-white/5 text-center">
            <a href="#" className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-brand-primary dark:hover:text-white transition-colors flex items-center justify-center gap-2 font-sans">
              {t.portal.access}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};