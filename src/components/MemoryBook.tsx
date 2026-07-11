import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Maximize2, LibraryBig } from "lucide-react";
import { audio } from "../utils/audio";
import { Photo } from "../types";

export default function MemoryBook() {
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  // Programmatic custom vector drawings for mock-photos so they load perfectly and beautifully offline!
  const photos: Photo[] = [
    {
      id: "p1",
      caption: "Hồ Đá Campus Tuyệt Đẹp - Khởi Đầu Ước Mơ",
      url: "svg1", // Custom render below
    },
    {
      id: "p2",
      caption: "Những Đêm Học Tập Bên Thư Viện & Tách Cà Phê Ấm",
      url: "svg2",
    },
    {
      id: "p3",
      caption: "Bảo Vệ Đề Án Tốt Nghiệp Xuất Sắc",
      url: "svg3",
    },
    {
      id: "p4",
      caption: "Khoảnh Khắc Thử Áo Cử Nhân Rạng Rỡ",
      url: "svg4",
    },
  ];

  const handleHover = () => {
    audio.playHover();
  };

  const handlePhotoClick = (index: number) => {
    audio.playClick();
    setActivePhotoIdx(index);
  };

  const closeViewer = () => {
    audio.playClick();
    setActivePhotoIdx(null);
  };

  const nextPhoto = () => {
    audio.playClick();
    if (activePhotoIdx !== null) {
      setActivePhotoIdx((activePhotoIdx + 1) % photos.length);
    }
  };

  const prevPhoto = () => {
    audio.playClick();
    if (activePhotoIdx !== null) {
      setActivePhotoIdx((activePhotoIdx - 1 + photos.length) % photos.length);
    }
  };

  // Keyboard navigation for full screen viewer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIdx === null) return;
      if (e.key === "ArrowRight") nextPhoto();
      if (e.key === "ArrowLeft") prevPhoto();
      if (e.key === "Escape") closeViewer();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhotoIdx]);

  // Renders a high-end, responsive vector graphic that acts as a gorgeous placeholder artwork!
  const renderPhotoGraphic = (type: string, isLightBox = false) => {
    const strokeColor = "#E6C88A";
    
    return (
      <svg
        className={`w-full ${isLightBox ? "h-[350px] sm:h-[420px]" : "h-44"} rounded-lg transition-transform`}
        viewBox="0 0 320 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft atmospheric gradient background */}
        <defs>
          <linearGradient id="grad-p1" x1="0" y1="0" x2="320" y2="240">
            <stop offset="0%" stopColor="#1C2D42" />
            <stop offset="100%" stopColor="#0D1621" />
          </linearGradient>
          <linearGradient id="grad-p2" x1="0" y1="0" x2="320" y2="240">
            <stop offset="0%" stopColor="#CFE8FF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#87CEFA" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <rect width="320" height="240" fill="url(#grad-p1)" rx="8" />
        
        {/* Decorative Grid Filigrees */}
        <path d="M0,0 L320,240 M320,0 L0,240" stroke="rgba(230,200,138,0.04)" strokeWidth="1" />
        
        {type === "svg1" && (
          <>
            {/* Campus Lake landscape sketch */}
            <circle cx="160" cy="110" r="45" fill="none" stroke={strokeColor} strokeWidth="1" opacity="0.4" />
            <path d="M40,160 Q160,110 280,160 Z" fill="none" stroke={strokeColor} strokeWidth="1.5" />
            <path d="M20,180 Q160,150 300,180 Z" fill="none" stroke={strokeColor} strokeWidth="1" opacity="0.7" strokeDasharray="4 4" />
            {/* Sun rays */}
            <line x1="160" y1="40" x2="160" y2="60" stroke={strokeColor} strokeWidth="1.5" />
            <line x1="110" y1="110" x2="90" y2="110" stroke={strokeColor} strokeWidth="1.5" />
            <line x1="210" y1="110" x2="230" y2="110" stroke={strokeColor} strokeWidth="1.5" />
            <text x="160" y="215" fill="#FFFDF8" fontFamily="serif" fontSize="11" textAnchor="middle" letterSpacing="2" opacity="0.8">HỒ CAMPUS ĐẠI HỌC</text>
          </>
        )}

        {type === "svg2" && (
          <>
            {/* Library / Stack of books and candle */}
            <rect x="100" y="130" width="120" height="15" rx="2" stroke={strokeColor} strokeWidth="1.5" />
            <rect x="110" y="110" width="100" height="20" rx="2" stroke={strokeColor} strokeWidth="1.5" />
            <rect x="130" y="80" width="60" height="30" rx="2" stroke={strokeColor} strokeWidth="1.5" />
            {/* Floating wisdom sparks */}
            <circle cx="160" cy="50" r="2" fill={strokeColor} />
            <circle cx="140" cy="65" r="1.5" fill={strokeColor} />
            <circle cx="180" cy="60" r="3" fill={strokeColor} className="animate-pulse" />
            <text x="160" y="195" fill="#FFFDF8" fontFamily="serif" fontSize="11" textAnchor="middle" letterSpacing="2" opacity="0.8">THƯ VIỆN TRƯỜNG</text>
          </>
        )}

        {type === "svg3" && (
          <>
            {/* Graduation Gown / Cap geometric line illustration */}
            <path d="M160,60 L220,90 L160,120 L100,90 Z" fill="none" stroke={strokeColor} strokeWidth="2" />
            <path d="M160,120 L160,180" stroke={strokeColor} strokeWidth="1.5" />
            <path d="M220,90 L220,130" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="220" cy="130" r="3" fill={strokeColor} />
            <text x="160" y="210" fill="#FFFDF8" fontFamily="serif" fontSize="11" textAnchor="middle" letterSpacing="2" opacity="0.8">BẢO VỆ LUẬN VĂN</text>
          </>
        )}

        {type === "svg4" && (
          <>
            {/* Ribbon certificate / medal line crest */}
            <circle cx="160" cy="100" r="35" fill="none" stroke={strokeColor} strokeWidth="2" />
            <circle cx="160" cy="100" r="30" fill="none" stroke={strokeColor} strokeWidth="1" strokeDasharray="3 3" />
            <path d="M145,130 L135,180 L160,165 L185,180 L175,130" fill="none" stroke={strokeColor} strokeWidth="1.5" />
            {/* Star in center */}
            <polygon points="160,88 163,95 171,95 165,100 167,107 160,103 153,107 155,100 149,95 157,95" fill={strokeColor} />
            <text x="160" y="215" fill="#FFFDF8" fontFamily="serif" fontSize="11" textAnchor="middle" letterSpacing="2" opacity="0.8">HỌC VỊ VINH DANH</text>
          </>
        )}
      </svg>
    );
  };

  // Seeded rotations to make Polaroids scatter organically
  const photoRotations = [-4, 3, -2, 4];

  return (
    <div id="memory-book-section" className="w-full max-w-4xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <div className="w-12 h-12 rounded-full border border-gold-500/20 bg-gold-500/5 flex items-center justify-center mx-auto mb-3">
          <LibraryBig className="w-5 h-5 text-gold-600" />
        </div>
        <h3 className="font-serif text-3xl text-slate-800 dark:text-gold-100 tracking-wide font-medium">
          Kỷ Niệm Lưu Bút
        </h3>
        <p className="font-serif text-xs italic text-slate-500 dark:text-gold-500/70 mt-2">
          Nhấp vào tấm ảnh Polaroid bất kỳ để xem trọn vẹn những lát cắt kỷ niệm của Lan Nhi
        </p>
        <div className="w-12 h-[1px] bg-gold-500/30 mx-auto mt-4" />
      </div>

      {/* Polaroid grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-4">
        {photos.map((item, idx) => (
          <motion.div
            key={item.id}
            onClick={() => handlePhotoClick(idx)}
            onMouseEnter={handleHover}
            whileHover={{ scale: 1.05, y: -8, rotate: 0 }}
            style={{ rotate: `${photoRotations[idx % photoRotations.length]}deg` }}
            className="p-4 rounded-md bg-[#FFFDF8] border border-gold-500/20 shadow-lg cursor-pointer transition-all duration-300"
          >
            {/* Actual Vector Card graphic */}
            {renderPhotoGraphic(item.url)}

            {/* Handwritten style cursive caption */}
            <div className="pt-4 pb-2 text-center">
              <p className="font-serif text-slate-700 italic text-[11px] tracking-wide select-none">
                {item.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fullscreen Lightbox Carousel */}
      <AnimatePresence>
        {activePhotoIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-neutral-950/95 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            {/* Close trigger button */}
            <button
              onClick={closeViewer}
              className="absolute top-6 right-6 p-2 rounded-full border border-gold-500/30 text-gold-500 hover:bg-gold-500 hover:text-neutral-950 transition-colors cursor-pointer z-50"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Previous slide button */}
            <button
              onClick={prevPhoto}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full border border-gold-500/10 text-gold-500 hover:border-gold-500/50 cursor-pointer z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Main photo card container */}
            <motion.div
              key={activePhotoIdx}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-w-xl w-full p-4 sm:p-6 rounded-xl bg-[#FFFDF8] border border-gold-500/30 shadow-2xl flex flex-col items-center"
            >
              {renderPhotoGraphic(photos[activePhotoIdx].url, true)}
              <div className="pt-6 pb-2 text-center">
                <p className="font-serif text-slate-800 italic text-sm tracking-wide">
                  {photos[activePhotoIdx].caption}
                </p>
                <span className="font-sans text-[10px] uppercase text-slate-400 tracking-widest mt-1 block">
                  Kỷ niệm {activePhotoIdx + 1} trên {photos.length}
                </span>
              </div>
            </motion.div>

            {/* Next slide button */}
            <button
              onClick={nextPhoto}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full border border-gold-500/10 text-gold-500 hover:border-gold-500/50 cursor-pointer z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Bottom mini helpers */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-slate-500 font-serif tracking-widest uppercase">
              DÙNG PHÍM ← HOẶC → ĐỂ CHUYỂN • ESC ĐỂ ĐÓNG
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
