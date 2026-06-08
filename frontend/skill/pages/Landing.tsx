import React, { useState, useEffect } from 'react';
import {
  ArrowRight, Star, Award, BookOpen, ShieldCheck,
  Users, Globe, GraduationCap, Play, Zap, Menu, CheckCircle,
  Gem, Sparkles, Rocket
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { Button, Card } from '../components/UI';
import { Lang, Theme, PlatformStats } from '../types';
import { ASSETS } from '../constants/assets';
import { api } from '../api/client';

interface LandingProps {
  onLoginClick: () => void;
  onJoinClick: () => void;
  onExploreClick: () => void;
  onMentorsClick?: () => void;
  onLogoClick?: () => void;
  lang: Lang;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: () => void;
}

const Landing: React.FC<LandingProps> = ({
  onLoginClick, onJoinClick, onExploreClick, onMentorsClick, onLogoClick, lang, toggleLang, theme, toggleTheme
}) => {
  const isEn = lang === 'en';
  const [statsData, setStatsData] = useState<PlatformStats | null>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    api.public.getStats().then(setStatsData).catch(() => {
      setStatsData({ active_students: '50K+', expert_instructors: '120+', total_courses: '850+', hired_graduates: '98%' } as any);
    });
  }, []);

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (onLogoClick) onLogoClick();
  };

  const features = [
    { title: isEn ? "Elite Structured Learning" : "تعليم منهجي للنخبة", desc: isEn ? "Curricula meticulously crafted for mastery and elite performance." : "مناهج مصممة بدقة للإتقان والأداء النخبوي.", icon: BookOpen },
    { title: isEn ? "Prestigious Global Certification" : "شهادات عالمية مرموقة", desc: isEn ? "Credentials recognized by top-tier global tech leaders." : "مؤهلات معترف بها من قبل قادة التكنولوجيا العالميين.", icon: Award },
    { title: isEn ? "World-Class Expert Mentorship" : "إرشاد خبراء من الطراز العالمي", desc: isEn ? "Direct, personalized access to industry icons." : "وصول مباشر وشخصي إلى رموز الصناعة.", icon: GraduationCap },
  ];

  return (
    // Base: Royal Navy | Text: Peach Puff | Selection: Gold
    <div className={`relative w-full min-h-screen ${!isEn ? 'rtl' : ''} bg-[#001233] text-[#FFDAB9] selection:bg-[#FFD700] selection:text-[#002366] overflow-x-hidden font-sans`}>

      {/* =====================================================================================
          BACKGROUND LAYER (ROYAL & AMBIENT)
      ===================================================================================== */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Deep Navy Gradient Base */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#001845] via-[#001233] to-[#000a1f]" />
        
        {/* Ambient Gold Glow (Top) */}
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[100vw] h-[800px] bg-gradient-to-b from-[#FFD700]/10 via-transparent to-transparent blur-[150px] rounded-full mix-blend-screen opacity-50" />
        
        {/* Ambient Warm Brown Glow (Bottom Right) */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[700px] bg-gradient-to-t from-[#8B4513]/20 via-transparent to-transparent blur-[150px] rounded-full opacity-40" />
        
        {/* Subtle Texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05] mix-blend-overlay" />
      </div>

      {/* =====================================================================================
          NAVBAR (GLASSMORPHISM & GOLD ACCENTS)
      ===================================================================================== */}
      <nav className="fixed top-0 left-0 w-full z-[100] border-b border-[#FFD700]/10 bg-[#001233]/80 backdrop-blur-xl px-6 h-24 flex items-center justify-between shadow-[0_4px_30px_rgba(0,0,0,0.2)]">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={handleLogoClick}>
            <div className="relative">
              {/* Gold Glow behind Logo */}
              <div className="absolute inset-0 bg-[#FFD700] blur-xl opacity-20 group-hover:opacity-50 transition-opacity duration-500" />
              <div className="relative h-12 w-12 rounded-2xl bg-gradient-to-tr from-[#FFD700] to-[#B8860B] p-[1px] shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                <div className="h-full w-full rounded-2xl bg-[#001233] backdrop-blur-md flex items-center justify-center border border-[#FFD700]/20">
                  <Gem size={24} className="text-[#FFD700] drop-shadow-[0_0_5px_rgba(255,215,0,0.8)]" />
                </div>
              </div>
            </div>
            <span className="font-black text-3xl text-[#FFDAB9] tracking-tighter uppercase relative">
              Teachify
              <span className="text-[#FFD700] drop-shadow-[0_0_15px_rgba(255,215,0,0.8)] absolute -right-3 top-0">.</span>
            </span>
          </div>

          <div className="flex items-center gap-8">
            <button onClick={toggleLang} className="hidden md:block text-xs font-black text-[#FFDAB9]/60 hover:text-[#FFD700] transition-colors uppercase tracking-[0.2em]">
              {isEn ? 'العربية' : 'English'}
            </button>
            <button onClick={onLoginClick} className="text-xs font-black text-[#FFDAB9] hover:text-[#002366] hover:bg-[#FFDAB9] uppercase tracking-widest hover:shadow-[0_0_20px_rgba(255,218,185,0.4)] transition-all px-6 py-3 rounded-full border border-[#FFDAB9]/30">
              {isEn ? 'Login' : 'دخول'}
            </button>
            
            {/* Join Button: Gold Gradient */}
            <Button onClick={onJoinClick} className="!h-12 !px-8 !bg-gradient-to-r !from-[#FFD700] !to-[#C5A059] !text-[#002366] !font-black !uppercase !tracking-widest !rounded-full hover:!brightness-110 hover:shadow-[0_0_40px_rgba(255,215,0,0.5)] transition-all duration-300 border border-[#FFD700]/50 relative overflow-hidden group">
              <span className="relative z-10 flex items-center gap-2">
                {isEn ? 'Join Teachify' : 'انضم للنخبة'} <Rocket size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/40 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Button>
          </div>
        </div>
      </nav>

      {/* =====================================================================================
          HERO SECTION (LUXURY TYPOGRAPHY)
      ===================================================================================== */}
      <section className="relative pt-48 pb-32 px-6 min-h-screen flex flex-col justify-center items-center overflow-hidden z-10">
        <motion.div style={{ opacity }} className="max-w-7xl mx-auto text-center relative">

          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex justify-center mb-12"
          >
          
          </motion.div>

          <Reveal>
            <h1 className="text-7xl md:text-9xl lg:text-[11rem] font-black text-[#FFDAB9] mb-10 leading-[0.85] tracking-tighter">
              {isEn ? "MASTER YOUR" : "أتقن"} <br />
              <span className="relative inline-block">
                {/* Gold Glow behind text */}
                <span className="absolute -inset-4 bg-[#FFD700] blur-[80px] opacity-20 animate-pulse"></span>
                {/* Gradient Gold Text */}
                <span className="relative text-transparent bg-clip-text bg-gradient-to-b from-[#FFD700] via-[#FDB931] to-[#C5A059] drop-shadow-[0_0_30px_rgba(255,215,0,0.3)]">
                  {isEn ? "POTENTIAL" : "قدراتك"}
                </span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-xl md:text-3xl text-[#FFDAB9]/80 max-w-4xl mx-auto mb-16 font-medium leading-relaxed tracking-wide drop-shadow-md">
              {isEn
                ? "Join the exclusive circle of visionaries leveraging our high-fidelity, luxury learning ecosystem."
                : "انضم إلى الدائرة الحصرية من أصحاب الرؤى الذين يستفيدون من نظامنا التعليمي الفاخر وعالي الدقة."}
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              {/* Primary Action: Gold Button */}
              <Button onClick={onExploreClick} className="group !h-20 !px-16 !bg-[#FFD700] !text-[#002366] !rounded-full !font-black !text-sm !uppercase !tracking-[0.3em] hover:!bg-[#FDB931] hover:scale-105 transition-all shadow-[0_0_50px_rgba(255,215,0,0.3)] relative overflow-hidden">
                <span className="relative z-10 flex items-center gap-3">
                  {isEn ? "Browse Elite Courses" : "تصفح كورسات النخبة"}
                  <ArrowRight size={20} className={`${!isEn ? "rotate-180 mr-2" : "ml-2"} group-hover:translate-x-2 transition-transform`} />
                </span>
              </Button>

              {/* Secondary Action: Transparent with Gold */}
              <button onClick={onJoinClick} className="flex items-center gap-5 text-[#FFDAB9] font-black uppercase tracking-widest text-xs group hover:text-[#FFD700] transition-colors">
                <div className="w-16 h-16 rounded-full border border-[#FFD700]/30 flex items-center justify-center group-hover:bg-[#FFD700] group-hover:border-[#FFD700] group-hover:scale-110 group-hover:shadow-[0_0_30px_#FFD700] transition-all duration-300 bg-[#001233]/50 backdrop-blur-md relative">
                  <Play size={20} fill="currentColor" className="ml-1 relative z-10 text-[#FFD700] group-hover:text-[#002366]" />
                </div>
                <span>{isEn ? "Watch Experience" : "شاهد التجربة"}</span>
              </button>
            </div>
          </Reveal>
        </motion.div>
      </section>

      {/* =====================================================================================
          STATS SECTION (NAVY CARDS & GOLD NUMBERS)
      ===================================================================================== */}
      <motion.section style={{ y: y1 }} className="relative z-20 -mt-32 px-6 pb-40">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {[
            { label: isEn ? 'Elite Students' : 'طالب نخبة', value: statsData?.active_students || '50K+', icon: <Users size={24} /> },
            { label: isEn ? 'World Mentors' : 'خبير عالمي', value: statsData?.expert_instructors || '120+', icon: <GraduationCap size={24} /> },
            { label: isEn ? 'Premium Courses' : 'كورس مميز', value: statsData?.total_courses || '850+', icon: <BookOpen size={24} /> },
            { label: isEn ? 'Global Hired' : 'توظيف عالمي', value: statsData?.hired_graduates || '98%', icon: <Award size={24} /> },
          ].map((stat, i) => (
            <div key={i} className="bg-[#000d26]/90 backdrop-blur-2xl border border-[#FFD700]/10 p-8 rounded-[2.5rem] text-center group hover:border-[#FFD700]/50 hover:bg-[#001233] transition-all duration-500 hover:-translate-y-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:shadow-[0_30px_70px_rgba(255,215,0,0.1)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FFD700]/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              <div className="flex justify-center text-[#FFD700] mb-6 opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all group-hover:drop-shadow-[0_0_15px_#FFD700]">
                {stat.icon}
              </div>
              {/* Text Gradient for numbers */}
              <h3 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#FFDAB9] to-[#FFD700] mb-3 tracking-tighter">{stat.value}</h3>
              <p className="text-[10px] font-black text-[#8B4513] uppercase tracking-[0.4em] group-hover:text-[#FFD700] transition-colors">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* =====================================================================================
          FEATURES (GOLD BORDERS & LEATHER TONES)
      ===================================================================================== */}
      <section className="py-40 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-32">
            <Reveal>
              <h2 className="text-4xl md:text-6xl font-black text-[#FFDAB9] mb-8 tracking-tighter uppercase relative inline-block">
                {isEn ? "Why Choose Us" : "لماذا نحن؟"}
                <Sparkles className="absolute -top-8 -right-8 text-[#FFD700] opacity-50 animate-pulse" size={40} />
              </h2>
            </Reveal>
            <div className="w-32 h-2 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent mx-auto rounded-full shadow-[0_0_30px_#FFD700]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -15, scale: 1.02 }}
                className="relative p-[1px] rounded-[3rem] bg-gradient-to-b from-[#FFD700]/10 via-transparent to-[#FFD700]/5 hover:from-[#FFD700] hover:via-[#FFD700]/30 hover:to-[#FFD700]/10 transition-all duration-500 group overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
              >
                <div className="relative bg-[#001233] rounded-[3rem] p-12 h-full flex flex-col items-center text-center z-10 backdrop-blur-xl">
                  {/* Internal Glows */}
                  <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#FFD700]/20 to-transparent group-hover:via-[#FFD700] transition-all duration-500" />
                  
                  <div className="w-24 h-24 bg-[#001845] border border-[#FFD700]/10 rounded-3xl flex items-center justify-center mb-10 text-[#FFD700] group-hover:shadow-[0_0_40px_rgba(255,215,0,0.3)] group-hover:border-[#FFD700]/30 transition-all duration-500 relative">
                    <div className="absolute inset-0 bg-[#FFD700] blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-3xl" />
                    <feat.icon size={40} className="relative z-10" />
                  </div>

                  <h3 className="text-3xl font-black text-[#FFDAB9] mb-5 uppercase tracking-tight group-hover:text-[#FFD700] transition-colors">{feat.title}</h3>
                  <p className="text-[#FFDAB9]/60 text-sm font-medium leading-relaxed group-hover:text-[#FFDAB9] transition-colors">{feat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================================
          FOOTER (CLEAN NAVY & GOLD)
      ===================================================================================== */}
      <footer className="bg-[#000d26] border-t border-[#FFD700]/10 py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-5 group cursor-pointer" onClick={handleLogoClick}>
            <div className="relative h-14 w-14">
              <div className="absolute inset-0 bg-[#FFD700] blur-lg opacity-10 group-hover:opacity-40 transition-opacity duration-500" />
              <img src={ASSETS.LOGO} alt="Logo" className="relative h-full w-full object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="font-black text-3xl tracking-tighter text-[#FFDAB9] group-hover:text-white transition-colors uppercase relative">
              Teachify
              <span className="text-[#FFD700] absolute -right-3 top-0 opacity-80 group-hover:opacity-100 transition-opacity">.</span>
            </span>
          </div>

          <div className="flex gap-10">
            {['About', 'Privacy', 'Contact', 'Terms'].map((item) => (
              <a key={item} href="#" className="text-xs font-bold text-[#FFDAB9]/50 uppercase tracking-[0.25em] hover:text-[#FFD700] transition-colors relative group/link">
                {item}
                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-[#FFD700] group-hover/link:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          <p className="text-[#FFDAB9]/40 text-xs uppercase tracking-[0.25em] font-bold flex items-center gap-2">
            © 2026 Teachify Inc. <span className="text-[#FFD700]"><Gem size={12} /></span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;