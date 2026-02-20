/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  DollarSign, 
  Mail, 
  ShoppingBag, 
  TrendingUp, 
  Calculator, 
  FileText, 
  ChevronRight, 
  Sparkles,
  Youtube,
  BarChart3,
  MessageSquare,
  ArrowRight,
  Loader2,
  Copy,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { 
  generateSponsorshipEmail, 
  brainstormMerchIdeas, 
  getMonetizationStrategy 
} from './services/geminiService';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Tab = 'dashboard' | 'sponsorship' | 'merch' | 'strategy' | 'calculator';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  // Form States
  const [niche, setNiche] = useState('');
  const [brand, setBrand] = useState('');
  const [metrics, setMetrics] = useState('');
  const [audience, setAudience] = useState('');
  const [status, setStatus] = useState('');

  // Calculator States
  const [views, setViews] = useState(100000);
  const [cpm, setCpm] = useState(5);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const runSponsorshipGen = async () => {
    if (!niche || !brand || !metrics) return;
    setLoading(true);
    try {
      const email = await generateSponsorshipEmail(niche, brand, metrics);
      setResult(email);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const runMerchGen = async () => {
    if (!niche || !audience) return;
    setLoading(true);
    try {
      const ideas = await brainstormMerchIdeas(niche, audience);
      setResult(ideas);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const runStrategyGen = async () => {
    if (!niche || !status) return;
    setLoading(true);
    try {
      const strategy = await getMonetizationStrategy(niche, status);
      setResult(strategy);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const renderSidebar = () => (
    <div className="w-64 border-r border-zinc-800 flex flex-col h-screen sticky top-0 bg-zinc-950/50 backdrop-blur-xl">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <TrendingUp className="text-white w-6 h-6" />
        </div>
        <h1 className="font-display text-xl font-bold tracking-tight">CreatorFuel</h1>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        <SidebarItem 
          icon={<BarChart3 size={20} />} 
          label="Dashboard" 
          active={activeTab === 'dashboard'} 
          onClick={() => { setActiveTab('dashboard'); setResult(null); }} 
        />
        <SidebarItem 
          icon={<Mail size={20} />} 
          label="Brand Outreach" 
          active={activeTab === 'sponsorship'} 
          onClick={() => { setActiveTab('sponsorship'); setResult(null); }} 
        />
        <SidebarItem 
          icon={<ShoppingBag size={20} />} 
          label="Merch Lab" 
          active={activeTab === 'merch'} 
          onClick={() => { setActiveTab('merch'); setResult(null); }} 
        />
        <SidebarItem 
          icon={<Sparkles size={20} />} 
          label="Growth Strategy" 
          active={activeTab === 'strategy'} 
          onClick={() => { setActiveTab('strategy'); setResult(null); }} 
        />
        <SidebarItem 
          icon={<Calculator size={20} />} 
          label="Revenue Calc" 
          active={activeTab === 'calculator'} 
          onClick={() => { setActiveTab('calculator'); setResult(null); }} 
        />
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <div className="bg-zinc-900 rounded-xl p-4">
          <p className="text-xs text-zinc-500 font-medium mb-2 uppercase tracking-wider">Pro Tip</p>
          <p className="text-sm text-zinc-300">Consistency is key. Aim for 2-3 uploads per week for optimal growth.</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-zinc-950">
      {renderSidebar()}
      
      <main className="flex-1 p-8 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto space-y-8"
            >
              <header>
                <h2 className="text-4xl font-display font-bold mb-2">Welcome back, Creator</h2>
                <p className="text-zinc-400 text-lg">Your monetization command center is ready.</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard 
                  title="Potential Reach" 
                  value="1.2M" 
                  trend="+12%" 
                  icon={<TrendingUp className="text-emerald-400" />} 
                />
                <StatCard 
                  title="Active Deals" 
                  value="4" 
                  trend="Stable" 
                  icon={<FileText className="text-blue-400" />} 
                />
                <StatCard 
                  title="Estimated Revenue" 
                  value="$12,450" 
                  trend="+8%" 
                  icon={<DollarSign className="text-amber-400" />} 
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="glass-card p-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Youtube className="text-red-500" /> Recent Performance
                  </h3>
                  <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-8 bg-zinc-700 rounded-md overflow-hidden">
                            <img src={`https://picsum.photos/seed/${i}/100/60`} alt="thumb" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">How to scale your channel in 2024</p>
                            <p className="text-xs text-zinc-500">2.4k views • 2 days ago</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-emerald-400">+$12.40</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-card p-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Sparkles className="text-amber-400" /> AI Recommendations
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 border-l-2 border-emerald-500 bg-emerald-500/5 rounded-r-lg">
                      <p className="text-sm font-medium text-emerald-400 mb-1">High Opportunity</p>
                      <p className="text-sm text-zinc-300">Your "Tech Reviews" series has a high CPM. Consider adding an affiliate link for the microphone you use.</p>
                    </div>
                    <div className="p-4 border-l-2 border-blue-500 bg-blue-500/5 rounded-r-lg">
                      <p className="text-sm font-medium text-blue-400 mb-1">Brand Match</p>
                      <p className="text-sm text-zinc-300">Based on your audience, brands like Skillshare or NordVPN would be a great fit for your next video.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'sponsorship' && (
            <ToolLayout 
              title="Brand Outreach Generator" 
              description="Craft the perfect pitch to land high-paying sponsorships."
              icon={<Mail className="text-blue-400" />}
            >
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputGroup label="Your Niche" value={niche} onChange={setNiche} placeholder="e.g. Tech Reviews, Cooking, Gaming" />
                  <InputGroup label="Target Brand" value={brand} onChange={setBrand} placeholder="e.g. Samsung, HelloFresh" />
                </div>
                <InputGroup 
                  label="Key Metrics" 
                  value={metrics} 
                  onChange={setMetrics} 
                  placeholder="e.g. 50k subs, 100k avg views, 8% engagement" 
                  textarea 
                />
                <Button onClick={runSponsorshipGen} loading={loading} icon={<Sparkles size={18} />}>
                  Generate Pitch
                </Button>

                {result && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Generated Email</h4>
                      <button 
                        onClick={() => handleCopy(result)}
                        className="flex items-center gap-2 text-xs text-zinc-400 hover:text-white transition-colors"
                      >
                        {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                        {copied ? 'Copied!' : 'Copy to Clipboard'}
                      </button>
                    </div>
                    <div className="glass-card p-6 bg-zinc-900/80 whitespace-pre-wrap font-mono text-sm leading-relaxed text-zinc-300">
                      {result}
                    </div>
                  </motion.div>
                )}
              </div>
            </ToolLayout>
          )}

          {activeTab === 'merch' && (
            <ToolLayout 
              title="Merch Lab" 
              description="AI-powered brainstorming for your next best-selling product."
              icon={<ShoppingBag className="text-emerald-400" />}
            >
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputGroup label="Channel Niche" value={niche} onChange={setNiche} placeholder="e.g. Fitness, ASMR" />
                  <InputGroup label="Audience Type" value={audience} onChange={setAudience} placeholder="e.g. Gen Z, Professionals, Parents" />
                </div>
                <Button onClick={runMerchGen} loading={loading} icon={<ShoppingBag size={18} />}>
                  Brainstorm Ideas
                </Button>

                {result && Array.isArray(result) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                    {result.map((idea, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="glass-card p-5 hover:border-emerald-500/50 transition-colors group"
                      >
                        <h4 className="text-lg font-bold text-emerald-400 mb-2 group-hover:translate-x-1 transition-transform">{idea.name}</h4>
                        <p className="text-sm text-zinc-300 mb-4">{idea.description}</p>
                        <div className="pt-4 border-t border-zinc-800">
                          <p className="text-xs text-zinc-500 font-medium uppercase mb-1">Why it works</p>
                          <p className="text-xs text-zinc-400 italic">{idea.reason}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </ToolLayout>
          )}

          {activeTab === 'strategy' && (
            <ToolLayout 
              title="Monetization Strategy" 
              description="A custom roadmap to diversify your income streams."
              icon={<Sparkles className="text-amber-400" />}
            >
              <div className="space-y-6">
                <InputGroup label="Your Niche" value={niche} onChange={setNiche} placeholder="e.g. Travel Vlogs" />
                <InputGroup 
                  label="Current Status" 
                  value={status} 
                  onChange={setStatus} 
                  placeholder="e.g. Just started, 10k subs but low revenue, monetized but want to scale" 
                  textarea 
                />
                <Button onClick={runStrategyGen} loading={loading} icon={<TrendingUp size={18} />}>
                  Generate Roadmap
                </Button>

                {result && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 glass-card p-8 markdown-body bg-zinc-900/40">
                    <Markdown>{result}</Markdown>
                  </motion.div>
                )}
              </div>
            </ToolLayout>
          )}

          {activeTab === 'calculator' && (
            <ToolLayout 
              title="Revenue Calculator" 
              description="Estimate your monthly earnings from AdSense."
              icon={<Calculator className="text-purple-400" />}
            >
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-zinc-400 mb-4 flex justify-between">
                        Monthly Views <span>{views.toLocaleString()}</span>
                      </label>
                      <input 
                        type="range" 
                        min="1000" 
                        max="10000000" 
                        step="1000" 
                        value={views} 
                        onChange={(e) => setViews(parseInt(e.target.value))}
                        className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-zinc-400 mb-4 flex justify-between">
                        Estimated CPM ($) <span>${cpm}</span>
                      </label>
                      <input 
                        type="range" 
                        min="0.5" 
                        max="20" 
                        step="0.5" 
                        value={cpm} 
                        onChange={(e) => setCpm(parseFloat(e.target.value))}
                        className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
                      />
                    </div>
                  </div>

                  <div className="glass-card p-8 bg-purple-500/5 border-purple-500/20 flex flex-col items-center justify-center text-center">
                    <p className="text-zinc-400 text-sm uppercase tracking-widest mb-2 font-bold">Estimated Monthly Revenue</p>
                    <h4 className="text-6xl font-display font-black text-purple-400 mb-4">
                      ${((views / 1000) * cpm).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </h4>
                    <p className="text-xs text-zinc-500 max-w-[200px]">
                      *Based on standard YouTube AdSense revenue shares (approx. 55% to creator).
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
                    <p className="text-xs text-zinc-500 mb-1">Daily Average</p>
                    <p className="text-xl font-bold">${(((views / 1000) * cpm) / 30).toFixed(2)}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
                    <p className="text-xs text-zinc-500 mb-1">Yearly Projection</p>
                    <p className="text-xl font-bold">${(((views / 1000) * cpm) * 12).toLocaleString()}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
                    <p className="text-xs text-zinc-500 mb-1">Per 1k Views</p>
                    <p className="text-xl font-bold">${cpm.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </ToolLayout>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function SidebarItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
        active 
          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
          : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
      )}
    >
      <span className={cn("transition-transform duration-200", active ? "scale-110" : "group-hover:scale-110")}>
        {icon}
      </span>
      <span className="font-medium">{label}</span>
      {active && <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400" />}
    </button>
  );
}

function StatCard({ title, value, trend, icon }: { title: string, value: string, trend: string, icon: React.ReactNode }) {
  return (
    <div className="glass-card p-6 hover:border-zinc-700 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-zinc-800 rounded-lg">{icon}</div>
        <span className={cn(
          "text-xs font-bold px-2 py-1 rounded-full",
          trend.startsWith('+') ? "bg-emerald-500/10 text-emerald-400" : "bg-zinc-800 text-zinc-400"
        )}>
          {trend}
        </span>
      </div>
      <p className="text-zinc-500 text-sm font-medium mb-1">{title}</p>
      <p className="text-3xl font-display font-bold">{value}</p>
    </div>
  );
}

function ToolLayout({ title, description, icon, children }: { title: string, description: string, icon: React.ReactNode, children: React.ReactNode }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-4xl mx-auto"
    >
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-xl">
          {icon}
        </div>
        <div>
          <h2 className="text-3xl font-display font-bold">{title}</h2>
          <p className="text-zinc-400">{description}</p>
        </div>
      </div>
      <div className="glass-card p-8">
        {children}
      </div>
    </motion.div>
  );
}

function InputGroup({ label, value, onChange, placeholder, textarea }: { label: string, value: string, onChange: (v: string) => void, placeholder: string, textarea?: boolean }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-zinc-400 ml-1">{label}</label>
      {textarea ? (
        <textarea 
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all min-h-[120px]"
        />
      ) : (
        <input 
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all"
        />
      )}
    </div>
  );
}

function Button({ onClick, loading, children, icon }: { onClick: () => void, loading: boolean, children: React.ReactNode, icon?: React.ReactNode }) {
  return (
    <button 
      onClick={onClick}
      disabled={loading}
      className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-[0.98]"
    >
      {loading ? <Loader2 className="animate-spin" size={20} /> : (
        <>
          {icon}
          {children}
        </>
      )}
    </button>
  );
}
