import { motion } from "motion/react";
import { historyData } from "../data/history";
import { Calendar, CircleDot } from "lucide-react";

export default function History() {
  return (
    <div className="space-y-16">
      <div className="max-w-3xl">
        <h1 className="text-4xl lg:text-5xl font-black tracking-tighter mb-4 text-brand-accent uppercase">TIẾN TRÌNH LỊCH SỬ</h1>
        <p className="text-slate-400 font-medium leading-relaxed text-lg">
          Dòng máu Lạc Hồng cuộn chảy qua 4000 năm văn hiến. Tái hiện những cột mốc vàng chói lọi của dân tộc Việt Nam.
        </p>
      </div>

      <div className="relative pl-10 border-l-2 border-white/5 space-y-24 py-8">
        {historyData.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[51px] top-4 bg-brand-bg p-2 rounded-full border-2 border-brand-accent shadow-[0_0_15px_rgba(234,179,8,0.4)]">
              <div className="w-3 h-3 bg-brand-accent rounded-full animate-pulse" />
            </div>

            <div className="flex flex-col lg:flex-row gap-10">
              <div className="lg:w-1/3">
                <div className="flex items-center gap-3 text-brand-accent font-black mb-3">
                  <Calendar size={18} />
                  <span className="text-xl tracking-tight uppercase">{item.years}</span>
                </div>
                <h3 className="text-3xl font-black tracking-tighter leading-tight uppercase text-white">
                  {item.period}
                </h3>
              </div>
              
              <div className="lg:w-2/3 glass p-8 rounded-[40px] shadow-sm group hover:bg-white/[0.08] transition-all relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] text-8xl font-black text-white pointer-events-none italic">
                  {idx + 1}
                </div>
                <p className="text-slate-300 leading-relaxed mb-8 font-medium text-lg italic opacity-90 relative z-10">
                  {item.description}
                </p>
                <div className="grid sm:grid-cols-2 gap-4 relative z-10">
                  {item.events.map((event, eIdx) => (
                    <div key={eIdx} className="flex items-center gap-4 text-sm text-slate-400 bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-brand-accent/20 transition-all">
                      <div className="w-2 h-2 rounded-full bg-brand-accent shadow-[0_0_8px_rgba(234,179,8,0.5)]" />
                      {event}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-brand-red to-[#7F1D1D] text-white p-16 rounded-[60px] text-center space-y-6 shadow-2xl relative overflow-hidden">
        <h2 className="text-4xl font-black tracking-tighter italic uppercase">"Dân ta phải biết sử ta"</h2>
        <p className="text-white/70 max-w-2xl mx-auto italic text-lg leading-relaxed font-medium">
          Cho tường gốc tích nước nhà Việt Nam. Lịch sử không chỉ là những con số, mà là hơi thở của ông cha truyền lại cho thế hệ mai sau.
        </p>
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      </div>
    </div>
  );
}
