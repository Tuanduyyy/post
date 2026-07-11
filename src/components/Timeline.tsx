import { motion } from "motion/react";
import { BookOpen, Trophy, Compass, Award } from "lucide-react";
import { Milestone } from "../types";
import { audio } from "../utils/audio";

export default function Timeline() {
  const milestones: Milestone[] = [
    {
      id: "1",
      year: "2018 - 2021",
      title: "Học tập & Tốt nghiệp THPT",
      description: "Đạt thành tích học tập xuất sắc thời học sinh, tạo nền tảng vững chắc cho hành trình học vấn tương lai.",
      icon: "book",
    },
    {
      id: "2",
      year: "2021 - 2023",
      title: "Bước vào Đại học & Phát triển",
      description: "Trở thành sinh viên Trường ĐH KHXH&NV, tích lũy kiến thức chuyên môn và liên tục đạt danh hiệu học tập xuất sắc.",
      icon: "trophy",
    },
    {
      id: "3",
      year: "2023 - 2025",
      title: "Nghiên cứu & Hoạt động ngoại khóa",
      description: "Tham gia các dự án nghiên cứu khoa học, đạt các giải thưởng học thuật và tích cực tham gia các phong trào sinh viên.",
      icon: "compass",
    },
    {
      id: "4",
      year: "2026",
      title: "Tốt nghiệp Xuất sắc",
      description: "Hoàn thành chặng đường cử nhân với tấm bằng loại Giỏi/Xuất sắc, sẵn sàng bước vào tương lai tươi sáng và đầy hoài bão.",
      icon: "award",
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "book":
        return <BookOpen className="w-4 h-4" />;
      case "trophy":
        return <Trophy className="w-4 h-4" />;
      case "compass":
        return <Compass className="w-4 h-4" />;
      case "award":
        return <Award className="w-4 h-4 animate-bounce" />;
      default:
        return <Award className="w-4 h-4" />;
    }
  };

  const handleHover = () => {
    audio.playHover();
  };

  return (
    <div id="journey-timeline" className="w-full max-w-2xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h3 className="font-serif text-3xl text-slate-800 dark:text-gold-100 tracking-wide font-medium">
          Hành Trình Học Tập
        </h3>
        <p className="font-serif text-xs italic text-slate-500 dark:text-gold-500/70 mt-2">
          Nhìn lại những cột mốc nỗ lực và trưởng thành của Nguyễn Thị Lan Nhi
        </p>
        <div className="w-12 h-[1px] bg-gold-500/30 mx-auto mt-4" />
      </div>

      <div className="relative border-l border-gold-500/20 ml-4 md:ml-32 pl-6 md:pl-8 space-y-12">
        {milestones.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="relative"
            onMouseEnter={handleHover}
          >
            {/* Timeline Year label Left on Desktop */}
            <div className="hidden md:block absolute right-full mr-8 top-1 text-right w-24">
              <span className="font-serif text-xs text-gold-600 font-semibold tracking-widest block">
                {item.year}
              </span>
            </div>

            {/* Pulsing Timeline Center node */}
            <span className="absolute -left-[35px] md:-left-[43px] top-0.5 w-6 h-6 rounded-full bg-[#FFFDF8] dark:bg-[#0E1621] border border-gold-500 flex items-center justify-center text-gold-600 shadow-md">
              {getIcon(item.icon)}
            </span>

            {/* Mobile Year label */}
            <span className="md:hidden block font-serif text-xs text-gold-600 font-semibold tracking-widest mb-1">
              {item.year}
            </span>

            <div className="glass-card p-5 rounded-2xl border border-gold-500/15 shadow-sm hover:shadow-md transition-shadow">
              <h4 className="font-serif text-base font-bold text-slate-800 dark:text-gold-100">
                {item.title}
              </h4>
              <p className="font-serif text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
