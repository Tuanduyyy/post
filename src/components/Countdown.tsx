import { useState, useEffect } from "react";
import { motion } from "motion/react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown() {
  const targetDate = new Date("2026-07-19T08:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setIsExpired(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const padZero = (num: number): string => {
    return num < 10 ? `0${num}` : `${num}`;
  };

  const countItems = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <div id="countdown-card" className="w-full max-w-md mx-auto mt-6">
      <div className="glass-card p-6 rounded-2xl border border-gold-500/20 text-center relative overflow-hidden shadow-xl">
        {/* Subtle gold grid underlay */}
        <div className="absolute inset-0 gold-grid opacity-10 pointer-events-none" />

        <h4 className="font-serif text-xs font-semibold tracking-[0.25em] text-gold-600 uppercase mb-4">
          Countdown to Ceremony
        </h4>

        {isExpired ? (
          <p className="font-serif text-lg text-gold-500 italic py-2">
            The celebration has commenced!
          </p>
        ) : (
          <div className="flex justify-center items-center gap-2 sm:gap-4 select-none">
            {countItems.map((item, idx) => (
              <div key={item.label} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className="relative overflow-hidden h-14 w-12 sm:w-14 flex items-center justify-center bg-slate-500/5 dark:bg-slate-900/40 rounded-xl border border-gold-500/10">
                    <motion.span
                      key={item.value}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 120, damping: 15 }}
                      className="font-serif text-2xl sm:text-3xl font-medium text-slate-800 dark:text-gold-100"
                    >
                      {padZero(item.value)}
                    </motion.span>
                  </div>
                  <span className="text-[10px] font-sans tracking-wider uppercase text-slate-400 mt-2">
                    {item.label}
                  </span>
                </div>
                {idx < 3 && (
                  <span className="text-xl text-gold-500/40 font-serif ml-2 sm:ml-4 mb-6">
                    :
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
