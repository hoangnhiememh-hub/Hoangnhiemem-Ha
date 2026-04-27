import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Star } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useRef } from "react";

interface Props {
  onExplore: () => void;
}

export default function Home({ onExplore }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <div className="space-y-16" ref={containerRef}>
      <header className="relative h-[70vh] rounded-[48px] overflow-hidden group border border-white/10 shadow-2xl">
        <motion.img 
          src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=2070" 
          alt="Vietnam Landscape" 
          className="absolute inset-0 w-full h-[120%] object-cover opacity-80"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          style={{ 
            transitionDuration: '1000ms',
            y
          }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-8 lg:p-16">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-6">
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="px-3 py-1 bg-brand-accent text-black text-[10px] font-black rounded-lg uppercase tracking-[0.2em] shadow-lg shadow-yellow-900/20"
              >
                Tuyệt Tác
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="text-[10px] font-bold text-white uppercase tracking-[0.2em] opacity-80"
              >
                Thiên Nhiên & Con Người
              </motion.span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-8 uppercase">
              VIỆT NAM<br />
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="text-brand-accent drop-shadow-[0_0_20px_rgba(234,179,8,0.3)]"
              >
                DI SẢN NGHÌN NĂM
              </motion.span>
            </h1>
            <p className="text-white/80 max-w-2xl text-lg md:text-xl mb-12 leading-relaxed font-medium">
              Khám phá tinh hoa văn hóa, lịch sử và địa lý của đất nước hình chữ S qua lăng kính công nghệ hiện đại.
            </p>
            <div className="flex flex-wrap gap-5">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(234,179,8,0.2)" }}
                whileTap={{ scale: 0.95 }}
                onClick={onExplore}
                className="bg-brand-accent text-black px-10 py-4 rounded-full font-black uppercase tracking-tighter flex items-center gap-3 transition-all shadow-xl shadow-yellow-900/40"
              >
                Khám Phá Ngay
                <ArrowRight size={20} />
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full font-black uppercase tracking-tighter transition-all"
              >
                Xem Tài Liệu
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-12 right-12 w-24 h-24 border-2 border-brand-accent/20 rounded-full flex items-center justify-center hidden lg:flex"
        >
          <Star className="text-brand-accent/30" size={40} />
        </motion.div>
      </header>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "Lịch Sử Hào Hùng", desc: "Dòng chảy 4000 năm văn hiến từ thời các vua Hùng dựng nước.", icon: Star, color: "text-brand-accent", delay: 0.4 },
          { title: "Bản Sắc Dân Tộc", desc: "Sự đa dạng độc đáo của 54 dân tộc anh em khắp mọi miền.", icon: Star, color: "text-brand-red", delay: 0.5 },
          { title: "Biển Đảo Chủ Quyền", desc: "Khẳng định chủ quyền không thể chối cãi tại các quần đảo.", icon: Star, color: "text-blue-500", delay: 0.6 },
        ].map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: item.delay, duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.06)" }}
            className="glass p-8 lg:p-10 rounded-[32px] lg:rounded-[40px] group transition-all"
          >
            <div className={cn("mb-6 lg:mb-8 bg-white/5 w-14 h-14 lg:w-16 lg:h-16 rounded-[20px] lg:rounded-[24px] flex items-center justify-center transition-transform group-hover:scale-110", item.color)}>
              <item.icon size={28} fill="currentColor" />
            </div>
            <h3 className="text-xl lg:text-2xl font-black mb-3 lg:mb-4 text-white tracking-tight uppercase">{item.title}</h3>
            <p className="text-slate-400 leading-relaxed font-medium text-base lg:text-lg">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      <motion.section 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-brand-red rounded-[40px] lg:rounded-[48px] p-10 md:p-16 text-white relative overflow-hidden shadow-[0_25px_50px_rgba(220,38,38,0.15)]"
      >
        <div className="relative z-10 max-w-3xl">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-8 italic tracking-tighter leading-[1.1]">"Nam quốc sơn hà Nam đế cư"</h2>
          <p className="text-white/90 leading-relaxed text-lg md:text-xl font-medium">
            Sông núi nước Nam vua Nam ở, rành rành định phận tại sách trời. 
            Cội nguồn văn hóa Việt là dòng máu Lạc Hồng cuộn chảy trong tim mỗi người dân.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      </motion.section>
    </div>
  );
}
