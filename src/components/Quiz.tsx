import { motion } from "motion/react";
import { quizData } from "../data/quiz";
import { useState } from "react";
import { CheckCircle, XCircle, RotateCcw, Trophy } from "lucide-react";
import { cn } from "../lib/utils";

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleAnswer = (option: string) => {
    if (selectedOption) return;
    setSelectedOption(option);
    if (option === quizData[currentQuestion].answer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < quizData.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
  };

  const question = quizData[currentQuestion];

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-black tracking-tighter text-brand-accent uppercase">TRẮC NGHIÊM DI SẢN</h1>
        <p className="text-slate-400 font-medium text-lg leading-relaxed italic">Thử thách kiến thức của bạn về lịch sử, địa lý và văn hóa Việt Nam.</p>
        
        {/* Progress Bar */}
        <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/5 p-0.5">
          <motion.div 
            className="h-full bg-gradient-to-r from-brand-red to-brand-accent rounded-full shadow-[0_0_10px_rgba(234,179,8,0.5)]"
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestion + 1) / quizData.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="glass rounded-[48px] p-8 lg:p-14 relative overflow-hidden">
        {!showResult ? (
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-10 relative z-10"
          >
            <div className="flex items-center justify-between">
              <span className="px-4 py-1.5 bg-white/5 text-brand-accent rounded-full text-xs font-black uppercase tracking-widest border border-white/10">
                Câu hỏi {currentQuestion + 1} / {quizData.length}
              </span>
            </div>
            
            <h2 className="text-3xl font-black text-white tracking-tight leading-tight uppercase underline decoration-brand-accent/30 decoration-4 underline-offset-8">
              {question.question}
            </h2>

            <div className="grid gap-4">
              {question.options.map((option, idx) => {
                const isSelected = selectedOption === option;
                const isCorrect = option === question.answer;
                
                let modeStyles = "glass border-white/5 hover:border-brand-accent/50 hover:bg-white/[0.08]";
                let icon = null;

                if (selectedOption) {
                  if (isCorrect) {
                    modeStyles = "bg-green-500/20 border-green-500 text-green-400";
                    icon = <CheckCircle size={24} />;
                  } else if (isSelected) {
                    modeStyles = "bg-brand-red/20 border-brand-red text-brand-red";
                    icon = <XCircle size={24} />;
                  } else {
                    modeStyles = "glass border-white/5 opacity-50";
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option)}
                    disabled={!!selectedOption}
                    className={cn(
                      "w-full text-left p-6 rounded-3xl transition-all font-bold text-lg border-2 flex items-center justify-between group",
                      modeStyles
                    )}
                  >
                    <span className="flex items-center gap-4">
                      <span className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-slate-500 group-hover:text-brand-accent transition-colors">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      {option}
                    </span>
                    {icon}
                  </button>
                );
              })}
            </div>

            <div className="text-center text-[10px] uppercase font-black text-white/20 tracking-[0.4em]">
              Nhấn để chọn đáp án đúng
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-10 py-10 relative z-10"
          >
            <div className="relative inline-block">
              <Trophy size={120} className="text-brand-accent mx-auto" strokeWidth={1} />
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 0.5 }}
                className="absolute inset-0 bg-brand-accent/20 blur-3xl rounded-full" 
              />
            </div>
            
            <div>
              <h2 className="text-5xl font-black text-white mb-2 tracking-tighter uppercase">KẾT QUẢ KHÁM PHÁ</h2>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">Bạn đã chinh phục được thử thách!</p>
            </div>

            <div className="flex justify-center gap-4">
              <div className="glass p-10 rounded-[40px] w-48 border-brand-accent/20">
                <p className="text-6xl font-black text-brand-accent mb-2">{score}</p>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Đáp án đúng</p>
              </div>
              <div className="glass p-10 rounded-[40px] w-48 border-white/5">
                <p className="text-6xl font-black text-white mb-2">{Math.round((score / quizData.length) * 100)}%</p>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Độ chính xác</p>
              </div>
            </div>

            <button
              onClick={restartQuiz}
              className="inline-flex items-center gap-3 bg-white text-black px-12 py-5 rounded-[28px] font-black uppercase tracking-tighter hover:bg-slate-200 transition-all shadow-xl"
            >
              <RotateCcw size={22} />
              Thử Lại Ngay
            </button>
          </motion.div>
        )}
        
        {/* Decorative background logo */}
        <div className="absolute -bottom-10 -right-10 opacity-[0.03] pointer-events-none italic text-white text-[240px] font-black">
          QUIZ
        </div>
      </div>
    </div>
  );
}
