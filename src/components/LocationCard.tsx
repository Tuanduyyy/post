import { motion } from "motion/react";
import { Map, MapPin, Compass, ExternalLink } from "lucide-react";
import { audio } from "../utils/audio";

export default function LocationCard() {
  const mapCenterCoords = "Ho Chi Minh City University, Vietnam";
  const directionUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Ho Chi Minh City University"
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
          <div className="w-12 h-12 rounded-full border border-gold-500/20 bg-gold-500/5 flex items-center justify-center mx-auto mb-3">
            <Map className="w-5 h-5 text-gold-600 animate-pulse" />
          </div>
          <h3 className="font-serif text-2xl text-slate-800 dark:text-gold-100 tracking-wide font-medium">
            Ceremony Venue
          </h3>
          <p className="font-serif text-xs italic text-slate-500 dark:text-gold-500/70 mt-1">
            Ho Chi Minh City University, Vietnam
          </p>
        </div>

        {/* Vector Architectural Blueprint Map */}
        <div className="relative w-full h-56 rounded-2xl border border-gold-500/20 overflow-hidden bg-slate-900 shadow-inner flex items-center justify-center">
          {/* Moving Blueprint grid lines */}
          <div className="absolute inset-0 gold-grid opacity-25" />
          
          {/* Stylized geometric blueprint street outlines */}
          <svg className="absolute inset-0 w-full h-full opacity-30 stroke-gold-500" viewBox="0 0 400 200" fill="none">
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
          <div className="absolute top-3 right-3 text-gold-600/60 font-mono text-[8px] flex flex-col items-end">
            <span>GRID LOC: 10.7626° N, 106.6823° E</span>
            <span>ALTITUDE: 19M MSL</span>
          </div>

          <div className="absolute bottom-3 left-3 text-gold-600/60 font-mono text-[8px] flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 animate-spin-slow text-gold-600" />
            <span>NAVIGATION MATRIX SYSTEM</span>
          </div>

          {/* Centered pulsing gold pin */}
          <div className="relative flex items-center justify-center z-10">
            {/* Pulsing ring */}
            <div className="absolute w-12 h-12 rounded-full border border-gold-500/30 animate-ping" />
            <div className="absolute w-20 h-20 rounded-full border border-gold-500/10 animate-pulse" />

            {/* Core Pin Card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="px-3.5 py-1.5 rounded-xl border border-gold-500 bg-[#FFFDF8] dark:bg-[#0E1621] text-gold-600 shadow-xl flex items-center gap-1.5"
            >
              <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
              <span className="font-serif text-[11px] font-bold tracking-wide">HCMC UNIVERSITY</span>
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
            whileHover={{ scale: 1.05, boxShadow: "0 5px 15px rgba(230,200,138,0.25)" }}
            whileTap={{ scale: 0.96 }}
            className="px-6 py-3 rounded-full border border-gold-500 bg-linear-to-r from-gold-500 via-gold-600 to-gold-700 text-neutral-950 font-serif text-xs font-semibold tracking-widest uppercase cursor-pointer flex items-center gap-2 shadow-md"
          >
            Get Live Directions <ExternalLink className="w-3.5 h-3.5" />
          </motion.a>
        </div>
      </div>
    </div>
  );
}
