import React, { useState } from 'react';
import { useApp } from '../utils/store';
import { 
  LayoutDashboard, 
  BarChart3, 
  FileText, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  Wallet,
  TrendingUp,
  Briefcase,
  Leaf,
  Download,
  Shield,
  User,
  ArrowUpRight,
  ArrowDownRight,
  LayoutGrid,
  List,
  Filter,
  MoreHorizontal,
  PieChart,
  Activity,
  Calendar,
  FileSpreadsheet,
  File,
  Globe,
  Moon,
  Smartphone,
  Monitor,
  Lock,
  Key,
  Mail,
  Check,
  X,
  CreditCard,
  Users
} from 'lucide-react';
import { Reveal } from './Reveal';

export const Dashboard: React.FC = () => {
  const { t, setView } = useApp();
  const [activeTab, setActiveTab] = useState('overview');

  const menuItems = [
    { id: 'overview', label: t.dashboard.sidebar.overview, icon: LayoutDashboard },
    { id: 'assets', label: t.dashboard.sidebar.assets, icon: Wallet },
    { id: 'analytics', label: t.dashboard.sidebar.analytics, icon: BarChart3 },
    { id: 'reports', label: t.dashboard.sidebar.reports, icon: FileText },
    { id: 'settings', label: t.dashboard.sidebar.settings, icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black flex transition-colors duration-500 font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 fixed h-full bg-white dark:bg-[#0A0A0A] border-r border-slate-200 dark:border-white/10 hidden lg:flex flex-col z-20">
        <div className="p-6">
          <button onClick={() => setView('landing')} className="flex items-center gap-3">
             <div className="w-8 h-8 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-lg flex items-center justify-center shadow-lg shadow-brand-primary/20">
               <span className="text-white font-bold font-display leading-none mt-0.5">D</span>
             </div>
             <span className="font-bold font-display text-lg text-slate-900 dark:text-white">DANANTARA</span>
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.id 
                ? 'bg-brand-primary/10 text-brand-primary font-bold' 
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-white/10">
          <button 
            onClick={() => setView('portal')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            {t.dashboard.sidebar.logout}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 min-h-screen flex flex-col">
        
        {/* Header */}
        <header className="h-20 px-8 flex items-center justify-between bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 sticky top-0 z-10">
          <div>
            <h1 className="text-xl font-bold font-display text-slate-900 dark:text-white">{t.dashboard.header.welcome}</h1>
            <p className="text-xs text-slate-500">{t.dashboard.header.lastUpdate}</p>
          </div>

          <div className="flex items-center gap-4">
             <div className="hidden md:flex items-center bg-slate-100 dark:bg-white/5 px-4 py-2 rounded-lg border border-slate-200 dark:border-white/10">
                <Search className="w-4 h-4 text-slate-400 mr-2" />
                <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400 w-48" />
             </div>
             <button className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
                <Bell className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-black"></span>
             </button>
             <div className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold">
               A
             </div>
          </div>
        </header>

        {/* Dashboard Content Switcher */}
        <div className="p-8">
           {activeTab === 'overview' && <OverviewView t={t} />}
           {activeTab === 'assets' && <PortfolioView t={t} />}
           {activeTab === 'analytics' && <AnalyticsView t={t} />}
           {activeTab === 'reports' && <ReportsView t={t} />}
           {activeTab === 'settings' && <SettingsView t={t} />}
        </div>
      </main>
    </div>
  );
};

/* --- Sub-Components for Views --- */

const OverviewView = ({ t }: { t: any }) => (
  <>
     {/* Stats Grid */}
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Reveal delay={0.1} width="100%">
           <StatsCard 
              title={t.dashboard.stats.aum} 
              value="$600.5B" 
              change="+12.4%" 
              icon={Wallet} 
              trend="up" 
            />
        </Reveal>
        <Reveal delay={0.2} width="100%">
           <StatsCard 
              title={t.dashboard.stats.growth} 
              value="15.2%" 
              change="+2.1%" 
              icon={TrendingUp} 
              trend="up" 
            />
        </Reveal>
        <Reveal delay={0.3} width="100%">
           <StatsCard 
              title={t.dashboard.stats.projects} 
              value="48" 
              change="+5" 
              icon={Briefcase} 
              trend="neutral" 
            />
        </Reveal>
        <Reveal delay={0.4} width="100%">
           <StatsCard 
              title={t.dashboard.stats.esg} 
              value="A+" 
              change="Top Tier" 
              icon={Leaf} 
              trend="up" 
            />
        </Reveal>
     </div>

     <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Chart */}
        <Reveal className="lg:col-span-2 h-full" width="100%">
           <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-6 h-full shadow-sm">
              <div className="flex justify-between items-center mb-6">
                 <h3 className="font-bold text-slate-900 dark:text-white">{t.dashboard.charts.performance}</h3>
                 <select className="bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg text-xs px-3 py-1.5 text-slate-600 dark:text-slate-300 outline-none">
                    <option>Last 12 Months</option>
                    <option>YTD</option>
                    <option>All Time</option>
                 </select>
              </div>
              {/* CSS Line Chart Simulation */}
              <div className="relative h-64 w-full mt-4">
                 <div className="absolute inset-0 grid grid-cols-6 grid-rows-4">
                    {[...Array(4)].map((_, i) => (
                       <div key={i} className="border-t border-slate-100 dark:border-white/5 w-full h-full relative">
                          <span className="absolute -top-3 left-0 text-[10px] text-slate-400">{'$' + (4 - i) * 150 + 'B'}</span>
                       </div>
                    ))}
                 </div>
                 <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                    <defs>
                       <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10B981" stopOpacity="0.2"/>
                          <stop offset="100%" stopColor="#10B981" stopOpacity="0"/>
                       </linearGradient>
                    </defs>
                    <path 
                       d="M0,200 C50,180 100,190 150,150 C200,110 250,120 300,80 C350,40 400,60 450,40 C500,20 550,30 600,10" 
                       fill="url(#chartGradient)" 
                       stroke="none"
                    />
                    <path 
                       d="M0,200 C50,180 100,190 150,150 C200,110 250,120 300,80 C350,40 400,60 450,40 C500,20 550,30 600,10" 
                       fill="none" 
                       stroke="#10B981" 
                       strokeWidth="3"
                       className="drop-shadow-lg"
                    />
                 </svg>
              </div>
              <div className="flex justify-between mt-4 text-[10px] text-slate-400 px-2">
                 <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span>
              </div>
           </div>
        </Reveal>

        {/* Recent Activity */}
        <Reveal width="100%">
           <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-6 h-full shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-6">
                 <h3 className="font-bold text-slate-900 dark:text-white">{t.dashboard.activity.title}</h3>
                 <button className="text-brand-primary text-xs font-semibold hover:underline">View All</button>
              </div>
              <div className="space-y-4 flex-1 overflow-auto">
                 {t.dashboard.activity.items.map((item: any) => (
                    <div key={item.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                       <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-slate-600 dark:text-white font-bold text-xs shrink-0 font-display">
                          {item.entity.substring(0, 2).toUpperCase()}
                       </div>
                       <div className="flex-1 min-w-0">
                          <div className="text-sm font-bold text-slate-900 dark:text-white truncate">{item.entity}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{item.action}</div>
                       </div>
                       <div className="text-right shrink-0">
                          <div className="text-sm font-bold text-brand-primary font-mono">{item.amount}</div>
                          <div className="text-[10px] text-slate-400">{item.date}</div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </Reveal>

     </div>
  </>
);

const PortfolioView = ({ t }: { t: any }) => {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');
  const [filter, setFilter] = useState('All');

  const assets = [
    { id: 1, name: "Bank Rakyat Indonesia", ticker: "BBRI", sector: "Financial", value: "$55.2B", change: "+14.2%", status: "Stable", weight: 25, color: "bg-emerald-500" },
    { id: 2, name: "Bank Mandiri", ticker: "BMRI", sector: "Financial", value: "$48.1B", change: "+12.1%", status: "Growth", weight: 22, color: "bg-emerald-400" },
    { id: 3, name: "PLN (Persero)", ticker: "PLN", sector: "Energy", value: "$85.0B", change: "+5.4%", status: "Stable", weight: 30, color: "bg-emerald-600" },
    { id: 4, name: "Pertamina", ticker: "PERT", sector: "Energy", value: "$70.4B", change: "+8.3%", status: "Growth", weight: 28, color: "bg-emerald-500" },
    { id: 5, name: "Telkom Indonesia", ticker: "TLKM", sector: "Telecomm", value: "$28.5B", change: "-2.1%", status: "Review", weight: 15, color: "bg-red-500" },
    { id: 6, name: "MIND ID", ticker: "MIND", sector: "Mining", value: "$32.1B", change: "+22.5%", status: "High Growth", weight: 18, color: "bg-emerald-300" },
  ];

  const filteredAssets = filter === 'All' ? assets : assets.filter(a => a.sector === filter);
  const sectors = ['All', 'Financial', 'Energy', 'Telecomm', 'Mining'];

  return (
    <div className="space-y-8">
      
      {/* Visual Header / Summary */}
      <Reveal>
         <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
             <div className="bg-gradient-to-br from-brand-primary to-emerald-600 rounded-2xl p-6 text-white shadow-lg shadow-emerald-500/20">
                <div className="text-emerald-100 text-sm font-medium mb-1">Portfolio Value</div>
                <div className="text-3xl font-bold mb-4 font-display">$319.3B</div>
                <div className="flex items-center gap-2 text-sm bg-white/20 w-fit px-2 py-1 rounded-lg backdrop-blur-sm">
                   <ArrowUpRight className="w-4 h-4" /> +8.4% YTD
                </div>
             </div>
             
             <div className="md:col-span-3 bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-center mb-4">
                   <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                     <LayoutGrid className="w-4 h-4 text-slate-500" /> Market Heatmap
                   </h3>
                   <span className="text-xs text-slate-500">Size = AUM • Color = Performance</span>
                </div>
                {/* Visual Treemap Simulation */}
                <div className="flex h-24 w-full rounded-xl overflow-hidden gap-1">
                   {assets.sort((a,b) => b.weight - a.weight).map((asset) => (
                      <div 
                        key={asset.id} 
                        style={{ flex: asset.weight }} 
                        className={`relative group ${asset.color} hover:brightness-110 transition-all cursor-pointer flex items-center justify-center p-2`}
                      >
                         <div className="text-center overflow-hidden">
                            <div className="text-white font-bold text-xs truncate drop-shadow-md">{asset.ticker}</div>
                            <div className="text-white/90 text-[10px] truncate">{asset.change}</div>
                         </div>
                         <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                            <span className="text-white text-xs font-bold">{asset.value}</span>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
         </div>
      </Reveal>

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
         <div className="flex gap-2 bg-white dark:bg-[#0A0A0A] p-1 rounded-xl border border-slate-200 dark:border-white/10">
            {sectors.map(s => (
               <button 
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === s ? 'bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
               >
                  {s}
               </button>
            ))}
         </div>
         <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-xl text-sm font-medium hover:border-brand-primary transition-colors text-slate-700 dark:text-slate-300">
               <Filter className="w-4 h-4" /> Filter
            </button>
            <div className="flex bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-xl p-1">
               <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white shadow-sm' : 'text-slate-400'}`}
               >
                  <LayoutGrid className="w-4 h-4" />
               </button>
               <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white shadow-sm' : 'text-slate-400'}`}
               >
                  <List className="w-4 h-4" />
               </button>
            </div>
         </div>
      </div>
      
      {/* Content Area */}
      {viewMode === 'list' ? (
        <Reveal>
          <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-0 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5">
                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase text-left">{t.dashboard.portfolio.columns.name}</th>
                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase text-left">{t.dashboard.portfolio.columns.sector}</th>
                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase text-left">{t.dashboard.portfolio.columns.valuation}</th>
                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase text-left">{t.dashboard.portfolio.columns.performance}</th>
                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase text-left">{t.dashboard.portfolio.columns.status}</th>
                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAssets.map((asset, i) => (
                        <tr key={i} className="border-b border-slate-100 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                          <td className="py-4 px-6">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-white/10 flex items-center justify-center font-bold text-xs text-slate-700 dark:text-white font-display">
                                    {asset.ticker}
                                </div>
                                <div>
                                    <div className="font-bold text-slate-900 dark:text-white">{asset.name}</div>
                                    <div className="text-xs text-slate-500">ID: {asset.id}00{i+1}</div>
                                </div>
                              </div>
                          </td>
                          <td className="py-4 px-6">
                              <span className="px-2 py-1 rounded-md bg-slate-100 dark:bg-white/5 text-xs text-slate-600 dark:text-slate-300 font-medium">
                                {asset.sector}
                              </span>
                          </td>
                          <td className="py-4 px-6 text-sm font-bold text-slate-900 dark:text-white font-mono">{asset.value}</td>
                          <td className={`py-4 px-6 text-sm font-bold ${asset.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                              <div className="flex items-center gap-1 font-mono">
                                {asset.change.startsWith('+') ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                {asset.change}
                              </div>
                          </td>
                          <td className="py-4 px-6">
                              <span className={`px-2 py-1 rounded-full text-xs font-bold border ${
                                asset.status.includes('Growth') 
                                ? 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800'
                                : asset.status === 'Review'
                                ? 'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800'
                                : 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800'
                              }`}>
                                {asset.status}
                              </span>
                          </td>
                          <td className="py-4 px-6 text-center">
                              <button className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg transition-colors text-slate-400 hover:text-slate-900 dark:hover:text-white">
                                <MoreHorizontal className="w-4 h-4" />
                              </button>
                          </td>
                        </tr>
                    ))}
                  </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAssets.map((asset, i) => (
             <Reveal key={asset.id} delay={i * 0.05}>
                <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-6 hover:shadow-lg hover:border-brand-primary/30 transition-all group">
                   <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 flex items-center justify-center font-bold text-slate-900 dark:text-white shadow-sm font-display">
                         {asset.ticker}
                      </div>
                      <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
                          asset.change.startsWith('+') ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'
                      }`}>
                         {asset.change}
                      </div>
                   </div>
                   
                   <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{asset.name}</h3>
                   <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">{asset.sector} • ID: {asset.id}00{i+1}</p>
                   
                   {/* Mini Sparkline Visualization */}
                   <div className="h-16 w-full mb-6 relative">
                      <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                         <path 
                           d={asset.change.startsWith('+') 
                             ? "M0,64 C20,50 40,60 60,40 C80,20 100,30 120,10" 
                             : "M0,10 C20,30 40,20 60,40 C80,60 100,50 120,64"}
                           fill="none" 
                           stroke={asset.change.startsWith('+') ? '#10B981' : '#EF4444'} 
                           strokeWidth="2"
                           className="drop-shadow-sm"
                         />
                         <defs>
                            <linearGradient id={`grad-${asset.id}`} x1="0" y1="0" x2="0" y2="1">
                               <stop offset="0%" stopColor={asset.change.startsWith('+') ? '#10B981' : '#EF4444'} stopOpacity="0.2"/>
                               <stop offset="100%" stopColor={asset.change.startsWith('+') ? '#10B981' : '#EF4444'} stopOpacity="0"/>
                            </linearGradient>
                         </defs>
                         <path 
                           d={asset.change.startsWith('+') 
                             ? "M0,64 C20,50 40,60 60,40 C80,20 100,30 120,10 V64 H0" 
                             : "M0,10 C20,30 40,20 60,40 C80,60 100,50 120,64 V64 H0"}
                           fill={`url(#grad-${asset.id})`}
                           stroke="none"
                         />
                      </svg>
                   </div>
                   
                   <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-white/5">
                      <div>
                         <div className="text-[10px] text-slate-400 uppercase tracking-wider">Valuation</div>
                         <div className="text-lg font-bold text-slate-900 dark:text-white font-mono">{asset.value}</div>
                      </div>
                      <button className="p-2 rounded-lg bg-slate-50 dark:bg-white/5 hover:bg-brand-primary hover:text-white transition-colors text-slate-400">
                         <ArrowUpRight className="w-4 h-4" />
                      </button>
                   </div>
                </div>
             </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}

const AnalyticsView = ({ t }: { t: any }) => (
   <div className="space-y-8">
      {/* 1. Header with Title and Date Picker */}
      <Reveal>
         <div className="flex flex-col md:flex-row justify-between items-center gap-4">
             <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{t.dashboard.analytics.title}</h2>
                <p className="text-sm text-slate-500">Comprehensive market data and portfolio insights.</p>
             </div>
             <div className="flex items-center gap-2 bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-lg p-1">
                 <button className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-md text-slate-500 dark:text-slate-400">
                    <Calendar className="w-4 h-4" />
                 </button>
                 <span className="text-sm font-medium text-slate-700 dark:text-slate-300 px-2">Jan 2024 - Dec 2024</span>
             </div>
         </div>
      </Reveal>

      {/* 2. Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {Object.entries(t.dashboard.analytics.metrics).map(([key, metric]: [string, any], i) => (
             <Reveal key={key} delay={i * 0.1} width="100%">
                <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-6 relative overflow-hidden group">
                   <div className="relative z-10">
                      <div className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">{metric.title}</div>
                      <div className="flex items-end gap-3">
                         <div className="text-3xl font-bold font-display text-slate-900 dark:text-white">{metric.value}</div>
                         <div className={`text-sm font-bold mb-1 px-2 py-0.5 rounded-full ${
                             metric.trend.includes('+') ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-slate-100 text-slate-700'
                         }`}>
                             {metric.trend}
                         </div>
                      </div>
                   </div>
                   {/* Background Graph decoration */}
                   <div className="absolute right-0 bottom-0 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Activity className="w-24 h-24 text-brand-primary" />
                   </div>
                </div>
             </Reveal>
         ))}
      </div>

      {/* 3. Main Chart & Sector Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Large Growth Chart */}
         <Reveal className="lg:col-span-2" width="100%">
            <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-8 h-full">
               <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                     <TrendingUp className="w-5 h-5 text-brand-primary" /> {t.dashboard.analytics.charts.growth}
                  </h3>
               </div>
               
               {/* Complex Multi-Line SVG Chart */}
               <div className="relative h-80 w-full">
                  <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                     {/* Grid */}
                     {[0, 25, 50, 75, 100].map(y => (
                        <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="currentColor" strokeOpacity="0.1" vectorEffect="non-scaling-stroke" />
                     ))}
                     
                     {/* Benchmark Line (Gray) */}
                     <path 
                        d="M0,80 Q25,75 50,60 T100,40" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeOpacity="0.3" 
                        strokeWidth="2" 
                        strokeDasharray="4,4" 
                        vectorEffect="non-scaling-stroke" 
                     />
                     
                     {/* Portfolio Line (Green) */}
                     <path 
                        d="M0,90 C30,80 40,85 60,50 S80,30 100,10" 
                        fill="none" 
                        stroke="#10B981" 
                        strokeWidth="3" 
                        vectorEffect="non-scaling-stroke" 
                        className="drop-shadow-lg"
                     />
                     
                     {/* Area under curve */}
                     <path 
                        d="M0,90 C30,80 40,85 60,50 S80,30 100,10 V100 H0 Z" 
                        fill="url(#analyticsGradient)" 
                        opacity="0.2"
                     />
                     <defs>
                        <linearGradient id="analyticsGradient" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="0%" stopColor="#10B981" />
                           <stop offset="100%" stopColor="transparent" />
                        </linearGradient>
                     </defs>
                  </svg>
                  
                  {/* Tooltip Simulation */}
                  <div className="absolute top-[10%] right-[20%] bg-slate-900 text-white text-xs p-2 rounded-lg shadow-xl">
                     <div className="font-bold font-mono">$482.5B</div>
                     <div className="text-emerald-400">+12% vs Benchmark</div>
                  </div>
               </div>
            </div>
         </Reveal>

         {/* Sector Allocation Donut */}
         <Reveal width="100%">
            <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-8 h-full flex flex-col items-center justify-center">
               <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 w-full text-left">
                  {t.dashboard.analytics.charts.allocation}
               </h3>
               
               <div className="relative w-48 h-48 mb-6">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                     <circle cx="50" cy="50" r="40" fill="none" stroke="#e2e8f0" strokeWidth="20" className="dark:stroke-white/5" />
                     {/* Segments */}
                     <circle cx="50" cy="50" r="40" fill="none" stroke="#10B981" strokeWidth="20" strokeDasharray="100 251" strokeDashoffset="0" className="hover:opacity-80 transition-opacity cursor-pointer" /> {/* 40% */}
                     <circle cx="50" cy="50" r="40" fill="none" stroke="#0EA5E9" strokeWidth="20" strokeDasharray="75 251" strokeDashoffset="-100" className="hover:opacity-80 transition-opacity cursor-pointer" /> {/* 30% */}
                     <circle cx="50" cy="50" r="40" fill="none" stroke="#F59E0B" strokeWidth="20" strokeDasharray="50 251" strokeDashoffset="-175" className="hover:opacity-80 transition-opacity cursor-pointer" /> {/* 20% */}
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                     <span className="text-2xl font-bold font-display text-slate-900 dark:text-white">7</span>
                     <span className="text-[10px] text-slate-500 uppercase tracking-wide">Sectors</span>
                  </div>
               </div>
               
               <div className="w-full space-y-3">
                  <div className="flex justify-between items-center text-sm">
                     <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> Financial</span>
                     <span className="font-bold text-slate-900 dark:text-white font-mono">40%</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                     <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-sky-500"></span> Energy</span>
                     <span className="font-bold text-slate-900 dark:text-white font-mono">30%</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                     <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-amber-500"></span> Mining</span>
                     <span className="font-bold text-slate-900 dark:text-white font-mono">20%</span>
                  </div>
               </div>
            </div>
         </Reveal>
      </div>

      {/* 4. ESG & Risk Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         {/* ESG Scores */}
         <Reveal width="100%">
            <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-8">
               <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-green-500" /> {t.dashboard.analytics.charts.esg}
               </h3>
               <div className="space-y-6">
                  {[
                     { label: "Environmental", val: 88, color: "bg-green-500" },
                     { label: "Social", val: 72, color: "bg-blue-500" },
                     { label: "Governance", val: 94, color: "bg-purple-500" }
                  ].map((item, i) => (
                     <div key={i}>
                        <div className="flex justify-between text-sm mb-2 font-medium">
                           <span className="text-slate-700 dark:text-slate-300">{item.label}</span>
                           <span className="text-slate-900 dark:text-white font-mono">{item.val}/100</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 dark:bg-white/10 rounded-full overflow-hidden">
                           <div className={`h-full ${item.color}`} style={{ width: `${item.val}%` }}></div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </Reveal>
         
         {/* Risk Heatmap (Abstract) */}
         <Reveal width="100%">
            <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-8">
               <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-red-500" /> {t.dashboard.analytics.charts.risk}
               </h3>
               <div className="grid grid-cols-5 gap-1 h-40">
                  {[...Array(25)].map((_, i) => {
                     // Generate distinct colors for heatmap effect
                     const opacity = Math.random();
                     const color = opacity > 0.8 ? 'bg-red-500' : opacity > 0.5 ? 'bg-yellow-500' : 'bg-green-500';
                     return (
                        <div 
                           key={i} 
                           className={`rounded-sm ${color} transition-all hover:scale-105 cursor-pointer relative group`}
                           style={{ opacity: 0.3 + (Math.random() * 0.7) }}
                        >
                           <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center text-[10px] text-white font-bold transition-opacity">
                              {Math.floor(Math.random() * 10)}%
                           </div>
                        </div>
                     );
                  })}
               </div>
               <div className="flex justify-between mt-4 text-xs text-slate-500">
                  <span>Low Risk (Green)</span>
                  <span>High Risk (Red)</span>
               </div>
            </div>
         </Reveal>
      </div>
   </div>
);

const ReportsView = ({ t }: { t: any }) => (
   <div className="space-y-8">
     {/* 1. Header & Controls */}
     <Reveal>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
           <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{t.dashboard.reports.title}</h2>
              <p className="text-sm text-slate-500">Access official financial statements and impact reports.</p>
           </div>
           <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-brand-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-primary/20 hover:bg-brand-primary/90 transition-all">
                 <Download className="w-4 h-4" /> Bulk Download
              </button>
           </div>
        </div>
     </Reveal>

     {/* 2. Featured Report Card */}
     <Reveal delay={0.1}>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 dark:from-[#0A0A0A] dark:to-[#111] border border-slate-700 dark:border-white/10 p-8 md:p-12 text-white">
           <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
           <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
              <div className="w-32 h-40 bg-white shadow-2xl rounded-lg flex flex-col items-center justify-center text-slate-900 transform -rotate-6 shrink-0 border-4 border-slate-200/20">
                 <div className="w-full h-1/2 bg-brand-primary/10 flex items-center justify-center border-b border-slate-100">
                    <PieChart className="w-8 h-8 text-brand-primary" />
                 </div>
                 <div className="p-2 text-center">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Annual</div>
                    <div className="text-lg font-bold font-display">2024</div>
                 </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                 <div className="inline-block px-3 py-1 bg-brand-primary/20 border border-brand-primary/30 rounded-full text-xs font-bold text-brand-primary mb-4">
                    {t.dashboard.reports.featured}
                 </div>
                 <h3 className="text-3xl font-bold mb-2 font-display">Annual Report 2024: Sustainable Growth</h3>
                 <p className="text-slate-400 max-w-xl mb-6">Comprehensive analysis of Danantara's performance, asset consolidation outcomes, and strategic outlook for the upcoming fiscal year.</p>
                 <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                    <button className="px-6 py-2 bg-white text-slate-900 rounded-lg font-bold text-sm hover:bg-slate-100 transition-colors">Download PDF</button>
                    <button className="px-6 py-2 bg-transparent border border-white/20 text-white rounded-lg font-bold text-sm hover:bg-white/10 transition-colors">View Online</button>
                 </div>
              </div>
           </div>
        </div>
     </Reveal>

     {/* 3. Document Library & Schedule */}
     <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Document Grid */}
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center gap-4 overflow-x-auto pb-2">
              {Object.values(t.dashboard.reports.categories).map((cat: any, i) => (
                 <button key={i} className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${i === 0 ? 'bg-slate-900 text-white dark:bg-white dark:text-black' : 'bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-brand-primary'}`}>
                    {cat}
                 </button>
              ))}
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                 { title: "Q4 2024 Financial Statements", type: "XLSX", size: "2.4 MB", date: "Jan 15, 2025" },
                 { title: "ESG Impact Report: Energy Transition", type: "PDF", size: "15.8 MB", date: "Feb 02, 2025" },
                 { title: "Risk Management Framework", type: "PDF", size: "4.2 MB", date: "Dec 10, 2024" },
                 { title: "Portfolio Valuation Audit", type: "PDF", size: "8.1 MB", date: "Nov 28, 2024" },
                 { title: "Q3 2024 Investor Presentation", type: "PDF", size: "12.5 MB", date: "Oct 15, 2024" },
                 { title: "Governance Policy Update", type: "PDF", size: "1.1 MB", date: "Sep 05, 2024" },
              ].map((doc, i) => (
                 <Reveal key={i} delay={i * 0.05}>
                    <div className="group bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-xl p-4 flex items-start gap-4 hover:border-brand-primary/30 hover:shadow-lg transition-all cursor-pointer">
                       <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 font-bold text-[10px] border ${
                          doc.type === 'PDF' 
                             ? 'bg-red-50 text-red-600 border-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-900/30' 
                             : 'bg-green-50 text-green-600 border-green-100 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/30'
                       }`}>
                          {doc.type === 'PDF' ? <FileText className="w-5 h-5" /> : <FileSpreadsheet className="w-5 h-5" />}
                       </div>
                       <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm truncate mb-1 group-hover:text-brand-primary transition-colors">{doc.title}</h4>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                             <span>{doc.size}</span>
                             <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                             <span>{doc.date}</span>
                          </div>
                       </div>
                       <button className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                          <Download className="w-4 h-4" />
                       </button>
                    </div>
                 </Reveal>
              ))}
           </div>
        </div>

        {/* Schedule Sidebar */}
        <Reveal delay={0.2} width="100%">
           <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-6 h-full">
              <h3 className="font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                 <Calendar className="w-5 h-5 text-slate-500" /> {t.dashboard.reports.schedule}
              </h3>
              <div className="space-y-6 relative">
                 <div className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-slate-100 dark:bg-white/5"></div>
                 {[
                    { event: "Q1 2025 Financial Close", date: "Mar 31", status: "Upcoming", color: "bg-blue-500" },
                    { event: "Sustainability Audit", date: "Apr 15", status: "Scheduled", color: "bg-orange-500" },
                    { event: "Annual Shareholder Meeting", date: "May 20", status: "Pending", color: "bg-purple-500" },
                    { event: "Q2 Strategy Review", date: "Jun 10", status: "Tentative", color: "bg-slate-400" },
                 ].map((item, i) => (
                    <div key={i} className="relative pl-8 group">
                       <div className={`absolute left-[5px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-black ${item.color} z-10`}></div>
                       <div className="text-xs font-bold text-slate-400 mb-1">{item.date}</div>
                       <div className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-brand-primary transition-colors">{item.event}</div>
                       <div className="text-[10px] text-slate-500 mt-1 px-2 py-0.5 bg-slate-100 dark:bg-white/5 rounded w-fit">{item.status}</div>
                    </div>
                 ))}
              </div>
           </div>
        </Reveal>
     </div>
   </div>
);

const SettingsView = ({ t }: { t: any }) => {
  const [activeSettingTab, setActiveSettingTab] = useState('profile');
  const { theme, toggleTheme, language, setLanguage } = useApp();

  return (
   <Reveal>
     <div className="max-w-6xl">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{t.dashboard.settings.title}</h2>
        <p className="text-sm text-slate-500 mb-8">Manage your account settings and preferences.</p>
        
        <div className="flex flex-col md:flex-row gap-8">
           
           {/* Settings Navigation */}
           <div className="w-full md:w-64 shrink-0">
              <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-2 space-y-1 sticky top-32">
                 {[
                   { id: 'profile', icon: User, label: t.dashboard.settings.nav.profile },
                   { id: 'security', icon: Shield, label: t.dashboard.settings.nav.security },
                   { id: 'notifications', icon: Bell, label: t.dashboard.settings.nav.notifications },
                   { id: 'preferences', icon: Globe, label: t.dashboard.settings.nav.preferences },
                 ].map(item => (
                   <button 
                     key={item.id}
                     onClick={() => setActiveSettingTab(item.id)}
                     className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                       activeSettingTab === item.id 
                       ? 'bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white font-bold' 
                       : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5'
                     }`}
                   >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                   </button>
                 ))}
              </div>
           </div>

           {/* Content Area */}
           <div className="flex-1 space-y-8">
              
              {/* Profile View */}
              {activeSettingTab === 'profile' && (
                 <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden">
                    {/* Cover Banner */}
                    <div className="h-32 bg-gradient-to-r from-brand-primary to-brand-secondary relative">
                        <div className="absolute inset-0 bg-black/10"></div>
                    </div>
                    <div className="px-8 pb-8">
                       {/* Avatar + Info */}
                       <div className="relative flex justify-between items-end -mt-12 mb-8">
                          <div className="flex items-end gap-6">
                             <div className="w-24 h-24 rounded-2xl bg-slate-900 border-4 border-white dark:border-[#0A0A0A] shadow-xl flex items-center justify-center text-3xl font-bold text-white relative group cursor-pointer overflow-hidden">
                                <span className="group-hover:opacity-0 transition-opacity">A</span>
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                   <User className="w-8 h-8 text-white" />
                                </div>
                             </div>
                             <div className="mb-2">
                                <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">Administrator</h3>
                                <p className="text-sm text-slate-500">Super Admin • Jakarta HQ</p>
                             </div>
                          </div>
                          <div className="flex gap-2">
                             <button className="px-4 py-2 bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-900 dark:text-white rounded-lg text-xs font-bold transition-colors">
                                {t.dashboard.settings.profile.remove}
                             </button>
                             <button className="px-4 py-2 bg-brand-primary text-white rounded-lg text-xs font-bold hover:bg-brand-primary/90 transition-colors">
                                {t.dashboard.settings.profile.upload}
                             </button>
                          </div>
                       </div>
                       
                       {/* Form */}
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                             <label className="text-xs font-bold text-slate-500 uppercase">{t.dashboard.settings.profile.form.name}</label>
                             <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                                <User className="w-4 h-4 text-slate-400" />
                                <input type="text" defaultValue="Administrator" className="bg-transparent outline-none text-sm text-slate-900 dark:text-white w-full" />
                             </div>
                          </div>
                          <div className="space-y-2">
                             <label className="text-xs font-bold text-slate-500 uppercase">{t.dashboard.settings.profile.form.email}</label>
                             <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                                <Mail className="w-4 h-4 text-slate-400" />
                                <input type="email" defaultValue="admin@danantara.id" className="bg-transparent outline-none text-sm text-slate-900 dark:text-white w-full" />
                             </div>
                          </div>
                          <div className="space-y-2">
                             <label className="text-xs font-bold text-slate-500 uppercase">{t.dashboard.settings.profile.form.role}</label>
                             <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                                <Briefcase className="w-4 h-4 text-slate-400" />
                                <input type="text" defaultValue="Head of Investment" className="bg-transparent outline-none text-sm text-slate-900 dark:text-white w-full" />
                             </div>
                          </div>
                          <div className="md:col-span-2 space-y-2">
                             <label className="text-xs font-bold text-slate-500 uppercase">{t.dashboard.settings.profile.form.bio}</label>
                             <textarea rows={3} defaultValue="Responsible for overseeing national asset consolidation and strategic investment planning." className="w-full p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 outline-none text-sm text-slate-900 dark:text-white resize-none"></textarea>
                          </div>
                       </div>
                       
                       <div className="mt-8 flex justify-end">
                          <button className="px-6 py-3 bg-brand-black dark:bg-white text-white dark:text-black font-bold rounded-xl text-sm">Save Changes</button>
                       </div>
                    </div>
                 </div>
              )}

              {/* Security View */}
              {activeSettingTab === 'security' && (
                 <div className="space-y-6">
                    {/* Password */}
                    <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-8">
                       <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                          <Lock className="w-5 h-5 text-brand-primary" /> {t.dashboard.settings.security.title}
                       </h3>
                       
                       <div className="space-y-4 max-w-lg">
                          <div className="flex justify-between items-center p-4 border border-slate-200 dark:border-white/10 rounded-xl">
                             <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center">
                                   <Key className="w-5 h-5 text-slate-500" />
                                </div>
                                <div>
                                   <div className="font-bold text-sm text-slate-900 dark:text-white">Password</div>
                                   <div className="text-xs text-slate-500">Last changed 30 days ago</div>
                                </div>
                             </div>
                             <button className="text-xs font-bold px-3 py-1.5 border border-slate-300 dark:border-white/20 rounded-lg hover:bg-slate-50 dark:hover:bg-white/5">{t.dashboard.settings.security.password}</button>
                          </div>
                          
                          {/* 2FA */}
                          <div className="p-4 border border-slate-200 dark:border-white/10 rounded-xl bg-slate-50/50 dark:bg-white/5">
                             <div className="flex justify-between items-start mb-4">
                                <div>
                                   <div className="font-bold text-sm text-slate-900 dark:text-white mb-1">{t.dashboard.settings.security.twoFactor}</div>
                                   <p className="text-xs text-slate-500 max-w-xs">{t.dashboard.settings.security.twoFactorDesc}</p>
                                </div>
                                <div className="w-12 h-6 bg-brand-primary rounded-full relative cursor-pointer transition-colors">
                                   <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                </div>
                             </div>
                             <div className="flex items-center gap-3 text-xs text-green-600 dark:text-green-400 font-medium">
                                <Check className="w-4 h-4" /> Enabled via Authenticator App
                             </div>
                          </div>
                       </div>
                    </div>

                    {/* Active Sessions */}
                    <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-8">
                       <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{t.dashboard.settings.security.sessions}</h3>
                       <p className="text-xs text-slate-500 mb-6">{t.dashboard.settings.security.sessionList}</p>
                       
                       <div className="space-y-1">
                          {[
                             { device: "Macbook Pro 16", location: "Jakarta, Indonesia", ip: "103.20.12.11", time: "Active Now", current: true, icon: Monitor },
                             { device: "iPhone 15 Pro", location: "Bandung, Indonesia", ip: "112.50.90.22", time: "2 hours ago", current: false, icon: Smartphone }
                          ].map((session, i) => (
                             <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl transition-colors">
                                <div className="flex items-center gap-4">
                                   <session.icon className={`w-5 h-5 ${session.current ? 'text-brand-primary' : 'text-slate-400'}`} />
                                   <div>
                                      <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                         {session.device} {session.current && <span className="px-1.5 py-0.5 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-[10px] rounded">Current</span>}
                                      </div>
                                      <div className="text-xs text-slate-500">{session.location} • {session.ip}</div>
                                   </div>
                                </div>
                                {!session.current && (
                                   <button className="text-slate-400 hover:text-red-500 transition-colors">
                                      <X className="w-4 h-4" />
                                   </button>
                                )}
                             </div>
                          ))}
                       </div>
                    </div>
                 </div>
              )}

              {/* Notifications View */}
              {activeSettingTab === 'notifications' && (
                 <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-8">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{t.dashboard.settings.notifications.title}</h3>
                    <p className="text-xs text-slate-500 mb-8">{t.dashboard.settings.notifications.desc}</p>
                    
                    <div className="space-y-8">
                       {[
                         { title: t.dashboard.settings.notifications.groups.security, items: ["New login attempt", "Password change", "2FA settings update"] },
                         { title: t.dashboard.settings.notifications.groups.market, items: ["Significant portfolio movement (>5%)", "Quarterly report available", "New investment opportunity"] },
                         { title: t.dashboard.settings.notifications.groups.system, items: ["System maintenance", "New features", "Team invitations"] }
                       ].map((group, idx) => (
                          <div key={idx}>
                             <h4 className="text-sm font-bold text-brand-primary uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-white/5 pb-2">{group.title}</h4>
                             <div className="space-y-4">
                                {group.items.map((item, i) => (
                                   <div key={i} className="flex items-center justify-between">
                                      <span className="text-sm text-slate-700 dark:text-slate-300">{item}</span>
                                      <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${i % 2 === 0 ? 'bg-brand-primary' : 'bg-slate-300 dark:bg-white/20'}`}>
                                         <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${i % 2 === 0 ? 'left-6' : 'left-1'}`}></div>
                                      </div>
                                   </div>
                                ))}
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>
              )}

              {/* Preferences View */}
              {activeSettingTab === 'preferences' && (
                 <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl p-8">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{t.dashboard.settings.preferences.title}</h3>
                    <p className="text-xs text-slate-500 mb-8">{t.dashboard.settings.preferences.desc}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       {/* Theme */}
                       <div className="p-6 border border-slate-200 dark:border-white/10 rounded-xl hover:border-brand-primary/50 transition-colors cursor-pointer" onClick={toggleTheme}>
                          <div className="flex justify-between items-start mb-4">
                             <div className="p-3 bg-slate-100 dark:bg-white/5 rounded-lg">
                                {theme === 'dark' ? <Moon className="w-6 h-6 text-brand-primary" /> : <SunIcon className="w-6 h-6 text-brand-primary" />}
                             </div>
                             <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${theme === 'dark' ? 'border-brand-primary' : 'border-slate-300'}`}>
                                <div className={`w-2 h-2 rounded-full bg-brand-primary ${theme === 'dark' ? 'opacity-100' : 'opacity-0'}`}></div>
                             </div>
                          </div>
                          <h4 className="font-bold text-slate-900 dark:text-white mb-1">{t.dashboard.settings.preferences.theme}</h4>
                          <p className="text-xs text-slate-500">Current: {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</p>
                       </div>

                       {/* Language */}
                       <div className="p-6 border border-slate-200 dark:border-white/10 rounded-xl hover:border-brand-primary/50 transition-colors cursor-pointer" onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}>
                          <div className="flex justify-between items-start mb-4">
                             <div className="p-3 bg-slate-100 dark:bg-white/5 rounded-lg">
                                <Globe className="w-6 h-6 text-brand-primary" />
                             </div>
                             <div className="text-xs font-bold px-2 py-1 bg-slate-100 dark:bg-white/10 rounded text-slate-600 dark:text-slate-300">
                                {language === 'id' ? 'ID' : 'EN'}
                             </div>
                          </div>
                          <h4 className="font-bold text-slate-900 dark:text-white mb-1">{t.dashboard.settings.preferences.language}</h4>
                          <p className="text-xs text-slate-500">Current: {language === 'id' ? 'Bahasa Indonesia' : 'English'}</p>
                       </div>
                    </div>
                 </div>
              )}
           </div>
        </div>
     </div>
   </Reveal>
  );
};

const SunIcon = ({ className }: { className?: string }) => (
   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
   </svg>
);

interface StatsCardProps {
   title: string;
   value: string;
   change: string;
   icon: React.ElementType;
   trend: 'up' | 'down' | 'neutral';
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, icon: Icon, trend }) => {
   return (
      <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 p-6 rounded-2xl shadow-sm hover:border-brand-primary/30 transition-all">
         <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center">
               <Icon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            </div>
            <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
               trend === 'up' ? 'text-green-600 bg-green-100 dark:bg-green-900/20' : 
               trend === 'down' ? 'text-red-600 bg-red-100 dark:bg-red-900/20' : 
               'text-slate-600 bg-slate-100 dark:bg-white/10'
            }`}>
               {trend === 'up' && <ArrowUpRight className="w-3 h-3" />}
               {trend === 'down' && <ArrowDownRight className="w-3 h-3" />}
               {change}
            </div>
         </div>
         <h3 className="text-sm text-slate-500 dark:text-slate-400 mb-1">{title}</h3>
         <p className="text-2xl font-bold font-display text-slate-900 dark:text-white">{value}</p>
      </div>
   );
}