import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, VolumeX, Music, Play, Pause } from "lucide-react";
import { audio } from "../utils/audio";

interface AudioControllerProps {
  isOpened: boolean;
}

export default function AudioController({ isOpened }: AudioControllerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // Auto-play music when envelope is opened, following standard browser interaction permissions
  useEffect(() => {
    if (isOpened && !isPlaying && !isMuted) {
      handlePlay();
    }
  }, [isOpened]);

  const handlePlay = () => {
    audio.playClick();
    audio.startBackgroundMusic();
    setIsPlaying(true);
    setIsMuted(audio.getMutedStatus());
  };

  const handlePause = () => {
    audio.playClick();
    audio.stopBackgroundMusic();
    setIsPlaying(false);
  };

  const handleToggleMute = () => {
    const muted = audio.toggleMute();
    setIsMuted(muted);
    if (!isPlaying && !muted) {
      // Start playing if unmuted and was paused
      audio.startBackgroundMusic();
      setIsPlaying(true);
    }
  };

  const handleHover = () => {
    audio.playHover();
  };

  return (
    <div id="audio-controller-container" className="fixed top-4 left-4 sm:top-10 sm:left-10 z-50 flex items-center gap-4">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="flex items-center gap-2 p-1.5 px-3 rounded-full glass-card border border-white/40 backdrop-blur-md"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {/* Equalizer Bars Visualizer */}
        <div className="flex items-end gap-[2px] h-3.5 w-4 mr-1 select-none">
          {[1, 2, 3, 4].map((bar) => (
            <motion.span
              key={bar}
              animate={{
                height: isPlaying && !isMuted ? ["25%", "95%", "35%", "100%", "25%"] : "25%",
              }}
              transition={{
                duration: 1 + bar * 0.15,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-[2px] bg-gold-500 rounded-full"
            />
          ))}
        </div>

        {/* Music Play/Pause */}
        {isPlaying ? (
          <button
            onClick={handlePause}
            onMouseEnter={handleHover}
            className="p-1 text-slate-700 dark:text-gold-200 hover:text-gold-500 transition-colors cursor-pointer"
            title="Pause Ambience"
          >
            <Pause className="w-3.5 h-3.5" />
          </button>
        ) : (
          <button
            onClick={handlePlay}
            onMouseEnter={handleHover}
            className="p-1 text-slate-700 dark:text-gold-200 hover:text-gold-500 transition-colors cursor-pointer flex items-center gap-1"
            title="Play Ambience"
          >
            <Play className="w-3.5 h-3.5 animate-pulse" />
          </button>
        )}

        <div className="h-4 w-[1px] bg-slate-400/20 dark:bg-gold-500/20 mx-0.5" />

        {/* Mute toggle */}
        <button
          onClick={handleToggleMute}
          onMouseEnter={handleHover}
          className="p-1 text-slate-700 dark:text-gold-200 hover:text-gold-500 transition-colors cursor-pointer"
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-500" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </motion.div>

      {/* Floating orchestral metadata tracking label from Immersive UI */}
      <div className="hidden md:flex flex-col select-none">
        <span className="text-slate-600 dark:text-white/60 text-[10px] tracking-[0.2em] uppercase font-semibold">
          Soft Orchestral Ambient
        </span>
        <span className="text-[8px] text-slate-400 dark:text-white/30 tracking-wider">
          {isPlaying && !isMuted ? "PROCEDURAL PIANO ACTIVE" : "AUDIO SYSTEM IDLE"}
        </span>
      </div>

      {/* Luxury Cinematic Audio Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: -10 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: -10 }}
            className="absolute left-full ml-3 py-1 px-3 glass-card rounded-md border border-gold-500/20 shadow-xl select-none pointer-events-none whitespace-nowrap hidden sm:block"
          >
            <p className="font-serif text-xs font-medium tracking-wide text-gold-600">
              {isPlaying && !isMuted ? "Procedural Piano: Playing" : "Click to Enable Audio Experience"}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
