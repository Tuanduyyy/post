import { motion } from "motion/react";
import { Map, MapPin, Compass, ExternalLink } from "lucide-react";
import { audio } from "../utils/audio";

export default function LocationCard() {
  const mapCenterCoords = "Trường ĐH KHXH&NV, 10-12 Đinh Tiên Hoàng";
  const directionUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Trường ĐH KHXH&NV 10-12 Đinh Tiên Hoàng"
  )}`;

  const handleHover = () => {
    audio.playHover();
  };

  const handleClick = () => {
    audio.playClick();
  };

  return (
    <div id="location-section" className="w-full max-w-xl mx-auto py-12 px-4">
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-gold-500/20 relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 gold-grid opacity-10 pointer-events-none" />

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-full border border-sky-400/20 bg-sky-400/5 flex items-center justify-center mx-auto mb-3">
            <Map className="w-5 h-5 text-sky-500 animate-pulse" />
          </div>
          <h3 className="font-sans text-2xl text-slate-800 dark:text-sky-100 tracking-wide font-bold">
            Địa Điểm Tổ Chức
          </h3>
          <p className="font-sans text-sm sm:text-base font-semibold text-slate-700 dark:text-sky-400/90 mt-1">
            Trường ĐH KHXH&NV, 10-12 Đinh Tiên Hoàng, P.Sài Gòn
          </p>
        </div>

        {/* Vector Architectural Blueprint Map */}
        <div className="relative w-full h-56 rounded-2xl border border-gold-500/20 overflow-hidden bg-slate-900 shadow-inner flex items-center justify-center">
          {/* Moving Blueprint grid lines */}
          <div className="absolute inset-0 gold-grid opacity-25" />
          
          {/* Stylized geometric blueprint street outlines */}
          <svg className="absolute inset-0 w-full h-full opacity-40 stroke-sky-400" viewBox="0 0 400 200" fill="none">
            <path d="M-20,40 L420,40 M-20,160 L420,160" strokeWidth="1" />
            <path d="M80,-20 L80,220 M320,-20 L320,220" strokeWidth="1" />
            {/* Roundabout circular ring */}
            <circle cx="200" cy="100" r="45" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="200" cy="100" r="15" strokeWidth="1" />
            {/* Access paths */}
            <line x1="200" y1="-20" x2="200" y2="220" strokeWidth="1" />
            <line x1="-20" y1="100" x2="420" y2="100" strokeWidth="1" />
          </svg>

          {/* Compass grid layout details */}
          <div className="absolute top-3 right-3 text-sky-300/80 font-mono text-[8px] flex flex-col items-end">
            <span>TỌA ĐỘ: 10.7850° N, 106.7025° E</span>
            <span>ĐỘ CAO: 19M MSL</span>
          </div>

          <div className="absolute bottom-3 left-3 text-sky-300/80 font-mono text-[8px] flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 animate-spin-slow text-sky-400" />
            <span>HỆ THỐNG ĐỊNH VỊ BẢN ĐỒ</span>
          </div>

          {/* Centered pulsing blue pin */}
          <div className="relative flex items-center justify-center z-10">
            {/* Pulsing ring */}
            <div className="absolute w-12 h-12 rounded-full border border-sky-400/30 animate-ping" />
            <div className="absolute w-20 h-20 rounded-full border border-sky-400/10 animate-pulse" />

            {/* Core Pin Card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="px-3.5 py-1.5 rounded-xl border border-sky-300 bg-white dark:bg-[#0D1621] text-sky-600 shadow-xl flex items-center gap-1.5"
            >
              <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
              <span className="font-sans text-[11px] font-bold tracking-wide">ĐH KHXH&NV</span>
            </motion.div>
          </div>
        </div>

        {/* Directions button */}
        <div className="mt-6 flex justify-center">
          <motion.a
            href={directionUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={handleHover}
            onClick={handleClick}
            whileHover={{ scale: 1.05, boxShadow: "0 5px 15px rgba(56,189,248,0.3)" }}
            whileTap={{ scale: 0.96 }}
            className="px-6 py-3 rounded-full border border-sky-300 bg-linear-to-r from-sky-400 to-blue-500 text-white font-sans text-xs font-bold tracking-widest uppercase cursor-pointer flex items-center gap-2 shadow-md"
          >
            Xem Bản Đồ Chỉ Đường <ExternalLink className="w-3.5 h-3.5" />
          </motion.a>
        </div>
      </div>
    </div>
  );
}
