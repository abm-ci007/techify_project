import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ViewMode, Theme, Lang, User } from '../types';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import SettingsModal from './SettingsModal';
import AIAssistant from './AIAssistant';
import { useIsMobile } from '../hooks/useIsMobile';

interface LayoutProps {
  children: React.ReactNode;
  view: ViewMode;
  setView: (v: ViewMode) => void;
  user: User | null;
  theme: Theme;
  toggleTheme: () => void;
  lang: Lang;
  toggleLang: () => void;
  cartCount: number;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (o: boolean) => void;
  isSettingsOpen: boolean;
  setIsSettingsOpen: (o: boolean) => void;
  onLogout: () => void;
  onNavigateToStudent: (id: number) => void;
  onUpdateUser: (u: User) => void;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  view,
  setView,
  user,
  theme,
  toggleTheme,
  lang,
  toggleLang,
  cartCount,
  isSidebarOpen,
  setIsSidebarOpen,
  isSettingsOpen,
  setIsSettingsOpen,
  onLogout,
  onNavigateToStudent,
  onUpdateUser,
}) => {
  const isMobile = useIsMobile();
  const isExamView = view === ViewMode.EXAM_RUNNER;
  const isWorkspace = view === ViewMode.WORKSPACE;
  const isLanding = view === ViewMode.LANDING || view === ViewMode.AUTH || view === ViewMode.JOIN_PLATFORM;

  const showNav = user && !isExamView && !isLanding;
  const isEn = lang === 'en';

  return (
    <div className={`min-h-screen font-sans selection:bg-blue-600/40 selection:text-white ${!isEn && lang === 'ar' ? 'rtl font-dubai' : ''} text-slate-200 antialiased overflow-x-hidden`}>
      
      {/* 🌑 The Deep Void: خلفية سوداء سينمائية عميقة */}
      <div className="fixed inset-0 -z-40 bg-[#02040a]" /> 
      
      {/* 🌌 Aurora Glows: توزيع إضاءة احترافي يعطي عمقاً للفراغ */}
      <div className="fixed inset-0 -z-30 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] rounded-full bg-blue-600/10 blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-600/5 blur-[150px]" />
      </div>

      {/* 💎 Digital Grain: ملمس رقمي فخم يمنع الألوان من الظهور بشكل مسطح */}
      <div className="fixed inset-0 -z-20 opacity-[0.15] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />

      {/* 🏗️ Grid Pattern: خطوط شبكية خافتة جداً تعطي طابعاً هندسياً تقنياً */}
      <div className="fixed inset-0 -z-10 opacity-[0.03] pointer-events-none bg-[length:30px_30px] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)]" />

      

      {showNav && (
        <>
          <Sidebar 
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
            setView={setView}
            currentView={view}
            lang={lang}
            user={user}
            onLogout={onLogout}
          />
          <Navbar 
            toggleSidebar={() => setIsSidebarOpen(true)}
            theme={theme}
            toggleTheme={toggleTheme}
            lang={lang}
            toggleLang={toggleLang}
            setView={setView}
            currentView={view}
            cartCount={cartCount}
            openCart={() => setView(ViewMode.CART)}
            userRole={user.role}
            isMobile={isMobile}
            user={user}
            onNavigateToStudent={onNavigateToStudent}
            openSettings={() => setIsSettingsOpen(true)}
          />
          <SettingsModal 
            isOpen={isSettingsOpen} 
            onClose={() => setIsSettingsOpen(false)} 
            user={user} 
            onUpdateUser={onUpdateUser}
            lang={lang}
            toggleLang={toggleLang}
            theme={theme}
            toggleTheme={toggleTheme}
            onLogout={onLogout}
          />
          {user.role === 'student' && !isWorkspace && <AIAssistant currentContext={view} lang={lang} />}
        </>
      )}

      {/* 🎭 High-End Page Transition: انتقال الصفحات بأسلوب آبل الحديث */}
      <main className={`relative z-0 transition-all duration-700 cubic-bezier(0.2, 0.8, 0.2, 1) ${showNav ? 'lg:pl-72' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div 
            key={view}
            initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.96, y: 20 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1, y: 0 }}
            exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.04, y: -20 }}
            transition={{ 
              duration: 0.6, 
              ease: [0.16, 1, 0.3, 1] // Custom Expo Out ease
            }}
            className="w-full min-h-[calc(100-80px)]"
          >
            {/* إضافة تباعد داخلي احترافي للمحتوى */}
            <div className="max-w-[1600px] mx-auto p-6 md:p-10">
              {children}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ⚡ Global Accent Border: خط علوي نحيف جداً يعطي لمسة نهائية فاخرة */}
      <div className="fixed top-0 left-0 right-0 h-[1px] bg-gradient-to-right from-transparent via-blue-500/50 to-transparent z-[100]" />
    </div>
  );
};

export default Layout;