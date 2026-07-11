import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Calendar, Volume2, Moon, Sun, ArrowUp, Compass } from "lucide-react";
import { audio } from "./utils/audio";

// Modular Components
import ParticleSystem from "./components/ParticleSystem";
import DayNightToggle from "./components/DayNightToggle";
import AudioController from "./components/AudioController";
import CinematicLoader from "./components/CinematicLoader";
import Envelope from "./components/Envelope";
import Letter from "./components/Letter";
import RSVP from "./components/RSVP";
import Timeline from "./components/Timeline";
import Achievements from "./components/Achievements";
import MemoryBook from "./components/MemoryBook";
import LocationCard from "./components/LocationCard";
import WishWall from "./components/WishWall";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isOpened, setIsOpened] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showEnding, setShowEnding] = useState(false);

  // 1. Detect local time for Day vs Night automatic selection
  useEffect(() => {
    const currentHour = new Date().getHours();
    const shouldBeDark = currentHour >= 18 || currentHour < 6; // Dark between 6 PM and 6 AM
    setIsDark(shouldBeDark);
  }, []);

  // 2. Setup Cursor position tracking for interactive trails & glow
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      
      // Update Tailwind CSS custom variables on HTML document for mouse interactive highlights
      const doc = document.documentElement;
      doc.style.setProperty("--x", `${e.clientX}px`);
      doc.style.setProperty("--y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // 3. Setup Scroll Top indicator visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 4. Trigger Cinematic Ending Timer after 20 seconds of invitation being opened
  useEffect(() => {
    if (isOpened) {
      const timer = setTimeout(() => {
        setShowEnding(true);
        // Soften background music volume for ending card focus
        audio.setMute(true);
      }, 20000); // 20 seconds
      
      return () => clearTimeout(timer);
    }
  }, [isOpened]);

  const handleOpenInvitation = () => {
    setIsOpened(true);
  };

  const toggleDayNight = () => {
    setIsDark((prev) => !prev);
  };

  const handleScrollToTop = () => {
    audio.playClick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCloseEnding = () => {
    audio.playClick();
    setShowEnding(false);
    audio.setMute(false); // Restore sound levels
  };

  const handleHover = () => {
    audio.playHover();
  };

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen relative w-full overflow-x-hidden immersive-bg text-slate-700 dark:text-slate-300 transition-colors duration-1000 font-sans cursor-glow">
        
        {/* Real-time high performance Canvas Particle System overlays */}
        <ParticleSystem isOpened={isOpened} isDark={isDark} cursorPos={cursorPos} />

        {/* Immersive UI ambient glowing lights & dot grid overlay */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-white dark:bg-white/5 blur-[100px] opacity-40" />
          <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#E6C88A] dark:bg-[#E6C88A]/5 blur-[120px] opacity-30 dark:opacity-20" />
          <div className="absolute w-full h-full dot-grid opacity-60" />
        </div>

        {/* Ambient floating music console */}
        {!isLoading && <AudioController isOpened={isOpened} />}

        {/* Day / Night mode toggle dial */}
        {!isLoading && <DayNightToggle isDark={isDark} onToggle={toggleDayNight} />}

        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="w-full h-full"
            >
              <CinematicLoader onComplete={() => setIsLoading(false)} />
            </motion.div>
          ) : (
            <motion.div
              key="main-experience"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="relative w-full flex flex-col items-center"
            >
              {/* Scene 1: Floating Closed Envelope (only appears when not fully opened) */}
              <AnimatePresence>
                {!isOpened && (
                  <motion.div
                    exit={{ opacity: 0, scale: 0.9, y: -40 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="w-full flex justify-center items-center h-screen z-10"
                  >
                    <Envelope onOpenComplete={handleOpenInvitation} isDark={isDark} />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Scene 2: The Main Revealed Invitation Content Scroll sections */}
              {isOpened && (
                <motion.main
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 1.2, ease: "easeOut" }}
                  className="w-full max-w-4xl mx-auto py-12 px-4 z-20 flex flex-col gap-16"
                >
                  {/* Top Welcome Title Banner */}
                  <div className="text-center mt-6 mb-4 select-none">
                    <p className="font-serif text-[10px] tracking-widest uppercase text-gold-600/80 font-bold">
                      Honoring Lan Nhi’s Milestone
                    </p>
                    <div className="w-8 h-[1px] bg-gold-500/20 mx-auto my-3" />
                  </div>

                  {/* 2.1 The Master Letter scroll Card */}
                  <section className="relative">
                    <Letter />
                  </section>

                  {/* Split visual divider */}
                  <div className="flex items-center justify-center gap-2 text-gold-600/30">
                    <div className="w-16 h-[1px] bg-gold-500/20" />
                    <Sparkles className="w-4 h-4 animate-spin-slow" />
                    <div className="w-16 h-[1px] bg-gold-500/20" />
                  </div>

                  {/* 2.2 Academic Timeline */}
                  <section>
                    <Timeline />
                  </section>

                  {/* 2.3 Achievements Counters & Badges */}
                  <section>
                    <Achievements />
                  </section>

                  {/* 2.4 Polaroid Photo Memory album */}
                  <section>
                    <MemoryBook />
                  </section>

                  {/* 2.5 Location Navigation Blueprint */}
                  <section>
                    <LocationCard />
                  </section>

                  {/* 2.6 RSVP Glass Confirmation desk */}
                  <section>
                    <RSVP />
                  </section>

                  {/* 2.7 Interactive wishing board */}
                  <section>
                    <WishWall />
                  </section>

                  {/* Footer Credits */}
                  <footer className="text-center py-12 border-t border-gold-500/10 select-none">
                    <p className="font-serif text-sm tracking-widest text-gold-600 font-medium">
                      LAN NHI • CLASS OF 2026
                    </p>
                    <p className="font-sans text-[9px] text-slate-400 dark:text-slate-500 tracking-wider mt-1.5 uppercase">
                      All Rights Reserved • Crafted with Creative Luxury Design
                    </p>
                  </footer>
                </motion.main>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll To Top floating action button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleScrollToTop}
              className="fixed bottom-6 right-6 p-3 rounded-full border border-gold-500/30 text-gold-500 glass-card cursor-pointer shadow-xl z-50 hover:bg-gold-500 hover:text-neutral-950 transition-all duration-300"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Final Cinematic Ending overlay modal (Triggers after 20 seconds) */}
        <AnimatePresence>
          {showEnding && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="fixed inset-0 bg-neutral-950/95 z-50 flex flex-col items-center justify-center text-center p-6"
            >
              {/* Outer starry light beams */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-luxury-blue-300/10 blur-3xl animate-pulse-slow" />
              </div>

              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                className="max-w-md relative z-10 flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full border border-gold-500/30 flex items-center justify-center bg-neutral-900 shadow-xl shadow-gold-500/5 mb-6">
                  <Sparkles className="w-6 h-6 text-gold-500 animate-spin-slow" />
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl text-gold-100 font-medium tracking-wide mb-3 leading-snug">
                  Thank You For Celebrating With Us
                </h2>
                
                <p className="font-serif text-xs italic text-slate-400 max-w-xs leading-relaxed mb-8">
                  "Your presence and warm blessings make this graduation journey truly complete and unforgettable."
                </p>

                <div className="w-16 h-[1px] bg-gold-500/25 mb-8" />

                <motion.button
                  onClick={handleCloseEnding}
                  onMouseEnter={handleHover}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-2.5 rounded-full border border-gold-500/30 text-gold-500 font-serif text-xs tracking-widest uppercase cursor-pointer hover:bg-gold-500 hover:text-neutral-950 transition-all duration-300 shadow-lg"
                >
                  Continue Browsing
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
