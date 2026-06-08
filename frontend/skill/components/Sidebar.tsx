import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, BookOpen, ShoppingBag, Heart, Users, ShoppingCart, 
  LogOut, X, Medal, ClipboardList, GraduationCap, Sparkles, Award, Trophy, FileText, CreditCard
} from 'lucide-react';
import { User, Lang, ViewMode } from '../types';
import { ASSETS } from '../constants/assets';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  setView: (v: ViewMode) => void;
  currentView: ViewMode;
  lang: Lang;
  user: User | null;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, onClose, setView, currentView, lang, user, onLogout 
}) => {
  const isInstructor = user?.role === 'instructor';
  const isEn = lang === 'en';

  const menuItems = isInstructor ? [
    { id: ViewMode.DASHBOARD, label: isEn ? 'Insights' : 'الإحصائيات', icon: LayoutDashboard },
    { id: ViewMode.COURSE_EDITOR, label: isEn ? 'Studio' : 'الاستوديو', icon: BookOpen },
    { id: ViewMode.INSTRUCTOR_PAYMENTS, label: isEn ? 'Finance' : 'المالية', icon: CreditCard },
    { id: ViewMode.INSTRUCTOR_TASKS, label: isEn ? 'Objectives' : 'الأهداف', icon: FileText },
    { id: ViewMode.INSTRUCTOR_EXAMS, label: isEn ? 'Assessments' : 'التقييمات', icon: ClipboardList },
    { id: ViewMode.INSTRUCTOR_CERTIFICATES, label: isEn ? 'Credentials' : 'التوثيقات', icon: Award },
    { id: ViewMode.STUDENTS_LIST, label: isEn ? 'Elite Hub' : 'مجتمع النخبة', icon: Users },
    { id: ViewMode.TOP_STUDENTS, label: isEn ? 'Leaderboard' : 'المتصدرين', icon: Trophy },
  ] : [
    { id: ViewMode.DASHBOARD, label: isEn ? 'Terminal' : 'الرئيسية', icon: LayoutDashboard },
    { id: ViewMode.WORKSPACE, label: isEn ? 'Neural Lab' : 'المختبر الذكي', icon: Sparkles },
    { id: ViewMode.EXAM_LIST, label: isEn ? 'Missions' : 'المهام', icon: ClipboardList },
    { id: ViewMode.CERTIFICATES, label: isEn ? 'Achievements' : 'الإنجازات', icon: Award },
    { id: ViewMode.MARKETPLACE, label: isEn ? 'Expedition' : 'استكشاف', icon: ShoppingBag },
    { id: ViewMode.WISHLIST, label: isEn ? 'Vault' : 'الخزنة', icon: Heart },
  ];

  const handleBrandClick = () => {
    setView(ViewMode.DASHBOARD);
    onClose();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const SidebarContent = (
    <div className="flex flex-col h-full py-10 px-6 relative overflow-hidden">
        {/* ✨ Decoration: خلفية ضوئية داخلية خافتة */}
        <div className="absolute top-0 left-0 w-full h-32 bg-blue-500/5 blur-[60px] -z-10" />

        {/* Branding */}
        <div 
          className="flex items-center gap-4 mb-14 px-3 cursor-pointer group relative" 
          onClick={handleBrandClick}
        >
           <div className="relative">
             <div className="absolute inset-0 bg-blue-500/20 blur-lg rounded-full group-hover:bg-blue-500/40 transition-all" />
             <img src={ASSETS.LOGO} alt="Logo" className="h-10 w-10 relative z-10 object-contain group-hover:scale-110 group-hover:rotate-6 transition-all duration-500" />
           </div>
           <span className="font-black text-2xl text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500">
             Teachify
           </span>
        </div>

        {/* Navigation */}
        <div className="flex-1 space-y-2 overflow-y-auto no-scrollbar">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.4em] mb-6 px-4 opacity-50">
            {isEn ? "System Core" : "النظام الأساسي"}
          </p>
          
          {menuItems.map(item => {
            const isActive = currentView === item.id;
            return (
              <motion.button 
                whileHover={{ x: 8 }}
                whileTap={{ scale: 0.96 }}
                key={item.id}
                onClick={() => { setView(item.id); onClose(); }}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-[12px] font-bold transition-all duration-300 relative overflow-hidden group ${
                  isActive 
                  ? 'text-white bg-gradient-to-r from-blue-600/20 to-transparent' 
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.03]'
                }`}
              >
                {/* Active Indicator Glow */}
                {isActive && (
                  <motion.div 
                    layoutId="glow-bg"
                    className="absolute inset-0 bg-blue-500/10 -z-10 blur-sm"
                  />
                )}
                
                <item.icon size={20} className={`transition-all duration-300 ${isActive ? "text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.5)]" : "text-slate-500 group-hover:text-slate-300"}`} /> 
                <span className="tracking-wide">{item.label}</span>
                
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active-line"
                    className="absolute left-0 w-[3px] h-6 bg-blue-500 rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* User Stats / Profile Footer */}
        <div className="mt-auto pt-8 border-t border-white/5 space-y-4">
           <motion.button 
            whileHover={{ backgroundColor: 'rgba(239, 68, 68, 0.08)' }}
            onClick={onLogout} 
            className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-[12px] font-bold text-red-400/80 transition-all border border-transparent hover:border-red-500/20 group"
          >
             <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" /> 
             <span className="tracking-widest">{isEn ? 'DISCONNECT' : 'خروج آمن'}</span>
           </motion.button>
        </div>
    </div>
  );

  return (
    <>
      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#02040a]/80 backdrop-blur-md z-[55] lg:hidden" 
              onClick={onClose}
            />
            <motion.div 
              initial={{ x: isEn ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isEn ? '-100%' : '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-80 bg-[#05070a] border-r border-white/5 z-[60] lg:hidden shadow-[20px_0_50px_rgba(0,0,0,0.5)]"
            >
              {SidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Persistent Sidebar */}
      <div className="hidden lg:block fixed top-0 left-0 h-full w-72 bg-[#05070a]/40 backdrop-blur-2xl border-r border-white/5 z-40 transition-all duration-500">
        {SidebarContent}
      </div>
    </>
  );
};

export default Sidebar;