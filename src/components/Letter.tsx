import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { GraduationCap, Phone, MapPin, Clock } from "lucide-react";
import Countdown from "./Countdown";
import CalendarButtons from "./CalendarButtons";
import ShareButtons from "./ShareButtons";

export default function Letter() {
  const [guestName, setGuestName] = useState<string | null>(null);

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
            className="mb-3 px-4 py-1.5 rounded-full bg-gold-500/5 border border-gold-500/20"
          >
            <p className="font-serif text-xs font-semibold tracking-widest text-gold-700 uppercase">
              Dear {guestName}
            </p>
          </motion.div>
        )}

        <p className="font-serif text-xs sm:text-sm italic tracking-[0.15em] text-slate-500 dark:text-gold-500/80 mb-2">
          You are warmly invited to celebrate
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-[0.1em] text-slate-800 dark:text-gold-100 uppercase mt-2 mb-3">
          Lan Nhi
        </h1>

        <p className="font-serif text-xs tracking-[0.3em] uppercase text-gold-600 font-semibold mb-6">
          Graduation Celebration
        </p>

        <div className="w-24 h-[1px] bg-gold-500/40 mb-6" />

        <p className="font-serif text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-md leading-relaxed mb-8 font-light italic">
          "Join us in celebrating this unforgettable academic milestone, honoring years of dedication, growth, and achievements."
        </p>

        {/* Invitation Specific Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-lg mb-8 text-left">
          {/* Card 1: Time & Date */}
          <div className="glass-card p-4 rounded-xl border border-gold-500/15 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-gold-500/10 text-gold-600 shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="font-sans text-[10px] tracking-widest uppercase text-slate-400 font-semibold mb-1">
                When
              </p>
              <p className="font-serif text-sm font-bold text-slate-800 dark:text-gold-100">
                Sunday, July 19, 2026
              </p>
              <p className="font-serif text-xs text-slate-500 mt-0.5">
                08:00 AM (ICT)
              </p>
            </div>
          </div>

          {/* Card 2: Location */}
          <div className="glass-card p-4 rounded-xl border border-gold-500/15 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-gold-500/10 text-gold-600 shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="font-sans text-[10px] tracking-widest uppercase text-slate-400 font-semibold mb-1">
                Where
              </p>
              <p className="font-serif text-sm font-bold text-slate-800 dark:text-gold-100">
                Ho Chi Minh City University
              </p>
              <p className="font-serif text-xs text-slate-500 mt-0.5">
                Ho Chi Minh City, Vietnam
              </p>
            </div>
          </div>
        </div>

        {/* Live Countdown Clock */}
        <Countdown />

        {/* Add To Calendar */}
        <CalendarButtons />

        {/* Share buttons */}
        <ShareButtons />

        <div className="w-20 h-[1px] bg-gold-500/20 mt-10 mb-6" />

        <p className="font-serif text-xs italic text-slate-400 dark:text-slate-500 tracking-wide">
          "We look forward to celebrating this special day with you."
        </p>

        {/* Organizer phone contact */}
        <div className="mt-4 flex items-center gap-1.5 text-slate-400 dark:text-gold-500/40 text-[10px] font-sans tracking-widest">
          <Phone className="w-3 h-3 text-gold-600" />
          <span>R.S.V.P: 0398751740</span>
        </div>
      </div>
    </motion.div>
  );
}
