import { motion } from "motion/react";
import { ethnicGroups } from "../data/ethnicGroups";
import { Users, Info, Heart } from "lucide-react";
import { useState } from "react";

export default function EthnicGroups() {
  const [selectedGroup, setSelectedGroup] = useState(ethnicGroups[0]);

  return (
    <div className="space-y-10">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tighter mb-2 text-brand-accent uppercase">54 DÂN TỘC ANH EM</h1>
          <p className="text-slate-400 italic font-medium">"Anh em một nhà, cùng dòng máu Lạc Hồng."</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-black text-brand-accent bg-white/5 border border-white/10 px-6 py-2.5 rounded-full uppercase tracking-widest">
          <Users size={16} />
          54 Cộng đồng di sản
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* List of Groups */}
        <div className="lg:col-span-1 glass rounded-[40px] p-5 h-[650px] overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-2">
            {ethnicGroups.map((group) => (
              <motion.button
                layout
                key={group.id}
                onClick={() => setSelectedGroup(group)}
                whileHover={{ x: 5 }}
                className={`w-full text-left p-4 rounded-2xl transition-all text-sm font-bold uppercase tracking-tight relative overflow-hidden group ${
                  selectedGroup.id === group.id 
                    ? "bg-brand-red text-white shadow-xl shadow-red-950/40 border border-white/20" 
                    : "hover:bg-white/5 text-slate-400 hover:text-slate-100"
                }`}
              >
                {selectedGroup.id === group.id && (
                  <motion.div 
                    layoutId="ethnicActive"
                    className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent pointer-events-none"
                  />
                )}
                <span className="opacity-40 mr-2 relative z-10">{group.id.toString().padStart(2, '0')}</span>
                <span className="relative z-10">{group.name}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Details Area */}
        <div className="lg:col-span-3 space-y-8">
          <motion.div
            key={selectedGroup.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-[48px] p-8 lg:p-14 overflow-hidden relative"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-6 mb-10">
                <div className="w-20 h-20 bg-brand-accent rounded-3xl flex items-center justify-center text-black text-4xl font-black shadow-2xl shadow-yellow-900/20">
                  {selectedGroup.name[0]}
                </div>
                <div>
                  <h2 className="text-5xl font-black tracking-tighter text-white uppercase">{selectedGroup.name}</h2>
                  <p className="text-brand-accent font-black uppercase text-xs tracking-[0.3em] mt-1 opacity-80">Dân tộc thứ {selectedGroup.id} / 54</p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-14">
                <div className="bg-white/5 p-7 rounded-[32px] border border-white/5 hover:border-brand-accent/20 transition-all">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Địa bàn phân bố</p>
                  <p className="font-bold text-lg text-white underline decoration-brand-accent/30 decoration-2 underline-offset-4">{selectedGroup.distribution || "Đang cập nhật..."}</p>
                </div>
                <div className="bg-white/5 p-7 rounded-[32px] border border-white/5 hover:border-brand-accent/20 transition-all">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Tỷ trọng dân số</p>
                  <p className="font-bold text-lg text-white">{selectedGroup.population || "Đang cập nhật..."}</p>
                </div>
                <div className="bg-white/5 p-7 rounded-[32px] border border-white/5 hover:border-brand-accent/20 transition-all">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Văn hóa ẩm thực</p>
                  <p className="font-bold text-lg text-brand-accent">{selectedGroup.food || "Đang cập nhật..."}</p>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-black flex items-center gap-3 text-white uppercase tracking-tight">
                   Sơ lược di sản văn hóa
                </h3>
                <p className="text-slate-400 leading-relaxed text-lg font-medium opacity-90 italic">
                  "Mỗi dân tộc trong đại gia đình Việt Nam đều có bản sắc văn hóa riêng biệt, tạo nên một bức tranh tổng thể đa màu sắc và vô cùng sống động của đất nước."
                </p>
                <div className="flex gap-4 pt-4">
                  <button className="bg-brand-red text-white px-8 py-4 rounded-2xl font-black uppercase tracking-tighter flex items-center gap-3 hover:bg-brand-red/80 transition-colors shadow-xl shadow-red-950/40">
                    <Heart size={20} className="fill-current" />
                    Bản sắc đặc trưng
                  </button>
                </div>
              </div>
            </div>

            {/* Decorative background number */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 text-[300px] font-black opacity-[0.03] pointer-events-none italic text-white">
              {selectedGroup.id}
            </div>
          </motion.div>

          <div className="bg-gradient-to-r from-brand-accent/10 to-transparent border border-brand-accent/10 p-10 rounded-[48px] flex flex-col md:flex-row gap-10 items-center">
            <div className="bg-white/10 p-4 rounded-[32px] shadow-2xl -rotate-3 hover:rotate-0 transition-all border border-white/10 group">
               <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=300" className="w-40 h-40 object-cover rounded-[20px] transition-transform group-hover:scale-105" alt="Food" referrerPolicy="no-referrer" />
            </div>
            <div className="max-w-md">
              <h4 className="text-2xl font-black text-brand-accent mb-3 uppercase tracking-tight">Văn hóa Ẩm Thực</h4>
              <p className="text-slate-300 text-sm leading-relaxed font-medium opacity-80">
                Khám phá hương vị đậm đà của 3 miền. Từ món Phở truyền thống của người Kinh đến Pa pỉnh tộp của người Thái hay Thắng cố của người H'Mông... Tất cả tạo nên niềm tự hào về di sản bếp Việt.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
