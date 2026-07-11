import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";
import { audio } from "../utils/audio";

interface CinematicLoaderProps {
  onComplete: () => void;
}

export default function CinematicLoader({ onComplete }: CinematicLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Preparing Your Invitation");
  const [isDone, setIsDone] = useState(false);
  const [isEntering, setIsEntering] = useState(false);

  // Cycle elegant loading subtitles
  useEffect(() => {
    const textIntervals = [
      { prg: 25, txt: "Polishing Golden Filigrees" },
      { prg: 50, txt: "Weaving Blue Silk Ribbons" },
      { prg: 75, txt: "Tuning Emotional Piano Scales" },
      { prg: 92, txt: "Securing Royal Wax Seal" },
      { prg: 100, txt: "Your Invitation is Ready" },
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDone(true);
          return 100;
        }

        const next = prev + Math.floor(Math.random() * 8) + 2;
        const currentTarget = Math.min(next, 100);

        // Find matches for loading text
        const matched = textIntervals.find((t) => currentTarget >= t.prg - 5 && currentTarget <= t.prg + 5);
        if (matched) {
          setLoadingText(matched.txt);
        }

        return currentTarget;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  const handleEnter = () => {
    try {
      audio.playClick();
    } catch (err) {
      console.warn("Audio playClick failed:", err);
    }

    try {
      // Warm up and initialize audio engine under explicit user gesture
      audio.init();
      audio.startBackgroundMusic();
    } catch (err) {
      console.warn("Audio init or background music start failed:", err);
    }
    
    setIsEntering(true);
    setTimeout(() => {
      onComplete();
    }, 1200); // Allow time for white bloom flash
  };

  const handleHover = () => {
    audio.playHover();
  };

  return (
    <motion.div
      id="cinematic-loader"
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-neutral-950 flex flex-col items-center justify-center overflow-hidden"
    >
        {/* Soft floating background bokeh light */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              x: [0, 40, 0],
              y: [0, -40, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-luxury-blue-900/25 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              x: [0, -50, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-gold-700/15 blur-3xl"
          />
        </div>

        {/* Outer glowing border rim */}
        <div className="absolute inset-8 border border-gold-500/10 pointer-events-none rounded-lg" />
        <div className="absolute inset-10 border border-gold-500/5 pointer-events-none rounded-lg" />

        <div className="relative flex flex-col items-center max-w-sm px-6 text-center z-10">
          {/* Top Logo Icon */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            className="mb-8"
          >
            <div className="w-16 h-16 rounded-full border border-gold-500/30 flex items-center justify-center shadow-lg shadow-gold-500/5 relative bg-neutral-900">
              <Sparkles className="w-6 h-6 text-gold-500 animate-pulse" />
              <div className="absolute inset-0 rounded-full border border-gold-500/10 animate-ping" />
            </div>
          </motion.div>

          {/* Loader circle & Percentage */}
          <div className="relative w-36 h-36 flex items-center justify-center mb-8">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background ring */}
              <circle
                cx="50"
                cy="50"
                r="40"
                className="stroke-neutral-800 fill-none"
                strokeWidth="1.5"
              />
              {/* Progress ring */}
              <motion.circle
                cx="50"
                cy="50"
                r="40"
                className="stroke-gold-500 fill-none"
                strokeWidth="1.5"
                strokeDasharray="251.2"
                strokeDashoffset={251.2 - (251.2 * progress) / 100}
                style={{ strokeLinecap: "round" }}
                transition={{ ease: "easeInOut" }}
              />
            </svg>
            
            <div className="absolute flex flex-col items-center">
              <motion.span
                className="text-3xl font-serif tracking-widest text-gold-500"
                animate={{ scale: isDone ? [1, 1.05, 1] : 1 }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                {progress}%
              </motion.span>
              <span className="text-[9px] font-sans tracking-widest uppercase text-neutral-500 mt-1">
                unveiling
              </span>
            </div>
          </div>

          {/* Progress Descriptions */}
          <AnimatePresence mode="wait">
            <motion.p
              key={loadingText}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-sm font-serif italic text-gold-100 tracking-wider h-6"
            >
              {loadingText}
            </motion.p>
          </AnimatePresence>

          {/* Loading line bar */}
          <div className="w-48 h-[1px] bg-neutral-800 rounded-full mt-4 overflow-hidden relative">
            <div
              className="h-full bg-linear-to-r from-gold-500 to-gold-600 transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Subtitle brand */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 1, duration: 2 }}
            className="mt-12 text-[10px] font-sans tracking-widest uppercase text-neutral-400"
          >
            LAN NHI’S ACADEMIC MILESTONE • 2026
          </motion.div>

          {/* ENTER Trigger */}
          <AnimatePresence>
            {isDone && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 120 }}
                className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center z-20 px-6"
              >
                <h2 className="text-2xl font-serif text-gold-100 mb-2 tracking-wide">
                  The Ceremony Awaits
                </h2>
                <p className="text-xs text-neutral-400 mb-6 max-w-xs">
                  For the full experience, please enable your device audio.
                </p>
                <motion.button
                  id="loader-enter-btn"
                  onClick={handleEnter}
                  onMouseEnter={handleHover}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-3.5 rounded-full border border-gold-500/40 bg-neutral-900 text-gold-500 font-serif text-sm tracking-widest uppercase cursor-pointer hover:bg-gold-500 hover:text-neutral-950 transition-all duration-300 shadow-lg shadow-gold-500/10 hover:shadow-gold-500/30"
                >
                  Enter Invitation
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Smooth White Bloom Flash Entrance Transition */}
        <AnimatePresence>
          {isEntering && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
              className="absolute inset-0 bg-white z-50 mix-blend-screen flex items-center justify-center"
            >
              <div className="w-full h-full bg-radial from-white via-white/80 to-transparent blur-xl" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
  );
}
