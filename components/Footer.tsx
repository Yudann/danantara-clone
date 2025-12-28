import React from 'react';
import { Mail, MapPin, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';
import { useApp } from '../utils/store';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useApp();

  return (
    <footer id="contact" className="bg-slate-50 dark:bg-black border-t border-slate-200 dark:border-white/10 pt-20 pb-8 relative transition-colors duration-500 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-12">
           <div className="max-w-md">
              <div className="flex items-center gap-3 mb-6">
                 <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20">
                   <span className="text-white font-bold font-display text-xl">D</span>
                 </div>
                 <span className="text-2xl font-bold font-display text-slate-900 dark:text-white tracking-tight">DANANTARA</span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-8 font-sans">
                {t.footer.desc}
              </p>
              <div className="flex gap-4">
                 {[Twitter, Linkedin, Instagram].map((Icon, i) => (
                    <a key={i} href="#" className="w-10 h-10 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-brand-primary hover:text-white dark:hover:bg-white/10 dark:hover:text-white hover:border-brand-primary dark:hover:border-white/20 transition-all">
                       <Icon className="w-4 h-4" />
                    </a>
                 ))}
              </div>
           </div>

           <div className="grid grid-cols-2 gap-12 sm:gap-24">
              <div>
                 <h4 className="text-slate-900 dark:text-white font-bold mb-6 font-display">Menu</h4>
                 <ul className="flex flex-col gap-4">
                    {[t.nav.home, t.nav.about, t.nav.blog, t.nav.contact].map((item) => (
                       <li key={item}>
                          <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-brand-primary dark:hover:text-brand-secondary transition-colors text-sm font-medium font-sans">{item}</a>
                       </li>
                    ))}
                 </ul>
              </div>
              <div>
                 <h4 className="text-slate-900 dark:text-white font-bold mb-6 font-display">{t.nav.contact}</h4>
                 <ul className="flex flex-col gap-4">
                    <li className="flex gap-3 text-slate-600 dark:text-slate-400 text-sm">
                       <MapPin className="w-4 h-4 text-brand-primary shrink-0" />
                       <span className="leading-relaxed font-sans">
                          {t.footer.address}
                       </span>
                    </li>
                    <li className="flex gap-3 text-slate-600 dark:text-slate-400 text-sm items-center">
                       <Mail className="w-4 h-4 text-brand-primary shrink-0" />
                       <a href="mailto:contact@danantaraindonesia.com" className="hover:text-brand-primary dark:hover:text-white transition-colors font-sans">contact@danantara.id</a>
                    </li>
                 </ul>
              </div>
           </div>
        </div>

        {/* Subscribe Section */}
        <div className="border-t border-slate-200 dark:border-white/10 pt-12 pb-12">
           <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                 <h5 className="text-slate-900 dark:text-white font-bold mb-2 font-display">{t.footer.subscribe.title}</h5>
                 <p className="text-slate-500 dark:text-slate-500 text-sm font-sans">{t.footer.subscribe.subtitle}</p>
              </div>
              <div className="w-full md:w-auto flex shadow-sm">
                 <input type="email" placeholder={t.footer.subscribe.placeholder} className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-l-lg px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-brand-primary w-full md:w-64 font-sans" />
                 <button className="bg-brand-primary text-white px-6 py-3 rounded-r-lg font-bold hover:bg-brand-primary/80 transition-colors flex items-center gap-2 font-sans">
                    {t.footer.subscribe.button} <ArrowRight className="w-4 h-4" />
                 </button>
              </div>
           </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-200 dark:border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 dark:text-slate-600 font-sans">
          <p>{t.footer.copyright}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-800 dark:hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-800 dark:hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-800 dark:hover:text-slate-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};