import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { GraduationCap, Phone, MapPin, Clock } from "lucide-react";
import Countdown from "./Countdown";
import ShareButtons from "./ShareButtons";

export default function Letter() {
  const [guestName, setGuestName] = useState<string | null>(null);
  const [photoUrl, setPhotoUrl] = useState("https://lh3.googleusercontent.com/d/18CJQRHtRNHn0f_ziSFzJFknFXEU6qtBC");
  const [attempt, setAttempt] = useState(0);

  const handleImageError = () => {
    if (attempt === 0) {
      // Alternate Google Drive direct format
      setPhotoUrl("https://drive.google.com/uc?export=view&id=18CJQRHtRNHn0f_ziSFzJFknFXEU6qtBC");
      setAttempt(1);
    } else if (attempt === 1) {
      setPhotoUrl("/assets/nhi.jpg");
      setAttempt(2);
    } else if (attempt === 2) {
      setPhotoUrl("/nhi.jpg");
      setAttempt(3);
    } else if (attempt === 3) {
      // Elegant high-quality portrait fallback
      setPhotoUrl("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800");
      setAttempt(4);
    }
  };

  useEffect(() => {
    // Extract name query parameter
    const params = new URLSearchParams(window.location.search);
    const name = params.get("name");
    if (name) {
      setGuestName(name);
    }
  }, []);

  return (
    <motion.div
      id="letter-body"
      initial={{ opacity: 0, scale: 0.95, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 80, damping: 20 }}
      whileHover={{ y: -4, rotateX: 1, scale: 1.005 }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      className="relative w-full max-w-2xl mx-auto p-4 sm:p-8 paper-texture rounded-xl border border-white/50 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden transition-all duration-700"
    >
      {/* Subtle background filigree grid */}
      <div className="absolute inset-0 gold-grid opacity-15 pointer-events-none" />

      {/* Royal blue vector floral scrolls in corners */}
      <div className="absolute -top-16 -left-16 w-32 h-32 opacity-15 pointer-events-none select-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="#1C2D42" strokeWidth="1.5">
          <path d="M10,90 Q40,40 90,10 M30,80 Q50,60 70,30 M50,90 Q70,70 80,50" />
        </svg>
      </div>
      <div className="absolute -top-16 -right-16 w-32 h-32 opacity-15 pointer-events-none select-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="#1C2D42" strokeWidth="1.5" className="transform scale-x-[-1]">
          <path d="M10,90 Q40,40 90,10 M30,80 Q50,60 70,30 M50,90 Q70,70 80,50" />
        </svg>
      </div>

      {/* Double Gold Gilded Border lines */}
      <div className="absolute inset-2 border border-gold-500/25 pointer-events-none rounded-lg" />
      <div className="absolute inset-3 border border-gold-500/10 pointer-events-none rounded-lg" />

      {/* Immersive Corner Accents (Mockup style) */}
      <div className="absolute top-6 left-6 w-12 h-12 opacity-30 border-t-2 border-l-2 border-[#87CEFA] pointer-events-none rounded-tl-sm" />
      <div className="absolute top-6 right-6 w-12 h-12 opacity-30 border-t-2 border-r-2 border-[#87CEFA] pointer-events-none rounded-tr-sm" />
      <div className="absolute bottom-6 left-6 w-12 h-12 opacity-30 border-b-2 border-l-2 border-[#87CEFA] pointer-events-none rounded-bl-sm" />
      <div className="absolute bottom-6 right-6 w-12 h-12 opacity-30 border-b-2 border-r-2 border-[#87CEFA] pointer-events-none rounded-br-sm" />

      {/* Gilded inner inset container */}
      <div className="absolute inset-4 border border-[#E6C88A]/40 pointer-events-none rounded-md" />

      <div className="relative flex flex-col items-center text-center px-2 py-6 z-10">
        {/* Academic cap crest */}
        <div className="w-12 h-12 rounded-full border border-gold-500/30 flex items-center justify-center bg-[#FFFDF8] dark:bg-[#0E1621] shadow-md shadow-gold-500/5 mb-6">
          <GraduationCap className="w-5 h-5 text-gold-600" />
        </div>

        {/* Dynamic Guest Greeting */}
        {guestName && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-4 px-5 py-2 rounded-full bg-gold-500/5 border border-gold-500/20"
          >
            <p className="font-serif text-sm sm:text-base font-semibold tracking-widest text-gold-700 uppercase">
              Thân gửi {guestName}
            </p>
          </motion.div>
        )}

        <p className="font-serif text-sm sm:text-base md:text-lg italic tracking-[0.15em] text-slate-500 dark:text-gold-500/80 mb-3">
          Trân trọng kính mời bạn đến chung vui Lễ Tốt Nghiệp của
        </p>

        <h1 className="font-accent text-6xl sm:text-7xl md:text-8xl font-bold tracking-normal text-slate-800 dark:text-gold-100 mt-4 mb-4 capitalize">
          Nguyễn Thị Lan Nhi
        </h1>

        <p className="font-serif text-sm sm:text-base tracking-[0.3em] uppercase text-gold-600 font-semibold mb-6">
          LỄ TỐT NGHIỆP
        </p>

        <div className="w-32 h-[1.5px] bg-gold-500/40 mb-6" />

        {/* Portrait Frame for Graduate Photo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1.2 }}
          whileHover={{ scale: 1.02, rotate: -0.5 }}
          className="relative w-64 sm:w-72 h-80 sm:h-[380px] my-8 rounded-2xl overflow-hidden border-2 border-gold-500/30 p-1.5 bg-[#FFFDF8]/80 dark:bg-slate-900/80 shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-10"
        >
          {/* Internal Double gilded thin border inside the frame */}
          <div className="absolute inset-2.5 border border-gold-500/20 pointer-events-none rounded-xl z-20" />
          
          <img
            src={photoUrl}
            alt="Nguyễn Thị Lan Nhi"
            onError={handleImageError}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-xl transition-all duration-700 select-none pointer-events-none"
          />

          {/* Elegant gold caption banner at the bottom */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-md border border-gold-500/30 bg-[#FFFDF8]/95 dark:bg-[#0E1621]/95 shadow-md z-30 min-w-[160px]">
            <p className="font-serif text-xs sm:text-sm font-semibold tracking-widest text-gold-700 uppercase text-center">
              Nguyễn Thị Lan Nhi
            </p>
          </div>
        </motion.div>

        <p className="font-serif text-base sm:text-lg md:text-xl text-slate-700 dark:text-slate-200 max-w-lg leading-relaxed mb-8 font-light italic">
          "Hãy cùng chia sẻ khoảnh khắc vinh quang đáng nhớ này, đánh dấu những năm tháng nỗ lực học tập, rèn luyện và trưởng thành."
        </p>

        {/* Invitation Specific Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-lg mb-8 text-left">
          {/* Card 1: Time & Date */}
          <div className="glass-card p-5 rounded-xl border border-gold-500/15 flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-gold-500/10 text-gold-600 shrink-0">
              <Clock className="w-4.5 h-4.5" />
            </div>
            <div>
              <p className="font-sans text-xs tracking-widest uppercase text-slate-400 font-semibold mb-1">
                Thời Gian
              </p>
              <p className="font-sans text-base sm:text-lg font-bold text-slate-800 dark:text-gold-100">
                Thứ 3, 21/07/2026
              </p>
              <p className="font-sans text-sm sm:text-base font-medium text-slate-600 dark:text-slate-400 mt-1">
                10:00 AM (Giờ Việt Nam)
              </p>
            </div>
          </div>

          {/* Card 2: Location */}
          <div className="glass-card p-5 rounded-xl border border-gold-500/15 flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-gold-500/10 text-gold-600 shrink-0">
              <MapPin className="w-4.5 h-4.5" />
            </div>
            <div>
              <p className="font-sans text-xs tracking-widest uppercase text-slate-400 font-semibold mb-1">
                Địa Điểm
              </p>
              <p className="font-sans text-base sm:text-lg font-bold text-slate-800 dark:text-gold-100">
                Trường ĐH KHXH&NV
              </p>
              <p className="font-sans text-sm sm:text-base font-medium text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                10-12 Đinh Tiên Hoàng, P.Sài Gòn
              </p>
            </div>
          </div>
        </div>

        {/* Live Countdown Clock */}
        <Countdown />

        {/* Share buttons */}
        <ShareButtons />

        <div className="w-24 h-[1.5px] bg-gold-500/20 mt-10 mb-6" />

        <p className="font-serif text-sm sm:text-base italic text-slate-500 dark:text-slate-400 tracking-wide text-center max-w-md">
          "Sự hiện diện của bạn là niềm vinh hạnh lớn đối với mình."
        </p>

        {/* Organizer phone contact */}
        <div className="mt-4 flex items-center gap-1.5 text-slate-400 dark:text-gold-500/40 text-xs sm:text-sm font-sans tracking-widest">
          <Phone className="w-3.5 h-3.5 text-gold-600" />
          <span>RSVP / LIÊN HỆ: 0398751740</span>
        </div>
      </div>
    </motion.div>
  );
}
