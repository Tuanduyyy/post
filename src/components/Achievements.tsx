import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, ShieldAlert, CheckCircle, GraduationCap, Star, BookCheck } from "lucide-react";
import { audio } from "../utils/audio";
import { Achievement } from "../types";

export default function Achievements() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const stats = [
    { label: "Điểm Tích Lũy GPA", value: "3.92", suffix: " / 4.0", desc: "Hạng Tốt Nghiệp Xuất Sắc" },
    { label: "Dự Án Hoàn Thành", value: "8", suffix: "+", desc: "Đề án chiến lược & nghiên cứu khoa học" },
    { label: "Giải Thưởng Học Thuật", value: "5", suffix: "", desc: "Học bổng vinh danh học thuật xuất sắc" },
  ];

  const badges: Achievement[] = [
    {
      id: "b1",
      title: "Huy Chương Thủ Khoa Tốt Nghiệp",
      description: "Danh hiệu học thuật cao quý nhất dành cho sinh viên tốt nghiệp thủ khoa với điểm tích lũy tuyệt đối và thành tích nghiên cứu khoa học vượt bậc.",
      date: "Tháng 07, 2026",
      category: "award",
    },
    {
      id: "b2",
      title: "Vô Địch Cúp Chiến Lược Doanh Nghiệp",
      description: "Giải Nhất cuộc thi giải quyết tình huống kinh doanh và tư vấn chiến lược cho các doanh nghiệp lớn do trường tổ chức.",
      date: "Tháng 10, 2024",
      category: "degree",
    },
    {
      id: "b3",
      title: "Học Bổng Khuyến Khích Học Tập",
      description: "Đạt học bổng khuyến khích học tập xuất sắc của Hiệu trưởng trong suốt 7 học kỳ liên tiếp nhờ thành tích học tập xuất chúng.",
      date: "2021 - 2025",
      category: "leadership",
    },
  ];

  const handleHover = () => {
    audio.playHover();
  };

  const handleBadgeClick = (id: string) => {
    audio.playClick();
    if (activeId === id) {
      setActiveId(null);
    } else {
      audio.playSuccess();
      setActiveId(id);
    }
  };

  return (
    <div id="achievements-section" className="w-full max-w-3xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h3 className="font-serif text-3xl text-slate-800 dark:text-gold-100 tracking-wide font-medium">
          Bảng Vàng Danh Hiệu & Thành Tích
        </h3>
        <p className="font-serif text-xs italic text-slate-500 dark:text-gold-500/70 mt-2">
          Ghi nhận những nỗ lực vượt bậc, tinh thần cống hiến và xuất sắc trong hành trình học tập
        </p>
        <div className="w-12 h-[1px] bg-gold-500/30 mx-auto mt-4" />
      </div>

      {/* Grid of Key Animated Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            onMouseEnter={handleHover}
            className="glass-card p-6 rounded-2xl border border-gold-500/15 text-center relative overflow-hidden flex flex-col justify-center items-center h-44 shadow-sm"
          >
            <div className="absolute inset-0 gold-grid opacity-10 pointer-events-none" />
            <span className="text-[10px] font-sans tracking-widest uppercase text-slate-400 font-semibold mb-2">
              {stat.label}
            </span>
            <div className="flex items-baseline justify-center text-slate-800 dark:text-gold-100 mb-2">
              <span className="font-serif text-4xl font-bold tracking-tight gold-text">
                {stat.value}
              </span>
              <span className="font-serif text-lg font-medium opacity-80">
                {stat.suffix}
              </span>
            </div>
            <p className="font-serif text-xs text-slate-500 italic">
              {stat.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Badges and Medallions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {badges.map((b) => (
          <motion.div
            key={b.id}
            whileHover={{ scale: 1.04, y: -4 }}
            onClick={() => handleBadgeClick(b.id)}
            onMouseEnter={handleHover}
            className={`glass-card p-6 rounded-2xl border cursor-pointer relative overflow-hidden transition-all duration-300 flex flex-col items-center text-center ${
              activeId === b.id
                ? "border-gold-500 shadow-xl shadow-gold-500/10 bg-gold-500/5"
                : "border-gold-500/10 shadow-sm"
            }`}
          >
            <div className="absolute inset-0 gold-grid opacity-5 pointer-events-none" />
            
            {/* Shimmer overlay effect */}
            <div className="shimmer-effect absolute inset-0 opacity-10 pointer-events-none" />

            {/* Medallion shape */}
            <div className="w-14 h-14 rounded-full border-2 border-gold-500/30 bg-radial from-gold-100/10 via-transparent to-transparent flex items-center justify-center mb-4 relative shadow-inner">
              <div className="absolute inset-1 rounded-full border border-gold-500/15 animate-pulse" />
              {b.category === "award" ? (
                <Award className="w-6 h-6 text-gold-600 animate-pulse" />
              ) : b.category === "degree" ? (
                <GraduationCap className="w-6 h-6 text-gold-600" />
              ) : (
                <Star className="w-6 h-6 text-gold-600" />
              )}
            </div>

            <h4 className="font-serif text-sm font-bold text-slate-800 dark:text-gold-100 mb-1">
              {b.title}
            </h4>
            <span className="font-serif text-[10px] tracking-wider text-gold-600 uppercase mb-3">
              {b.date}
            </span>

            {/* Expandable Descriptions */}
            <AnimatePresence>
              {activeId === b.id && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="font-serif text-xs text-slate-500 leading-relaxed mt-2 pointer-events-none"
                >
                  {b.description}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
