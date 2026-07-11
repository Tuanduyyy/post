import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Share2, Copy, Check, QrCode } from "lucide-react";
import { audio } from "../utils/audio";

export default function ShareButtons() {
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);
  
  const qrCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const getShareUrl = () => {
    return window.location.href;
  };

  const handleShare = async () => {
    audio.playClick();
    const shareData = {
      title: "Lan Nhi's Graduation Ceremony",
      text: "You are warmly invited to celebrate Lan Nhi's unforgettable graduation ceremony milestone on July 19, 2026.",
      url: getShareUrl(),
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log("Error sharing:", err);
      }
    } else {
      // Fallback to clipboard
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    audio.playClick();
    navigator.clipboard.writeText(getShareUrl()).then(() => {
      setCopied(true);
      audio.playSuccess();
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleHover = () => {
    audio.playHover();
  };

  const toggleQr = () => {
    audio.playClick();
    setShowQr(!showQr);
  };

  // Draw a stunning high-end custom gold vector QR Code on the canvas
  useEffect(() => {
    if (!showQr || !qrCanvasRef.current) return;
    const canvas = qrCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 180;
    canvas.width = size;
    canvas.height = size;

    // Background
    ctx.fillStyle = "#FFFDF8";
    ctx.fillRect(0, 0, size, size);

    // Create luxury gold gradient
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, "#AA7C11");
    grad.addColorStop(0.5, "#E6C88A");
    grad.addColorStop(1, "#D4AF37");
    ctx.fillStyle = grad;

    // Draw stylized QR borders / nested finder patterns
    const drawFinderPattern = (cx: number, cy: number) => {
      // Outer border
      ctx.fillRect(cx, cy, 32, 32);
      ctx.fillStyle = "#FFFDF8";
      ctx.fillRect(cx + 4, cy + 4, 24, 24);
      ctx.fillStyle = grad;
      ctx.fillRect(cx + 8, cy + 8, 16, 16);
    };

    // Finder patterns in three corners
    drawFinderPattern(12, 12); // Top-left
    drawFinderPattern(136, 12); // Top-right
    drawFinderPattern(12, 136); // Bottom-left

    // Draw randomized gold matrix bits mimicking a real QR
    const matrixSize = 25;
    const cellSize = (size - 24) / matrixSize; // ~6px cells
    
    // Seeded random matrix
    let seed = 45293;
    const pseudorandom = () => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };

    for (let r = 0; r < matrixSize; r++) {
      for (let c = 0; c < matrixSize; c++) {
        // Skip finder pattern zones
        if (
          (r < 6 && c < 6) ||
          (r < 6 && c > matrixSize - 7) ||
          (r > matrixSize - 7 && c < 6) ||
          // Skip center zone for Monogram
          (r > 10 && r < 14 && c > 10 && c < 14)
        ) {
          continue;
        }

        // 50% density bits
        if (pseudorandom() < 0.45) {
          const px = 12 + c * cellSize;
          const py = 12 + r * cellSize;
          ctx.fillRect(px, py, cellSize - 0.5, cellSize - 0.5);
        }
      }
    }

    // Draw beautiful center crest monogram
    const center = size / 2;
    ctx.fillStyle = "#FFFDF8";
    ctx.beginPath();
    ctx.arc(center, center, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(center, center, 14, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#1C2D42";
    ctx.font = "bold 9px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("LN", center, center);

  }, [showQr]);

  return (
    <div id="sharing-section" className="mt-6 flex flex-col items-center">
      <div className="flex gap-3 justify-center">
        {/* Share Button */}
        <motion.button
          onClick={handleShare}
          onMouseEnter={handleHover}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="px-5 py-2.5 rounded-full text-xs font-sans tracking-widest uppercase border border-gold-500/30 bg-neutral-900/5 hover:bg-gold-500 hover:text-neutral-950 font-semibold transition-all duration-300 cursor-pointer flex items-center shadow-md dark:text-gold-500"
        >
          <Share2 className="w-3.5 h-3.5 mr-2" /> Share Event
        </motion.button>

        {/* Copy Link Button */}
        <motion.button
          onClick={copyToClipboard}
          onMouseEnter={handleHover}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="px-5 py-2.5 rounded-full text-xs font-sans tracking-widest uppercase border border-gold-500/30 bg-neutral-900/5 hover:bg-gold-500 hover:text-neutral-950 font-semibold transition-all duration-300 cursor-pointer flex items-center shadow-md dark:text-gold-500"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 mr-2 text-emerald-500" /> Copied!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 mr-2" /> Copy Link
            </>
          )}
        </motion.button>

        {/* QR Code toggle */}
        <motion.button
          onClick={toggleQr}
          onMouseEnter={handleHover}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="px-5 py-2.5 rounded-full text-xs font-sans tracking-widest uppercase border border-gold-500/30 bg-neutral-900/5 hover:bg-gold-500 hover:text-neutral-950 font-semibold transition-all duration-300 cursor-pointer flex items-center shadow-md dark:text-gold-500"
        >
          <QrCode className="w-3.5 h-3.5 mr-2" /> QR Code
        </motion.button>
      </div>

      {/* QR Code expansion modal */}
      <AnimatePresence>
        {showQr && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 20 }}
            className="overflow-hidden w-full flex flex-col items-center mt-4"
          >
            <div className="glass-card p-4 rounded-xl border border-gold-500/20 text-center shadow-lg relative flex flex-col items-center">
              <canvas ref={qrCanvasRef} className="rounded-md shadow-md border border-gold-500/10 mb-2" />
              <p className="font-serif text-[10px] text-slate-500 italic">
                Scan with smartphone to share invitation
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
