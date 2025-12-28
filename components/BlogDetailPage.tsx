import React, { useEffect } from 'react';
import { useApp } from '../utils/store';
import { Reveal } from './Reveal';
import { ArrowLeft, Calendar, Clock, Share2, Linkedin, Twitter, Facebook, User, Tag } from 'lucide-react';

export const BlogDetailPage: React.FC = () => {
  const { t, setView, selectedArticleId } = useApp();

  // Combine featured and regular articles to find the selected one
  const allArticles = [t.blog.featured, ...t.blog.articles];
  const article = allArticles.find((a) => a.id === selectedArticleId);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (!article) {
    // Fallback if no article found
    return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black text-slate-900 dark:text-white font-sans">
            <div className="text-center">
                <h2 className="text-2xl font-bold mb-4 font-display">Article Not Found</h2>
                <button 
                    onClick={() => setView('blog')}
                    className="px-6 py-2 bg-brand-primary text-white rounded-xl font-bold hover:bg-brand-primary/90"
                >
                    Back to Blog
                </button>
            </div>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black pt-24 pb-20 transition-colors duration-500 font-sans">
      
      <div className="max-w-4xl mx-auto px-6 relative">
        
        {/* Navigation */}
        <button 
          onClick={() => setView('blog')}
          className="group flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-brand-primary dark:hover:text-white transition-colors mb-8"
        >
          <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white dark:group-hover:bg-white/10 transition-all">
            <ArrowLeft className="w-5 h-5" />
          </div>
          <span className="text-sm font-medium">{t.nav.backToHome.replace('Home', 'Blog').replace('Beranda', 'Blog')}</span>
        </button>

        {/* Header Section */}
        <Reveal>
            <div className="mb-8">
                <div className="flex flex-wrap gap-3 mb-6 font-sans">
                    <span className="px-3 py-1 bg-brand-primary/10 text-brand-primary rounded-full text-xs font-bold uppercase tracking-wider border border-brand-primary/20">
                        {article.category}
                    </span>
                    <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-xs font-medium px-3 py-1 bg-slate-100 dark:bg-white/5 rounded-full">
                        <Calendar className="w-3 h-3" /> {article.date}
                    </span>
                    <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-xs font-medium px-3 py-1 bg-slate-100 dark:bg-white/5 rounded-full">
                        <Clock className="w-3 h-3" /> {article.readTime || "5 Min Read"}
                    </span>
                </div>
                
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold font-display text-slate-900 dark:text-white leading-tight mb-8">
                    {article.title}
                </h1>

                <div className="flex items-center justify-between border-y border-slate-200 dark:border-white/10 py-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                             <div className="w-full h-full flex items-center justify-center text-slate-400">
                                <User className="w-6 h-6" />
                             </div>
                        </div>
                        <div>
                            <div className="font-bold text-slate-900 dark:text-white text-sm">Editorial Team</div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">Danantara Research Institute</div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        {[Twitter, Linkedin, Facebook, Share2].map((Icon, i) => (
                            <button key={i} className="w-9 h-9 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-400 hover:bg-brand-primary hover:text-white transition-all">
                                <Icon className="w-4 h-4" />
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </Reveal>

        {/* Featured Image */}
        <Reveal delay={0.2}>
            <div className="w-full aspect-video rounded-3xl overflow-hidden mb-12 relative bg-slate-100 dark:bg-[#0A0A0A]">
                 <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 animate-pulse"></div>
                 {/* Abstract Pattern Overlay */}
                 <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>
                 
                 <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-white/80 text-sm italic font-sans">
                        {article.title} - Visual Representation
                    </p>
                 </div>
            </div>
        </Reveal>

        {/* Content Body */}
        <Reveal delay={0.3}>
            <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-slate-900 dark:prose-headings:text-white prose-p:font-sans prose-p:text-slate-600 dark:prose-p:text-slate-300 prose-a:text-brand-primary hover:prose-a:text-brand-secondary prose-strong:text-slate-900 dark:prose-strong:text-white prose-blockquote:border-brand-primary prose-blockquote:bg-brand-primary/5 prose-blockquote:p-4 prose-blockquote:rounded-r-lg prose-blockquote:not-italic prose-blockquote:font-sans">
                 {/* We render HTML string mapping */}
                 <div dangerouslySetInnerHTML={{ __html: article.content || `<p>${article.excerpt}</p>` }} />
            </div>
        </Reveal>

        {/* Tags */}
        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-2 mb-4">
                <Tag className="w-4 h-4 text-brand-primary" />
                <span className="font-bold text-slate-900 dark:text-white font-sans">Related Topics</span>
            </div>
            <div className="flex flex-wrap gap-2">
                {['Investment', 'Strategic Assets', 'Economic Growth', 'Indonesia Emas 2045'].map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 text-sm rounded-lg hover:bg-brand-primary/10 hover:text-brand-primary transition-colors cursor-pointer font-sans">
                        #{tag}
                    </span>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};