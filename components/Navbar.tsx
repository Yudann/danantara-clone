import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, Moon, Sun } from 'lucide-react';
import { useApp } from '../utils/store';

interface NavbarProps {
  enableEntranceAnimation?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ enableEntranceAnimation = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, theme, toggleTheme, view, setView, t } = useApp();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: "#hero", type: 'scroll' },
    { name: t.nav.highlights, href: "#highlights", type: 'scroll' },
    { name: t.nav.about, href: "wiki", type: 'page', view: 'wiki' },
    { name: t.nav.blog, href: "blog", type: 'page', view: 'blog' },
  ];

  const handleLinkClick = (e: React.MouseEvent, link: {name: string, href: string, type: string, view?: string}) => {
    e.preventDefault();
    
    if (link.type === 'page' && link.view) {
        setView(link.view as any);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        if (view !== 'landing') {
            setView('landing');
            setTimeout(() => {
                const element = document.querySelector(link.href);
                element?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            const element = document.querySelector(link.href);
            element?.scrollIntoView({ behavior: 'smooth' });
        }
    }
    setIsOpen(false);
  }

  // Animation Utility Class
  const getEntranceClass = (delayIndex: number) => {
    // Start hidden (opacity-0) so it doesn't show behind splash, then animate in
    return enableEntranceAnimation 
        ? `opacity-0 animate-slide-down-fade` 
        : 'opacity-0';
  }
  
  const getDelayStyle = (delayIndex: number) => {
     // Reduced delay significantly for immediate feel after splash
     return enableEntranceAnimation ? { animationDelay: `${delayIndex * 50 + 50}ms` } : {};
  }

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex justify-center pt-4 px-4 ${
        isScrolled ? 'pt-2' : 'pt-6'
      }`}
    >
      <div className={`
        relative w-full max-w-6xl rounded-2xl border transition-all duration-300
        flex justify-between items-center px-6 py-3
        ${isScrolled 
          ? 'bg-white/80 dark:bg-black/80 border-black/5 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.1)] backdrop-blur-xl' 
          : 'bg-transparent border-transparent'}
      `}>
        {/* Logo Area - Stagger Index 0 */}
        <button 
          onClick={() => setView('landing')} 
          className={`flex items-center gap-3 group/logo text-left ${getEntranceClass(0)}`}
          style={getDelayStyle(0)}
        >
          <div className="w-9 h-9 relative group">
            <div className="absolute inset-0 bg-brand-primary rounded-xl blur opacity-20 dark:opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative w-full h-full bg-gradient-to-br from-brand-primary to-brand-secondary rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20">
               <span className="text-white font-bold font-display text-lg leading-none mt-0.5">D</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-black dark:text-white font-bold font-display text-lg leading-tight tracking-tight group-hover/logo:text-brand-primary dark:group-hover/logo:text-white transition-colors">DANANTARA</span>
            <span className="text-brand-primary dark:text-brand-secondary text-[10px] uppercase tracking-[0.2em] font-medium font-sans">Indonesia</span>
          </div>
        </button>

        {/* Desktop Menu - Stagger Indices 1-4 */}
        {view !== 'portal' && (
          <div className="hidden md:flex items-center gap-1 bg-black/5 dark:bg-white/5 rounded-full p-1 border border-black/5 dark:border-white/5">
            {navLinks.map((link, index) => (
              <a 
                key={link.name}
                href={link.href} 
                onClick={(e) => handleLinkClick(e, link)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all hover:bg-black/5 dark:hover:bg-white/10
                  ${(link.type === 'page' && view === link.view) || (link.type === 'scroll' && view === 'landing' && link.href === '#hero' && !isScrolled) 
                    ? 'text-brand-primary dark:text-white font-bold bg-white dark:bg-white/10 shadow-sm' 
                    : 'text-slate-600 dark:text-slate-300 hover:text-black dark:hover:text-white'
                  }
                  ${getEntranceClass(index + 1)}
                `}
                style={getDelayStyle(index + 1)}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}

        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle - Stagger 5 */}
          <button 
            onClick={toggleTheme}
            className={`p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/5 transition-colors ${getEntranceClass(5)}`}
            style={getDelayStyle(5)}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Language Toggle - Stagger 6 */}
          <button 
            onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
            className={`flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-black dark:hover:text-white transition-colors text-xs font-medium group px-3 py-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 border border-transparent hover:border-black/10 dark:hover:border-white/10 ${getEntranceClass(6)}`}
            style={getDelayStyle(6)}
          >
            <Globe className="w-3 h-3 text-brand-primary dark:text-brand-secondary" />
            <span>{language === 'id' ? 'ID' : 'EN'}</span>
          </button>
          
          {/* Portal/Login Button - Stagger 7 */}
          {view === 'landing' || view === 'wiki' || view === 'blog' ? (
            <button 
              onClick={() => setView('portal')}
              className={`bg-brand-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-lg text-xs font-bold hover:bg-brand-primary dark:hover:bg-brand-secondary hover:text-white dark:hover:text-white transition-colors ${getEntranceClass(7)}`}
              style={getDelayStyle(7)}
            >
              {t.nav.portal}
            </button>
          ) : (
             <button 
              onClick={() => setView('landing')}
              className="bg-slate-100 text-slate-900 dark:bg-white/10 dark:text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-slate-200 dark:hover:bg-white/20 transition-colors"
            >
              {t.nav.backToHome}
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-black dark:text-white p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg transition-colors"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-24 left-4 right-4 bg-white/95 dark:bg-black/95 border border-black/10 dark:border-white/10 rounded-2xl p-4 backdrop-blur-xl animate-fade-in-down z-40 shadow-2xl">
          <div className="flex flex-col gap-2">
            {(view === 'landing' || view === 'wiki' || view === 'blog') && navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                className="text-slate-600 dark:text-slate-300 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 text-base font-medium py-3 px-4 rounded-xl transition-all"
                onClick={(e) => handleLinkClick(e, link)}
              >
                {link.name}
              </a>
            ))}
            <div className="h-[1px] bg-black/10 dark:bg-white/10 my-2"></div>
            <div className="flex justify-between items-center px-4 py-2">
               <span className="text-sm text-slate-500">Mode</span>
               <button 
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-black/5 dark:bg-white/5"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-white" /> : <Moon className="w-4 h-4 text-black" />}
              </button>
            </div>
             <div className="flex justify-between items-center px-4 py-2">
               <span className="text-sm text-slate-500">Language</span>
               <button 
                onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
                className="text-sm font-bold text-brand-primary dark:text-brand-secondary"
               >
                {language === 'id' ? 'Bahasa Indonesia' : 'English'}
               </button>
            </div>
            
            <button 
              onClick={() => {
                setView(view === 'portal' ? 'landing' : 'portal');
                setIsOpen(false);
              }}
              className="bg-brand-primary text-white py-3 rounded-xl font-bold text-sm w-full mt-2"
            >
               {view === 'portal' ? t.nav.backToHome : t.nav.portal}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};