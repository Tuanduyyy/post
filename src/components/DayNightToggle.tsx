import { motion } from "motion/react";
import { Sun, Moon } from "lucide-react";
import { audio } from "../utils/audio";

interface DayNightToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export default function DayNightToggle({ isDark, onToggle }: DayNightToggleProps) {
  const handleClick = () => {
    audio.playClick();
    onToggle();
  };

  const handleHover = () => {
    audio.playHover();
  };

  return (
    <div id="day-night-toggle-container" className="fixed top-4 right-4 sm:top-10 sm:right-10 z-50 flex items-center gap-2">
      <motion.button
        id="day-night-toggle"
        whileHover={{ scale: 1.08, boxShadow: "0 0 15px rgba(230,200,138,0.4)" }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={handleHover}
        onClick={handleClick}
        className="relative flex items-center justify-between p-1.5 rounded-full glass-card border border-gold-500/30 cursor-pointer w-16 h-9 overflow-hidden transition-all duration-300"
        aria-label="Toggle Day and Night mode"
      >
        {/* Toggle Slide slider */}
        <motion.div
          animate={{ x: isDark ? 28 : 0 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className="absolute top-[3px] left-[3px] w-7 h-7 rounded-full bg-linear-to-r from-gold-500 via-gold-600 to-gold-700 shadow-md flex items-center justify-center border border-gold-100/40 z-10"
        >
          {isDark ? (
            <Moon className="w-3.5 h-3.5 text-luxury-blue-950 stroke-[2.5]" />
          ) : (
            <Sun className="w-3.5 h-3.5 text-luxury-blue-50 stroke-[2.5]" />
          )}
        </motion.div>

        {/* Ambient background icons */}
        <div className="flex justify-between w-full px-2 pointer-events-none select-none">
          <Sun className="w-4 h-4 text-amber-500/80" />
          <Moon className="w-4 h-4 text-slate-400/80" />
        </div>
      </motion.button>
    </div>
  );
}
