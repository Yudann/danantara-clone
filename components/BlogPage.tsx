import React from 'react';
import { useApp } from '../utils/store';
import { Reveal } from './Reveal';
import { ArrowLeft, Clock, Tag, ArrowUpRight, TrendingUp, Search } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const { t, setView, language, setSelectedArticleId } = useApp();

  const categories = Object.values(t.blog.categories);

  const handleReadMore = (id: number) => {
    setSelectedArticleId(id);
    setView('blog-detail');
  };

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
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
               <h1 className="text-4xl md:text-6xl font-bold font-display text-slate-900 dark:text-white mb-6">
                 {t.blog.title}
               </h1>
               <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed font-sans">
                 {t.blog.subtitle}
               </p>
            </div>
            
            {/* Search Bar Visual */}
            <div className="w-full md:w-auto">
               <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search insights..." 
                    className="pl-10 pr-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl w-full md:w-64 text-sm focus:outline-none focus:border-brand-primary/50 transition-colors text-slate-900 dark:text-white font-sans"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
               </div>
            </div>
          </div>
        </Reveal>

        {/* Categories */}
        <Reveal delay={0.1}>
           <div className="flex flex-wrap gap-2 mb-12">
              {categories.map((cat, i) => (
                 <button 
                   key={i}
                   className={`px-4 py-2 rounded-full text-sm font-medium transition-all border font-sans ${
                     i === 0 
                     ? 'bg-brand-primary text-white border-brand-primary' 
                     : 'bg-transparent text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:border-brand-primary/30 hover:text-brand-primary'
                   }`}
                 >
                    {cat}
                 </button>
              ))}
           </div>
        </Reveal>

        {/* Featured Article (Hero Style) */}
        <Reveal delay={0.2}>
           <div className="relative group overflow-hidden rounded-3xl bg-slate-100 dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 min-h-[500px] mb-12 flex flex-col md:flex-row">
              {/* Image Placeholder with Gradient */}
              <div className="w-full md:w-1/2 h-64 md:h-auto relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-brand-primary to-brand-secondary opacity-20"></div>
                 {/* Abstract Shapes */}
                 <div className="absolute inset-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <div className="absolute top-10 left-10 w-32 h-32 bg-brand-primary rounded-full blur-[80px] opacity-60"></div>
                 </div>
                 <div className="absolute bottom-6 left-6 flex gap-2">
                     <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-bold text-white uppercase tracking-wider font-sans">
                        {t.blog.featured.category}
                     </span>
                 </div>
              </div>
              
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative">
                 <div className="flex items-center gap-4 mb-6 text-sm text-slate-500 dark:text-slate-400 font-sans">
                    <div className="flex items-center gap-1">
                       <Clock className="w-4 h-4" />
                       <span>{t.blog.featured.date}</span>
                    </div>
                    <div className="w-1 h-1 bg-slate-300 dark:bg-white/20 rounded-full"></div>
                    <span>{t.blog.featured.readTime}</span>
                 </div>
                 
                 <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 dark:text-white mb-6 leading-tight group-hover:text-brand-primary transition-colors">
                    {t.blog.featured.title}
                 </h2>
                 
                 <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 line-clamp-3 font-sans">
                    {t.blog.featured.excerpt}
                 </p>
                 
                 <button 
                   onClick={() => handleReadMore(t.blog.featured.id)}
                   className="flex items-center gap-2 text-brand-primary font-bold hover:gap-3 transition-all font-sans"
                 >
                    {language === 'id' ? 'Baca Selengkapnya' : 'Read Full Story'}
                    <ArrowUpRight className="w-5 h-5" />
                 </button>
              </div>
           </div>
        </Reveal>

        {/* Recent Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {t.blog.articles.map((article, index) => (
              <Reveal key={article.id} delay={0.1 * (index + 1)} className="h-full">
                 <div className="group flex flex-col h-full bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-6 hover:border-brand-primary/30 transition-all hover:shadow-xl dark:hover:shadow-none hover:-translate-y-1">
                    <div className="flex justify-between items-start mb-4">
                       <span className="px-2 py-1 bg-slate-100 dark:bg-white/5 rounded-md text-[10px] font-bold text-brand-primary uppercase tracking-wider border border-slate-200 dark:border-white/5 font-sans">
                          {article.category}
                       </span>
                       <span className="text-xs text-slate-400 font-mono">{article.date}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white mb-3 line-clamp-2 group-hover:text-brand-primary transition-colors">
                       {article.title}
                    </h3>
                    
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 line-clamp-3 flex-grow font-sans">
                       {article.excerpt}
                    </p>
                    
                    <div className="pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
                       <div className="flex items-center gap-2 text-xs text-slate-500 font-sans">
                          <TrendingUp className="w-3 h-3 text-green-500" />
                          <span>High Impact</span>
                       </div>
                       <button 
                         onClick={() => handleReadMore(article.id)}
                         className="text-slate-900 dark:text-white text-sm font-semibold group-hover:text-brand-primary transition-colors font-sans"
                       >
                          Read More
                       </button>
                    </div>
                 </div>
              </Reveal>
           ))}
        </div>
        
        {/* Newsletter / CTA for Blog */}
        <Reveal delay={0.5}>
           <div className="mt-20 p-12 rounded-3xl bg-brand-primary text-white text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 max-w-2xl mx-auto">
                 <h2 className="text-3xl font-bold mb-4 font-display">{language === 'id' ? 'Jangan Lewatkan Kabar Terbaru' : 'Never Miss an Update'}</h2>
                 <p className="text-white/80 mb-8 text-lg font-sans">
                    {language === 'id' 
                      ? 'Berlangganan buletin kami untuk mendapatkan analisis pasar mendalam dan berita investasi strategis langsung ke inbox Anda.'
                      : 'Subscribe to our newsletter to get in-depth market analysis and strategic investment news directly to your inbox.'}
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <input 
                      type="email" 
                      placeholder={language === 'id' ? "Alamat Email Anda" : "Your Email Address"}
                      className="px-6 py-3 rounded-xl text-slate-900 focus:outline-none w-full sm:w-80 font-sans" 
                    />
                    <button className="px-8 py-3 bg-brand-black text-white font-bold rounded-xl hover:bg-black/80 transition-colors font-sans">
                       {language === 'id' ? 'Berlangganan' : 'Subscribe'}
                    </button>
                 </div>
              </div>
           </div>
        </Reveal>

      </div>
    </div>
  );
};