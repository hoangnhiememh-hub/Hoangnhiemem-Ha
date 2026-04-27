/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Home, 
  Map as MapIcon, 
  History as HistoryIcon, 
  Users, 
  Flag, 
  CheckCircle,
  Star,
  Menu,
  X,
  ChevronRight,
  WifiOff
} from "lucide-react";
import { cn } from "@/src/lib/utils";

// Sub-components
import HomeSection from "./components/Home";
import GeographySection from "./components/Geography";
import HistorySection from "./components/History";
import EthnicSection from "./components/EthnicGroups";
import MaritimeSection from "./components/Maritime";
import QuizSection from "./components/Quiz";

type Tab = "home" | "geography" | "history" | "ethnic" | "maritime" | "quiz";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const menuItems = [
    { id: "home", label: "Trang Chủ", icon: Home },
    { id: "geography", label: "Địa Lý - 34 Tỉnh Thành", icon: MapIcon },
    { id: "history", label: "4000 Năm Lịch Sử", icon: HistoryIcon },
    { id: "ethnic", label: "54 Dân Tộc Việt Nam", icon: Users },
    { id: "maritime", label: "Biển Đảo Chủ Quyền", icon: Flag },
    { id: "quiz", label: "Câu Hỏi Khám Phá", icon: CheckCircle },
  ];

  return (
    <div className="min-h-screen bg-brand-bg text-slate-100 font-sans selection:bg-red-900/30 overflow-x-hidden">
      {/* Background Ambient Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-red/5 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-accent/5 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '-5s' }} />
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md text-white p-4 flex justify-between items-center z-50 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-red rounded-full flex items-center justify-center">
            <Star size={14} className="text-brand-accent fill-current" />
          </div>
          <h1 className="text-lg font-bold tracking-widest text-brand-accent uppercase">VIỆT NAM</h1>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 w-72 bg-black/40 backdrop-blur-xl border-r border-white/5 text-white z-40 transform transition-transform duration-300 ease-in-out lg:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-8 h-full flex flex-col">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center shadow-lg shadow-red-950/40">
              <Star size={20} className="text-brand-accent fill-current" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tighter text-brand-accent uppercase leading-none">VIỆT NAM</h2>
              <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">Di Sản Nghìn Năm</p>
            </div>
          </div>
          
          <nav className="flex-1 space-y-2 overflow-y-auto custom-scrollbar">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as Tab);
                  setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-4 p-3.5 rounded-xl transition-all duration-300 group relative overflow-hidden",
                  activeTab === item.id 
                    ? "bg-white/10 text-brand-accent border border-white/10 shadow-xl" 
                    : "hover:bg-white/5 text-slate-400 hover:text-slate-200"
                )}
              >
                {activeTab === item.id && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-brand-red/20 to-transparent"
                  />
                )}
                <item.icon size={18} className={cn(
                  "relative z-10 transition-transform",
                  activeTab === item.id ? "scale-110" : "group-hover:scale-110"
                )} />
                <span className="relative z-10 text-sm font-bold uppercase tracking-tight">{item.label}</span>
                {activeTab === item.id && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-accent shadow-[0_0_8px_rgba(234,179,8,0.6)]" />}
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 flex flex-col gap-4">
            {isOffline && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-white/5 rounded-lg"
              >
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <WifiOff size={12} />
                  Chế độ ngoại tuyến
                </span>
              </motion.div>
            )}
            
            <div className="text-[9px] text-white/20 uppercase tracking-[0.3em] font-medium leading-relaxed">
              &copy; 2024 VIỆT NAM DI SẢN<br />
              AUTHENTIC CULTURAL EXPERIENCE
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:pl-72 pt-16 lg:pt-0 min-h-screen relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.99 }}
            transition={{ 
              duration: 0.5, 
              ease: [0.22, 1, 0.36, 1] 
            }}
            className="p-6 lg:p-12 max-w-7xl mx-auto"
          >
            {activeTab === "home" && <HomeSection onExplore={() => setActiveTab("geography")} />}
            {activeTab === "geography" && <GeographySection />}
            {activeTab === "history" && <HistorySection />}
            {activeTab === "ethnic" && <EthnicSection />}
            {activeTab === "maritime" && <MaritimeSection />}
            {activeTab === "quiz" && <QuizSection />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}

