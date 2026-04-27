import { motion } from "motion/react";
import { maritimeData } from "../data/maritime";
import { Waves, Anchor, ShieldCheck } from "lucide-react";

export default function Maritime() {
  return (
    <div className="space-y-16">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2 space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-black uppercase tracking-[0.2em]">
            <Waves size={14} />
            Hành lang kinh tế biển
          </div>
          <h1 className="text-5xl lg:text-7xl font-black tracking-tighter leading-[0.85] uppercase text-white">
            BIỂN ĐẢO <br />
            <span className="text-blue-500">CHỦ QUYỀN</span>
          </h1>
          <p className="text-slate-400 leading-relaxed text-lg font-medium opacity-90">
            Việt Nam là quốc gia biển với đường bờ biển dài hơn 3.260 km. "Biển bạc" không chỉ là tài nguyên mà còn là một phần máu thịt thiêng liêng không thể tách rời của Tổ quốc.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <div className="px-6 py-3 glass border-blue-500/20 text-blue-300 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center gap-3">
              <ShieldCheck size={18} className="text-blue-500" />
              Hoàng Sa - VN
            </div>
            <div className="px-6 py-3 glass border-blue-500/20 text-blue-300 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center gap-3">
              <ShieldCheck size={18} className="text-blue-500" />
              Trường Sa - VN
            </div>
          </div>
        </div>
        <div className="lg:w-1/2">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="glass p-5 rounded-[50px] relative shadow-[0_0_50px_rgba(59,130,246,0.1)] border-white/5 group"
          >
            <motion.img 
              src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=1000" 
              alt="Vịnh Hạ Long Việt Nam" 
              className="rounded-[40px] w-full h-[450px] object-cover transition-all shadow-2xl border-4 border-white/10 group-hover:scale-[1.02]"
              style={{ transitionDuration: '800ms' }}
              referrerPolicy="no-referrer"
            />
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-8 -right-8 bg-blue-600 text-white p-10 rounded-[40px] shadow-2xl max-w-[240px] border-4 border-brand-bg transition-transform group-hover:translate-x-2 group-hover:-translate-y-2"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] font-black opacity-60 mb-3">Tuyên ngôn</p>
              <p className="font-black leading-[1.1] uppercase tracking-tighter text-xl italic text-blue-50">Sóng gầm vọng lại lời thề biển khơi.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <section className="space-y-8">
        <h2 className="text-2xl font-black flex items-center gap-4 text-white uppercase tracking-tight">
          <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
            <Anchor size={20} />
          </div>
          Vùng Biển Việt Nam theo Công ước UNCLOS
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {maritimeData.definitions.map((item, idx) => (
            <div key={idx} className="glass p-6 rounded-3xl group hover:border-blue-500/40 transition-all">
              <h4 className="text-blue-400 font-black text-xs uppercase tracking-widest mb-3 leading-tight">{item.term}</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed font-bold opacity-80 italic">{item.definition}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <h2 className="text-2xl font-black flex items-center gap-4 text-white uppercase tracking-tight">
            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
              <Waves size={20} />
            </div>
            Địa danh biển đảo chiến lược
          </h2>
          <div className="space-y-5">
            {maritimeData.islands.map((island, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="glass p-8 rounded-[36px] flex gap-6 group hover:bg-white/[0.08]"
              >
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-blue-400 group-hover:bg-blue-500/10 transition-all shadow-inner">
                  <Anchor size={24} />
                </div>
                <div>
                  <h3 className="font-black text-xl mb-1 text-white uppercase tracking-tight">{island.name}</h3>
                  <p className="text-xs font-black text-blue-400 mb-3 tracking-widest uppercase">{island.description}</p>
                  <p className="text-sm text-slate-400 leading-relaxed font-medium opacity-80">{island.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-2xl font-black flex items-center gap-4 text-white uppercase tracking-tight">
            <div className="w-10 h-10 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-500">
              <ShieldCheck size={20} />
            </div>
            Bảo vệ chủ quyền Hải Quân VN
          </h2>
          <div className="bg-gradient-to-br from-blue-950/80 to-slate-950 rounded-[48px] p-10 overflow-hidden relative border border-white/5 shadow-2xl">
            <div className="space-y-8 relative z-10">
              {maritimeData.navalBases.map((base, idx) => (
                <div key={idx} className="flex items-center gap-8 group">
                  <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center font-black text-xs text-blue-400 border border-white/10 group-hover:bg-blue-500 group-hover:text-white transition-all shadow-lg">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-black text-lg text-cyan-400 uppercase tracking-tight">{base.name}</h4>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{base.location} — Quản lý {base.area}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute -bottom-10 right-0 text-white font-black opacity-[0.03] pointer-events-none text-[320px] italic">
              VIET
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
