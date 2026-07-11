import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Send, Sparkles, MessageSquareHeart } from "lucide-react";
import { audio } from "../utils/audio";
import { Wish } from "../types";

export default function WishWall() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("Friend");
  const [message, setMessage] = useState("");
  const [hearts, setHearts] = useState<{ id: string; x: number; y: number; scale: number }[]>([]);

  const defaultWishes: Wish[] = [
    {
      id: "w1",
      name: "Prof. Tran Minh",
      relation: "Mentor",
      message: "Congratulations, Lan Nhi! Your dedication, curiosity, and research depth have been outstanding. Wishing you stellar success as you conquer your next chapter.",
      date: "July 11, 2026",
      likes: 12,
      timestamp: Date.now() - 3600000 * 2,
    },
    {
      id: "w2",
      name: "Your Beloved Family",
      relation: "Family",
      message: "Our dearest Lan Nhi, we are immensely proud of you! Your graduation is a testament to your hard work. Always keep chasing your dreams with that gentle heart.",
      date: "July 11, 2026",
      likes: 24,
      timestamp: Date.now() - 3600000 * 5,
    },
    {
      id: "w3",
      name: "Minh Thu & Group",
      relation: "Classmate",
      message: "We made it, Lan Nhi! Thanks for being the best team captain and an incredible study partner. Here's to more adventures post-graduation!",
      date: "July 11, 2026",
      likes: 8,
      timestamp: Date.now() - 3600000 * 12,
    },
  ];

  // Load wishes from LocalStorage or seed defaults
  useEffect(() => {
    const saved = localStorage.getItem("guest_wishes");
    if (saved) {
      setWishes(JSON.parse(saved));
    } else {
      setWishes(defaultWishes);
      localStorage.setItem("guest_wishes", JSON.stringify(defaultWishes));
    }
  }, []);

  const handleHover = () => {
    audio.playHover();
  };

  const handleLike = (id: string) => {
    audio.playClick();
    const updated = wishes.map((w) => {
      if (w.id === id) {
        return { ...w, likes: w.likes + 1 };
      }
      return w;
    });
    setWishes(updated);
    localStorage.setItem("guest_wishes", JSON.stringify(updated));
    triggerHeartFountain();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    audio.playSuccess();
    triggerHeartFountain();

    const newWish: Wish = {
      id: Math.random().toString(),
      name: name.trim(),
      relation,
      message: message.trim(),
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      likes: 0,
      timestamp: Date.now(),
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    localStorage.setItem("guest_wishes", JSON.stringify(updated));

    // Clear inputs
    setName("");
    setMessage("");
  };

  const triggerHeartFountain = () => {
    // Generate 8 floating heart coordinate bubbles
    const newHearts = [];
    for (let i = 0; i < 8; i++) {
      newHearts.push({
        id: Math.random().toString(),
        x: Math.random() * 200 - 100, // Random scatter width
        y: -Math.random() * 50,
        scale: Math.random() * 0.6 + 0.5,
      });
    }
    setHearts((prev) => [...prev, ...newHearts]);

    // Cleanup coordinates shortly after animation
    setTimeout(() => {
      setHearts((prev) => prev.slice(8));
    }, 2500);
  };

  return (
    <div id="wishwall-container" className="w-full max-w-3xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <div className="w-12 h-12 rounded-full border border-gold-500/20 bg-gold-500/5 flex items-center justify-center mx-auto mb-3">
          <MessageSquareHeart className="w-5 h-5 text-gold-600 animate-pulse" />
        </div>
        <h3 className="font-serif text-3xl text-slate-800 dark:text-gold-100 tracking-wide font-medium">
          Digital Wish Wall & Guestbook
        </h3>
        <p className="font-serif text-xs italic text-slate-500 dark:text-gold-500/70 mt-2">
          Leave your blessing words, congratulations, and sign our honorary digital guest book
        </p>
        <div className="w-12 h-[1px] bg-gold-500/30 mx-auto mt-4" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Wish Sign form (Left 2 columns on desktop) */}
        <div className="md:col-span-2 flex flex-col">
          <div className="glass-card p-5 sm:p-6 rounded-2xl border border-gold-500/15 shadow-md flex-1 relative">
            <div className="absolute inset-0 gold-grid opacity-5 pointer-events-none" />

            <h4 className="font-serif text-sm font-semibold tracking-wider text-slate-800 dark:text-gold-100 mb-4 uppercase">
              Sign the Guestbook
            </h4>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-[9px] font-sans tracking-widest uppercase text-slate-400 font-semibold mb-1.5">
                  Your Signature Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gold-500/15 bg-slate-500/5 focus:bg-slate-500/10 focus:border-gold-500/40 outline-hidden font-serif text-xs text-slate-800 dark:text-gold-100 placeholder-slate-400/50"
                />
              </div>

              <div>
                <label className="block text-[9px] font-sans tracking-widest uppercase text-slate-400 font-semibold mb-1.5">
                  Relationship
                </label>
                <select
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gold-500/15 bg-slate-500/5 text-slate-700 dark:text-gold-500/80 font-serif text-xs outline-hidden focus:border-gold-500/40"
                >
                  <option value="Friend">Classmate / Peer</option>
                  <option value="Family">Beloved Family</option>
                  <option value="Mentor">Professor / Advisor</option>
                  <option value="Neighbor">Close Friend</option>
                </select>
              </div>

              <div>
                <label className="block text-[9px] font-sans tracking-widest uppercase text-slate-400 font-semibold mb-1.5">
                  Your Blessing Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type congratulations..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gold-500/15 bg-slate-500/5 focus:bg-slate-500/10 focus:border-gold-500/40 outline-hidden font-serif text-xs text-slate-800 dark:text-gold-100 placeholder-slate-400/50"
                />
              </div>

              <div className="relative">
                {/* Floating Hearts display container */}
                <div className="absolute left-1/2 bottom-full -translate-x-1/2 pointer-events-none select-none">
                  {hearts.map((h) => (
                    <motion.div
                      key={h.id}
                      initial={{ opacity: 1, scale: 0.1, y: 0, x: 0 }}
                      animate={{ opacity: 0, scale: h.scale, y: -200, x: h.x }}
                      transition={{ duration: 2.2, ease: "easeOut" }}
                      className="absolute"
                    >
                      <Heart className="w-6 h-6 fill-rose-500 text-rose-500 shadow-md" />
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  type="submit"
                  onMouseEnter={handleHover}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full py-3 rounded-xl border border-gold-500 bg-[#FFFDF8] dark:bg-neutral-900 text-gold-600 hover:bg-gold-500 hover:text-neutral-950 font-serif font-bold text-xs tracking-widest uppercase cursor-pointer transition-all duration-300 flex items-center justify-center gap-1.5 shadow-sm"
                >
                  Publish Sign <Send className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </form>
          </div>
        </div>

        {/* Wishes Display columns (Right 3 columns on desktop) */}
        <div className="md:col-span-3 flex flex-col max-h-[440px] overflow-y-auto pr-2 space-y-4">
          <AnimatePresence initial={false}>
            {wishes.map((w) => (
              <motion.div
                key={w.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-4 rounded-xl border border-gold-500/10 relative shadow-xs flex flex-col justify-between hover:border-gold-500/25 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-xs font-bold text-slate-800 dark:text-gold-100">
                        {w.name}
                      </span>
                      <span className="text-[8px] font-sans tracking-wider uppercase px-2 py-0.5 rounded-full border border-gold-500/20 bg-gold-500/5 text-gold-600 shrink-0 font-medium scale-90">
                        {w.relation}
                      </span>
                    </div>
                    <span className="text-[9px] text-slate-400 font-sans">{w.date}</span>
                  </div>
                  <p className="font-serif text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed">
                    "{w.message}"
                  </p>
                </div>

                {/* Like / Hearts Reaction panel */}
                <div className="mt-3 pt-2.5 border-t border-slate-300/10 flex justify-end">
                  <button
                    onClick={() => handleLike(w.id)}
                    className="flex items-center gap-1.5 text-slate-400 hover:text-rose-500 transition-colors text-[10px] cursor-pointer"
                    title="Send some love"
                  >
                    <Heart className={`w-3.5 h-3.5 ${w.likes > 0 ? "fill-rose-500 text-rose-500" : ""}`} />
                    <span>{w.likes}</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
