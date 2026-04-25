import { motion } from "motion/react";
import { ArrowRight, Star } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface Props {
  onExplore: () => void;
}

export default function Home({ onExplore }: Props) {
  return (
    <div className="space-y-12">
      <header className="relative h-[65vh] rounded-[40px] overflow-hidden group border border-white/10 shadow-2xl">
        <img 
          src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=2070" 
          alt="Vietnam Landscape" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-8 lg:p-16">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="px-3 py-1 bg-brand-accent text-black text-[10px] font-black rounded uppercase tracking-widest">Tuyệt Tác</span>
              <span className="text-xs font-bold text-white/70 uppercase tracking-widest">Thiên Nhiên & Con Người</span>
            </div>
            <h1 className="text-5xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-6 uppercase">
              VIỆT NAM<br />
              <span className="text-brand-accent">DI SẢN NGHÌN NĂM</span>
            </h1>
            <p className="text-white/60 max-w-xl text-lg mb-10 leading-relaxed font-medium">
              Khám phá tinh hoa văn hóa, lịch sử và địa lý của đất nước hình chữ S qua lăng kính công nghệ hiện đại.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onExplore}
                className="bg-brand-accent hover:bg-yellow-400 text-black px-10 py-4 rounded-full font-black uppercase tracking-tighter flex items-center gap-3 transition-all active:scale-95 shadow-xl shadow-yellow-900/40"
              >
                Khám Phá Ngay
                <ArrowRight size={20} />
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full font-black uppercase tracking-tighter transition-all">
                Xem Tài Liệu
              </button>
            </div>
          </motion.div>
        </div>
      </header>

      <section className="grid lg:grid-cols-3 gap-6">
        {[
          { title: "Lịch Sử Hào Hùng", desc: "Dòng chảy 4000 năm văn hiến từ thời các vua Hùng dựng nước.", icon: Star, color: "text-brand-accent" },
          { title: "Bản Sắc Dân Tộc", desc: "Sự đa dạng độc đáo của 54 dân tộc anh em khắp mọi miền.", icon: Star, color: "text-brand-red" },
          { title: "Biển Đảo Chủ Quyền", desc: "Khẳng định chủ quyền không thể chối cãi tại các quần đảo.", icon: Star, color: "text-blue-500" },
        ].map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 + idx * 0.1 }}
            className="glass p-8 rounded-[32px] group hover:bg-white/[0.08] transition-all"
          >
            <div className={cn("mb-6 bg-white/5 w-14 h-14 rounded-2xl flex items-center justify-center", item.color)}>
              <item.icon size={28} fill="currentColor" />
            </div>
            <h3 className="text-xl font-black mb-3 text-white tracking-tight uppercase">{item.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed font-medium">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      <section className="bg-red-600 rounded-3xl p-12 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-bold mb-4 italic">"Nam quốc sơn hà Nam đế cư"</h2>
          <p className="opacity-80 leading-relaxed">
            Sông núi nước Nam vua Nam ở, rành rành định phận tại sách trời. 
            Cội nguồn văn hóa Việt là dòng máu Lạc Hồng cuộn chảy trong tim mỗi người dân.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      </section>
    </div>
  );
}
