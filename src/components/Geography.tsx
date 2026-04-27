import { motion, AnimatePresence } from "motion/react";
import { provinceData } from "../data/provinces";
import { Search, MapPin } from "lucide-react";
import { useState } from "react";

export default function Geography() {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = provinceData.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.region.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tighter mb-2 text-brand-accent uppercase">ĐỊA LÝ & TỈNH THÀNH</h1>
          <p className="text-slate-400 font-medium">Khám phá cấu trúc đơn vị hành chính và các vùng kinh tế trọng điểm.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Tìm kiếm tỉnh thành..."
            className="pl-12 pr-6 py-4 glass border-white/5 rounded-2xl w-full lg:w-96 outline-none focus:ring-2 focus:ring-brand-accent/30 text-slate-100 placeholder:text-slate-500 font-medium transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-brand-accent/10 border border-brand-accent/20 p-5 rounded-2xl text-brand-accent text-sm font-medium flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
        Lưu ý: Danh sách 34 tỉnh thành dựa trên các đề án sáp nhập đơn vị hành chính dự kiến.
      </div>

      <motion.div 
        layout
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((province) => (
            <motion.div
              layout
              key={province.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ 
                y: -5, 
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.2)" 
              }}
              className="glass p-7 rounded-[28px] group transition-all border-white/5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <div className="flex items-start justify-between mb-6 relative z-10">
                <motion.div 
                  whileHover={{ rotate: 10 }}
                  className="bg-brand-red/20 text-brand-red p-4 rounded-2xl group-hover:bg-brand-red group-hover:text-white transition-all shadow-lg shadow-red-900/10"
                >
                  <MapPin size={24} />
                </motion.div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-3 py-1 bg-white/5 rounded-full border border-white/5">
                  {province.region}
                </span>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-xl font-black mb-1 text-white tracking-tight uppercase group-hover:text-brand-accent transition-colors">{province.name}</h3>
                <div className="grid grid-cols-2 gap-4 mb-4 mt-4">
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5 group-hover:bg-white/10 transition-colors">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Diện tích</p>
                    <p className="text-sm font-bold text-white">{province.area} km²</p>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5 group-hover:bg-white/10 transition-colors">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Dân số</p>
                    <p className="text-sm font-bold text-brand-accent">{province.population}k người</p>
                  </div>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed font-medium line-clamp-3 italic opacity-80 group-hover:opacity-100 transition-opacity">
                  {province.description}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
