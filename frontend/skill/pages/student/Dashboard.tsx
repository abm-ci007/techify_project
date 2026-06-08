import React, { useState, useEffect } from "react";
import {
  User,
  Zap,
  Trophy,
  Timer,
  Play,
  Clock,
  Award,
  BarChart,
  ArrowRight,
  TrendingUp,
  Target,
  Layers
} from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { DashboardData, Lang, Theme, ViewMode } from "../../types";
import { api } from "../../api/client";
import { Button, Card } from "../../components/UI";
import { Reveal } from "../../components/Reveal";

interface DashboardProps {
  lang: Lang;
  theme: Theme;
  refreshTrigger: number;
  isMobile: boolean;
  setView?: (view: ViewMode) => void;
}

const StudentDashboard: React.FC<DashboardProps> = ({
  lang,
  theme,
  refreshTrigger,
  isMobile,
  setView,
}) => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [criticalTasks, setCriticalTasks] = useState<any[]>([]);
  const [tasksLoading, setTasksLoading] = useState(false);

  const isEn = lang === "en";

  useEffect(() => {
    api.courses.getDashboard().then(setData).catch(console.error);
    loadCriticalTasks();
  }, [refreshTrigger]);

  const loadCriticalTasks = async () => {
    setTasksLoading(true);
    try {
      const res = await api.courses.listTasks();
      const tasks = Array.isArray(res) ? res : res.results || [];
      const filtered = tasks
        .filter((task: any) => task.priority === "critical" || task.priority === "high")
        .sort((a: any, b: any) => (a.priority === "critical" ? -1 : 1));
      setCriticalTasks(filtered.slice(0, 5));
    } catch (error) {
      console.error("Failed to load critical tasks:", error);
    } finally {
      setTasksLoading(false);
    }
  };

  if (!data)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050505]">
        <div className="relative">
          <div className="w-20 h-20 border-2 border-eden-accent/20 border-t-eden-accent rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-eden-accent animate-pulse uppercase">
            Syncing
          </div>
        </div>
      </div>
    );

  const progressData = [
    { name: "Completed", value: data.progress_percent || 0 },
    { name: "Remaining", value: 100 - (data.progress_percent || 0) },
  ];
  const COLORS = ["#22d3ee", "rgba(255, 255, 255, 0.03)"];
  const resumeCourse = data.active_courses?.[0];

  return (
    <div className="pb-20 pt-32 px-6 lg:px-10 max-w-7xl mx-auto min-h-screen relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-eden-accent/5 blur-[150px] rounded-full -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-600/5 blur-[120px] rounded-full -z-10"></div>

      {/* Header HUD */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <Reveal>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="h-[2px] w-8 bg-eden-accent"></div>
              <span className="text-eden-accent text-[10px] font-black uppercase tracking-[0.4em]">
                {isEn ? "Neural Command Center" : "مركز التحكم العصبي"}
              </span>
            </div>
            <h1 className="text-5xl font-black text-white tracking-tighter">
              {isEn ? "Workspace" : "مساحة العمل"}<span className="text-eden-accent">.</span>
            </h1>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10 backdrop-blur-md">
            <div className="px-4 py-2">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none mb-1">Status</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
                <span className="text-white font-black text-sm uppercase">Online</span>
              </div>
            </div>
            <Button
              variant="secondary"
              className="!bg-eden-accent !text-eden-bg !h-12 !px-6 font-black text-xs uppercase tracking-tighter hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all"
              onClick={() => setShowProgressModal(true)}
            >
              <BarChart size={18} className="mr-2" />
              {isEn ? "Analytics" : "التحليلات"}
            </Button>
          </div>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Main Focus */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Active Course - Hero Card */}
          <Reveal width="100%">
            {resumeCourse ? (
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.4 }}
                onClick={() => setView?.(ViewMode.COURSE_PLAYER)}
                className="group relative bg-eden-card/40 border border-white/10 rounded-[2.5rem] p-8 md:p-10 cursor-pointer overflow-hidden backdrop-blur-xl transition-all hover:border-eden-accent/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                {/* Decorative Internal Glow */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-eden-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                  {/* Thumbnail Container */}
                  <div className="relative w-full md:w-72 h-44 shrink-0 rounded-3xl overflow-hidden shadow-2xl border border-white/5">
                    <img
                      src={resumeCourse.thumbnail}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      alt=""
                    />
                    <div className="absolute inset-0 bg-eden-bg/20 group-hover:bg-transparent transition-colors duration-500"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 border border-white/20">
                        <Play size={30} className="text-white fill-current ml-1" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-6">
                    <div className="flex items-center gap-3">
                      <span className="bg-eden-accent/10 text-eden-accent text-[9px] font-black px-3 py-1 rounded-full border border-eden-accent/20 uppercase tracking-widest">
                        {isEn ? "In Progress" : "قيد التنفيذ"}
                      </span>
                      <div className="h-[1px] flex-1 bg-white/5"></div>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tighter leading-[0.9]">
                      {resumeCourse.title}
                    </h2>

                    <div className="space-y-3">
                      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                        <span>{isEn ? "Neural Completion" : "نسبة الإنجاز"}</span>
                        <span className="text-eden-accent">{resumeCourse.progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-[1px] border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${resumeCourse.progress}%` }}
                          transition={{ duration: 1.5, ease: "circOut" }}
                          className="h-full bg-gradient-to-r from-eden-accent via-blue-400 to-eden-accent rounded-full shadow-[0_0_15px_rgba(34,211,238,0.6)]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-64 flex items-center justify-center border-2 border-dashed border-white/5 rounded-[2.5rem] text-slate-600 font-black uppercase tracking-widest text-sm bg-white/[0.01]">
                {isEn ? "No missions active" : "لا توجد مهام نشطة"}
              </div>
            )}
          </Reveal>

          {/* Stats HUD Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal width="100%">
              <Card className="!bg-eden-card/30 backdrop-blur-md border-white/5 p-8 flex items-center gap-8 relative overflow-hidden group hover:border-eden-accent/20 transition-all">
                <div className="relative w-32 h-32 flex-shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={progressData}
                        innerRadius={42}
                        outerRadius={50}
                        dataKey="value"
                        stroke="none"
                        cornerRadius={10}
                        startAngle={90}
                        endAngle={450}
                      >
                        {progressData.map((_, i) => (
                          <Cell key={i} fill={COLORS[i]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-black text-white leading-none tracking-tighter">{data.progress_percent}%</span>
                    <span className="text-[7px] text-eden-accent font-black uppercase tracking-tighter">Mastery</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xs font-black text-white uppercase tracking-[0.2em]">{isEn ? "Global Status" : "الوضع العام"}</h3>
                  <p className="text-[10px] text-slate-500 font-bold leading-relaxed max-w-[150px]">
                    {isEn ? "Your neural synchronization is above optimal levels." : "مزامنتك العصبية تتجاوز المستويات المثالية."}
                  </p>
                  <div className="flex items-center gap-2 text-green-400 text-[10px] font-black">
                    <TrendingUp size={12} /> +12% THIS WEEK
                  </div>
                </div>
              </Card>
            </Reveal>

            <div className="grid grid-rows-2 gap-4">
              <Reveal width="100%">
                <div className="bg-white/5 border border-white/5 rounded-3xl p-6 flex items-center justify-between group hover:bg-white/10 transition-all cursor-default">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500 border border-amber-500/20">
                      <Trophy size={22} />
                    </div>
                    <div>
                      <div className="text-2xl font-black text-white leading-none tracking-tighter">{data.average_quiz_score}%</div>
                      <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1">{isEn ? "Avg Efficiency" : "متوسط الكفاءة"}</div>
                    </div>
                  </div>
                  <Target size={20} className="text-white/10 group-hover:text-amber-500/40 transition-colors" />
                </div>
              </Reveal>

              <Reveal width="100%" delay={0.1}>
                <div className="bg-white/5 border border-white/5 rounded-3xl p-6 flex items-center justify-between group hover:bg-white/10 transition-all cursor-default">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-eden-accent/10 rounded-2xl flex items-center justify-center text-eden-accent border border-eden-accent/20">
                      <Timer size={22} />
                    </div>
                    <div>
                      <div className="text-2xl font-black text-white leading-none tracking-tighter">
                        {data.total_hours_studied}h {data.total_minutes_studied}m
                      </div>
                      <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1">{isEn ? "Focus Time" : "وقت التركيز"}</div>
                    </div>
                  </div>
                  <Layers size={20} className="text-white/10 group-hover:text-eden-accent/40 transition-colors" />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Certificates - Horizontal Luxury Scroll */}
          <Reveal width="100%">
            <div className="space-y-6 pt-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-white flex items-center gap-3 uppercase tracking-[0.3em]">
                  <Award className="text-eden-accent" size={18} />
                  {isEn ? "Credentials" : "الشهادات المحققة"}
                </h3>
                <div className="h-[1px] flex-1 mx-6 bg-white/5"></div>
              </div>

              {data.earned_certificates && data.earned_certificates.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {data.earned_certificates.map((cert) => (
                    <motion.div
                      key={cert.id}
                      whileHover={{ scale: 1.02 }}
                      className="p-5 bg-eden-card/20 border border-white/5 rounded-[2rem] flex gap-5 items-center group cursor-pointer hover:border-eden-accent/30 transition-all relative overflow-hidden"
                    >
                      <div className="absolute inset-y-0 left-0 w-1 bg-eden-accent transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500"></div>
                      <div className="w-20 h-14 bg-eden-bg rounded-xl overflow-hidden shrink-0 border border-white/10 shadow-lg">
                        <img src={cert.image_url} alt="" className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-black text-white text-xs truncate uppercase tracking-tight group-hover:text-eden-accent transition-colors">
                          {cert.course_title}
                        </h4>
                        <p className="text-[9px] font-black text-slate-500 mt-1 uppercase tracking-widest">{cert.issued_at}</p>
                      </div>
                      <ArrowRight size={16} className="text-white/20 group-hover:text-eden-accent transition-all transform group-hover:translate-x-1" />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-16 text-center text-slate-600 text-[10px] font-black uppercase tracking-[0.5em] border-2 border-dashed border-white/5 rounded-[2rem] bg-white/[0.01]">
                  {isEn ? "Scanning for achievements..." : "جاري فحص الإنجازات..."}
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* Right Column: Alerts & Tasks */}
        <div className="lg:col-span-4 space-y-8">
          <Reveal delay={0.3} width="100%">
            <div className="bg-eden-card/40 border border-white/10 rounded-[2.5rem] overflow-hidden backdrop-blur-md shadow-2xl">
              <div className="p-6 border-b border-white/5 bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                   <span className="font-black text-[10px] uppercase tracking-[0.2em] text-white">
                    {isEn ? "System Priorities" : "أولويات النظام"}
                   </span>
                </div>
                <div className="text-[9px] font-black text-slate-500 bg-white/5 px-2 py-1 rounded tracking-tighter">
                  V.2.0.4
                </div>
              </div>
              
              <div className="divide-y divide-white/5">
                {tasksLoading ? (
                  <div className="p-12 text-center text-[10px] font-black uppercase tracking-widest text-slate-600 animate-pulse">
                    Filtering Data...
                  </div>
                ) : criticalTasks.length > 0 ? (
                  criticalTasks.map((t) => (
                    <motion.div
                      key={t.id}
                      whileHover={{ x: 5 }}
                      className="p-6 flex flex-col gap-3 group cursor-pointer hover:bg-white/[0.03] transition-colors relative"
                    >
                      <div className="flex justify-between items-start gap-4">
                        <span className="text-xs text-slate-300 font-bold leading-tight group-hover:text-white transition-colors">
                          {t.title}
                        </span>
                        <div className={`text-[8px] font-black px-2 py-1 rounded-md shrink-0 border ${
                          t.priority === "critical" 
                            ? "bg-red-500/10 text-red-400 border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]" 
                            : "bg-orange-500/10 text-orange-400 border-orange-500/20"
                        }`}>
                          {t.priority.toUpperCase()}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-1">
                        <div className="flex items-center gap-2 text-[9px] text-slate-500 font-black uppercase tracking-tighter">
                          <Clock size={12} className="text-eden-accent" />
                          <span>{new Date(t.due_date).toLocaleDateString()}</span>
                        </div>
                        <span className="text-[9px] text-white/20 group-hover:text-eden-accent transition-colors">
                          VIEW TASK
                        </span>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="p-16 text-center space-y-4">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/5">
                      <Target className="text-slate-700" size={20} />
                    </div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-600 leading-relaxed">
                      {isEn ? "All objectives secured" : "تم تأمين جميع الأهداف"}
                    </p>
                  </div>
                )}
              </div>

              {criticalTasks.length > 0 && (
                <div className="p-4 bg-white/[0.02]">
                  <Button variant="secondary" className="w-full !h-10 text-[10px] font-black uppercase tracking-widest border-white/5 hover:bg-white/5 transition-all">
                    {isEn ? "Access Full Archive" : "الوصول للأرشيف الكامل"}
                  </Button>
                </div>
              )}
            </div>
          </Reveal>

          {/* Quick Tip / Notification Card */}
          <Reveal delay={0.4} width="100%">
            <div className="p-6 rounded-[2.5rem] bg-gradient-to-br from-eden-accent/20 to-blue-600/10 border border-eden-accent/20 relative overflow-hidden group">
              <Zap className="absolute -right-2 -bottom-2 text-eden-accent/10 group-hover:text-eden-accent/20 transition-all" size={100} />
              <div className="relative z-10 space-y-3">
                <h4 className="text-white font-black text-xs uppercase tracking-widest flex items-center gap-2">
                  <TrendingUp size={14} className="text-eden-accent" />
                  Efficiency Boost
                </h4>
                <p className="text-[10px] text-slate-300 font-bold leading-relaxed">
                  Students who study 20 mins daily are 40% more likely to complete their certification. Keep it up!
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;