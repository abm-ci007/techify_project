import React, { useState, useEffect } from 'react';
import { Lang, Theme, InstructorDashboardData } from '../../types';
import { api } from '../../api/client';
import { 
  DollarSign, Users, Star, Plus, ArrowUpRight, 
  Activity, Fingerprint, Orbit, Cpu, Globe, 
  Lock, Zap, LayoutGrid, ScanEye
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

const InstructorDashboard: React.FC<{ lang: Lang, theme: Theme }> = ({ lang, theme }) => {
  const [data, setData] = useState<InstructorDashboardData | null>(null);
  const [tab, setTab] = useState<'core' | 'vault'>('core');
  const isEn = lang === 'en';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const dashboardData = await api.courses.getInstructorDashboard();
        setData(dashboardData);
      } catch (error) { console.error('Royal Sync Error', error); }
    };
    fetchData();
  }, []);

  if (!data) return (
    // Background: Navy | Accent: Gold
    <div className="h-screen bg-[#002366] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#FFD700]/20 via-transparent to-transparent animate-pulse" />
      <div className="relative flex flex-col items-center">
        <motion.div animate={{ rotate: 360, scale: [1, 1.2, 1] }} transition={{ duration: 3, repeat: Infinity }} className="w-16 h-16 border-t-2 border-r-2 border-[#FFD700] rounded-full shadow-[0_0_50px_rgba(255,215,0,0.4)]" />
        <span className="mt-8 text-[9px] font-black tracking-[1em] text-[#FFD700] uppercase animate-pulse">Authenticating</span>
      </div>
    </div>
  );

  return (
    // Base: Navy | Text: Peach
    <div className={`min-h-screen bg-[#002366] text-[#FFDAB9] overflow-x-hidden ${!isEn ? 'rtl' : ''}`}>
      
      {/* Cinematic Luxury Background */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Gold Glow */}
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-[#FFD700]/10 blur-[150px] rounded-full mix-blend-screen animate-pulse" />
        {/* Warm Brown/Leather Glow */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#8B4513]/20 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 brightness-100 contrast-150" />
        {/* Grid lines: Faint Gold */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#FFD70008_1px,transparent_1px),linear-gradient(to_bottom,#FFD70008_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-8 lg:px-20 py-12">
        
        {/* Superior HUD Header */}
        <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-24 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 bg-[#FFD700]/10 rounded-full flex items-center justify-center border border-[#FFD700]/30 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(255,215,0,0.2)]">
                <ScanEye size={18} className="text-[#FFD700]" />
              </div>
              <p className="text-[10px] font-black tracking-[0.6em] text-[#FFDAB9]/60 uppercase">Executive Suite</p>
            </div>
            <h1 className="text-8xl lg:text-[11rem] font-black tracking-[[-0.08em]] leading-[0.8] italic uppercase text-[#FFDAB9]">
              {isEn ? "Teachify" : "القمة"}<span className="text-[#FFD700] not-italic">.</span>
            </h1>
          </div>

          <div className="flex flex-col items-end gap-10">
            {/* Tabs: Navy Background, Gold Active */}
            <div className="flex bg-[#001b4d] p-2 rounded-2xl border border-[#FFD700]/10 backdrop-blur-3xl shadow-2xl">
              {['core', 'vault'].map((t) => (
                <button 
                  key={t} onClick={() => setTab(t as any)}
                  className={`px-14 py-4 rounded-xl text-[0px] font-black uppercase tracking-[0.4em] transition-all duration-1000 ${tab === t ? 'bg-[#FFD700] text-[#002366] shadow-[0_0_40px_rgba(255,215,0,0.4)]' : 'text-[#FFDAB9]/50 hover:text-[#FFD700]'}`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="text-right">
              <p className="text-[9px] font-bold text-[#FFDAB9]/60 uppercase tracking-widest mb-1">Session Duration</p>
              <p className="text-xl font-mono text-[#FFD700]">04:22:18:09</p>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {tab === 'core' ? (
            <motion.div 
              key="core" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              
              {/* The "Power Cell" - Revenue Display */}
              <div className="lg:col-span-9 bg-[#001b4d]/40 border border-[#FFD700]/10 rounded-[4rem] p-16 backdrop-blur-3xl relative overflow-hidden group">
                {/* Hover Effect: Gold Gradient */}
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-[#FFD700]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                
                <div className="flex justify-between items-end mb-20 relative z-10">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <Zap size={14} className="text-[#FFD700]" />
                      <span className="text-[11px] font-black text-[#FFDAB9]/60 uppercase tracking-[0.5em]">Net Liquidity Flow</span>
                    </div>
                    {/* Text: Peach/White blend */}
                    <h2 className="text-[10rem] font-light tracking-tighter leading-none text-[#FFDAB9] italic">
                      ${data.stats.total_earnings.toLocaleString()}
                    </h2>
                  </div>
                  <div className="text-right pb-4">
                     {/* Light Green for positive stat */}
                     <p className="text-5xl font-black text-[#90EE90] tracking-tighter mb-2">+28.5%</p>
                     <p className="text-[10px] font-bold text-[#FFDAB9]/50 uppercase tracking-[0.3em]">Quantum Growth</p>
                  </div>
                </div>

                <div className="h-[50px] relative">
                  <div className="absolute inset-0 bg-[#FFD700]/5 blur-[80px] rounded-full" />
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data.revenue_trend}>
                      <Tooltip content={() => null} />
                      <Area 
                        type="monotone" dataKey="amount" stroke="#FFD700" 
                        strokeWidth={3} fill="transparent" 
                        animationDuration={3000}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Action Stack */}
              <div className="lg:col-span-3 flex flex-col gap-8">
                {/* Deploy: Gold Background, Navy Text */}
                <div className="flex-1 bg-[#FFD700] rounded-[3.5rem] p-12 text-[#002366] flex flex-col justify-between group cursor-pointer relative overflow-hidden transition-all duration-700 hover:shadow-[0_0_60px_rgba(255,215,0,0.5)]">
                  <Plus size={40} strokeWidth={3} className="group-hover:rotate-180 transition-transform duration-1000" />
                  <div>
                    <h3 className="text-4xl font-black tracking-tighter leading-none mb-4 uppercase">{isEn ? "Deploy" : "إطلاق"}</h3>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-70 italic text-[#8B4513]">Initialize New Asset</p>
                  </div>
                </div>

                {/* Live Stream: Dark Navy w/ Brown hint */}
                <div className="flex-1 bg-[#001b4d] border border-[#FFD700]/10 rounded-[3.5rem] p-12 flex flex-col justify-between hover:bg-[#002366] transition-all">
                  <div className="flex justify-between items-center">
                    <Globe size={24} className="text-[#8B4513]" />
                    <div className="flex gap-1 italic text-[10px] text-[#90EE90] font-black">LIVE STREAM</div>
                  </div>
                  <div>
                    <h3 className="text-6xl font-black tracking-tighter italic text-[#FFDAB9]">{data.stats.total_students}</h3>
                    <p className="text-[10px] font-black text-[#FFDAB9]/50 uppercase tracking-[0.4em]">{isEn ? "Global Reach" : "الانتشار العالمي"}</p>
                  </div>
                </div>
              </div>

              {/* Lower HUD Metrics */}
              <div className="lg:col-span-4 bg-[#001b4d]/60 border border-[#FFD700]/10 rounded-[3rem] p-10 flex items-center justify-between group">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-[#FFD700]/10 rounded-2xl flex items-center justify-center text-[#FFD700] border border-[#FFD700]/20">
                    <Star size={24} fill="currentColor" />
                  </div>
                  <div>
                    <h4 className="text-4xl font-light tracking-tighter text-[#FFDAB9]">{data.stats.average_rating}</h4>
                    <p className="text-[9px] font-black text-[#8B4513] uppercase tracking-widest">Prestige Score</p>
                  </div>
                </div>
                <ArrowUpRight className="text-[#8B4513] group-hover:text-[#FFD700] transition-colors" />
              </div>

              <div className="lg:col-span-8 bg-[#001b4d] border border-[#FFD700]/10 rounded-[3rem] p-10 flex items-center justify-between overflow-hidden relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,_#FFD70008,_transparent)]" />
                <div className="flex items-center gap-10 relative z-10">
                   <div className="flex -space-x-4">
                     {[1,2,3,4].map(i => <div key={i} className="w-12 h-12 rounded-full bg-[#002366] border-2 border-[#8B4513]" />)}
                   </div>
                   <p className="text-xs font-bold text-[#FFDAB9]/60 uppercase tracking-[0.2em]">
                     Latest <span className="text-[#FFD700]">Professional Admissions</span> detected in the last 2 minutes.
                   </p>
                </div>
                <button className="bg-[#FFDAB9] text-[#002366] px-10 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:scale-105 transition-transform">
                  View Roster
                </button>
              </div>

            </motion.div>
          ) : (
            <motion.div key="vault" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="p-20 text-center">
               <Lock size={60} className="mx-auto mb-10 text-[#FFD700] animate-pulse" />
               <h3 className="text-[12px] font-black tracking-[1.5em] uppercase text-[#FFDAB9]">Vault Encrypted</h3>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default InstructorDashboard;