import { useState, useRef, MouseEvent } from "react";
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "motion/react";
import { audio } from "../utils/audio";

interface EnvelopeProps {
  onOpenComplete: () => void;
  isDark: boolean;
}

export default function Envelope({ onOpenComplete, isDark }: EnvelopeProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isOpeningStarted, setIsOpeningStarted] = useState(false);
  const [isWaxCracked, setIsWaxCracked] = useState(false);
  const [isRibbonUntied, setIsRibbonUntied] = useState(false);
  
  const envelopeRef = useRef<HTMLDivElement | null>(null);

  // Motion values for mouse 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Soft springs for organic feel
  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(y, [-300, 300], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(x, [-300, 300], [-15, 15]), springConfig);
  const shadowX = useSpring(useTransform(x, [-300, 300], [-25, 25]), springConfig);
  const shadowY = useSpring(useTransform(y, [-300, 300], [-25, 25]), springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isOpeningStarted) return; // Disable tilt during opening animation
    
    const rect = envelopeRef.current?.getBoundingClientRect();
    if (!rect) return;

    // Calculate relative mouse position from envelope center
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    // Return smoothly to center
    x.set(0);
    y.set(0);
  };

  const handleHover = () => {
    if (!isOpeningStarted) {
      audio.playHover();
    }
  };

  const triggerOpenSequence = () => {
    if (isOpeningStarted) return;
    setIsOpeningStarted(true);

    // 1. Crack Wax Seal
    setTimeout(() => {
      audio.playWaxCrack();
      setIsWaxCracked(true);

      // 2. Untie Silk Ribbon
      setTimeout(() => {
        audio.playRibbon();
        setIsRibbonUntied(true);

        // 3. Open top envelope flap
        setTimeout(() => {
          audio.playPaperSlide();
          setIsOpened(true);

          // 4. Slide letter upward and notify parent
          setTimeout(() => {
            onOpenComplete();
          }, 1100);
        }, 600);
      }, 500);
    }, 400);
  };

  return (
    <div
      id="envelope-wrapper"
      onClick={triggerOpenSequence}
      onTouchStart={() => {
        triggerOpenSequence();
      }}
      className="relative flex items-center justify-center w-full min-h-[85vh] select-none px-4 z-10 cursor-pointer pointer-events-auto"
    >
      <motion.div
        ref={envelopeRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleHover}
        onClick={(e) => {
          e.stopPropagation(); // Prevent duplicate bubble but execute sequence
          triggerOpenSequence();
        }}
        onTouchStart={(e) => {
          e.stopPropagation(); // Prevent duplicate bubble but execute sequence
          triggerOpenSequence();
        }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          perspective: 1000,
        }}
        className="relative w-full max-w-[480px] h-[320px] rounded-lg cursor-pointer animate-float pointer-events-auto"
      >
        {/* Dynamic 3D shadow that shifts contrary to cursor movement */}
        <motion.div
          style={{
            x: shadowX,
            y: shadowY,
            scale: 0.95,
            filter: "blur(24px)",
          }}
          className="absolute inset-4 bg-black/35 rounded-xl -z-10 pointer-events-none transition-all duration-300"
        />

        {/* Envelope Body Frame */}
        <div
          className={`absolute inset-0 rounded-lg paper-texture border border-gold-500/25 shadow-2xl overflow-hidden flex items-center justify-center transition-all duration-500 ${
            isDark ? "bg-[#101925]" : "bg-[#FFFDF8]"
          }`}
        >
          {/* Subtle gold grid pattern inside */}
          <div className="absolute inset-0 gold-grid opacity-20" />

          {/* Golden Filigree Crest Corners */}
          <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-gold-500/40 rounded-tl-sm pointer-events-none" />
          <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-gold-500/40 rounded-tr-sm pointer-events-none" />
          <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-gold-500/40 rounded-bl-sm pointer-events-none" />
          <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-gold-500/40 rounded-br-sm pointer-events-none" />

          {/* Royal Diagonal folds (drawn elegantly using SVGs inside) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 480 320" fill="none">
            {/* Left triangle flap */}
            <path
              d="M0 0 L240 160 L0 320 Z"
              fill={isDark ? "#122030" : "#FCFAF4"}
              stroke={isDark ? "rgba(230, 200, 138, 0.15)" : "rgba(135, 206, 250, 0.25)"}
              strokeWidth="1"
            />
            {/* Right triangle flap */}
            <path
              d="M480 0 L240 160 L480 320 Z"
              fill={isDark ? "#122030" : "#FCFAF4"}
              stroke={isDark ? "rgba(230, 200, 138, 0.15)" : "rgba(135, 206, 250, 0.25)"}
              strokeWidth="1"
            />
            {/* Bottom triangular flap */}
            <path
              d="M0 320 L240 160 L480 320 Z"
              fill={isDark ? "#0E1824" : "#F6E6C2/20"}
              stroke={isDark ? "rgba(230, 200, 138, 0.25)" : "rgba(230, 200, 138, 0.35)"}
              strokeWidth="1.5"
            />
          </svg>

          {/* Embossed gold brand text on front */}
          <div className="absolute flex flex-col items-center justify-center text-center pointer-events-none p-6 z-10">
            <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-[0.15em] text-gold-600 uppercase">
              LAN NHI
            </h3>
            <div className="w-12 h-[1px] bg-gold-500/40 my-3" />
            <p className="font-serif text-[10px] italic text-gold-500 tracking-widest uppercase">
              THƯ MỜI LỄ TỐT NGHIỆP
            </p>
            <p className="font-sans text-[8px] text-slate-400 mt-2 tracking-widest">
              21 THÁNG 07, 2026 • ĐH KHXH&NV
            </p>
          </div>

          {/* Front Opening top flap (flips upward) */}
          <motion.div
            style={{
              originY: 0,
              transformStyle: "preserve-3d",
            }}
            animate={{
              rotateX: isOpened ? -180 : 0,
              zIndex: isOpened ? 0 : 20,
            }}
            transition={{
              duration: 0.9,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="absolute top-0 left-0 w-full h-[160px] pointer-events-none"
          >
            <svg className="w-full h-full" viewBox="0 0 480 160" fill="none">
              <path
                d="M0 0 L240 160 L480 0 Z"
                fill={isDark ? "#162536" : "#FFFDF8"}
                stroke={isDark ? "rgba(230, 200, 138, 0.35)" : "rgba(230, 200, 138, 0.45)"}
                strokeWidth="1.5"
              />
            </svg>
          </motion.div>

          {/* Letter Card peek (slides upward) */}
          <motion.div
            animate={{
              y: isOpened ? -220 : 0,
              scale: isOpened ? 1.05 : 0.96,
              opacity: isOpened ? 1 : 0.6,
            }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 22,
              delay: 0.3,
            }}
            className="absolute bottom-4 left-6 right-6 h-[260px] bg-linear-to-b from-[#FFFDF8] to-[#FCF8EC] rounded-t-md border-t border-x border-gold-500/30 flex flex-col items-center p-6 z-[8] shadow-inner pointer-events-none"
          >
            <div className="w-8 h-8 rounded-full border border-gold-500/20 flex items-center justify-center mb-2">
              <span className="font-serif text-gold-600 text-[10px] font-bold">LN</span>
            </div>
            <div className="w-20 h-[1px] bg-gold-500/30 mb-4" />
            <h4 className="font-serif text-lg text-gold-700 tracking-wider">Đang Mở Thư Mời</h4>
            <p className="font-serif text-[10px] italic text-slate-400 mt-2">Vui lòng đợi giây lát...</p>
          </motion.div>

          {/* Blue Silk Ribbon */}
          <motion.div
            animate={{
              opacity: isRibbonUntied ? 0 : 1,
              scale: isRibbonUntied ? 1.1 : 1,
              y: isRibbonUntied ? -20 : 0,
            }}
            transition={{ duration: 0.5 }}
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-linear-to-b from-[#1C2D42] via-[#2D4561] to-[#1C2D42] border-x border-gold-500/20 shadow-md z-20 flex items-center justify-center pointer-events-none"
          >
            {/* Silk rib lines */}
            <div className="w-[1px] h-full bg-gold-500/10" />
            <div className="absolute inset-y-0 left-2 right-2 border-x border-gold-500/5" />
          </motion.div>

          {/* Golden Wax Seal (center anchor) */}
          <motion.div
            animate={{
              scale: isWaxCracked ? [1, 1.2, 0] : 1,
              rotate: isWaxCracked ? [0, 15, -10] : 0,
              opacity: isWaxCracked ? 0 : 1,
            }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-linear-to-r from-gold-600 via-gold-500 to-gold-700 border-2 border-gold-100/40 shadow-xl z-30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer pointer-events-auto"
            onClick={(e) => {
              e.stopPropagation();
              triggerOpenSequence();
            }}
            onTouchStart={(e) => {
              e.stopPropagation();
              triggerOpenSequence();
            }}
          >
            {/* Sparkle orbits */}
            <div className="absolute inset-0 rounded-full border border-gold-500/15 animate-ping sparkle" />
            
            {/* Monogram inside seal */}
            <div className="w-12 h-12 rounded-full border border-gold-700/30 flex flex-col items-center justify-center">
              <span className="font-serif font-bold text-neutral-900 text-sm tracking-wide">
                LN
              </span>
              <span className="text-[7px] text-neutral-900/60 uppercase font-bold">
                2026
              </span>
            </div>
          </motion.div>
        </div>

        {/* Small floating helper text */}
        <AnimatePresence>
          {!isOpeningStarted && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 1.5 }}
              className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center text-center whitespace-nowrap"
            >
              <p className="font-serif text-sm tracking-widest text-gold-500 font-semibold">
                Ấn vào Dấu Sáp để Mở Thiệp
              </p>
              <p className="text-[10px] tracking-wider text-slate-400 dark:text-white/40 mt-1 uppercase">
                Chạm vào dấu sáp để mở thiệp
              </p>
              <div className="w-8 h-[1px] bg-gold-500/30 mt-2 animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
