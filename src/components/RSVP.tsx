import { useState, FormEvent, ChangeEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, MailCheck, Users, CalendarHeart, MessageSquareCode } from "lucide-react";
import { audio } from "../utils/audio";
import { RSVPData } from "../types";

export default function RSVP() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<RSVPData>({
    name: "",
    phone: "",
    guests: 1,
    attending: true,
    message: "",
  });

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAttendanceChange = (attending: boolean) => {
    audio.playClick();
    setFormData((prev) => ({ ...prev, attending }));
  };

  const handleGuestsChange = (increment: boolean) => {
    audio.playClick();
    setFormData((prev) => {
      const current = prev.guests;
      const next = increment ? current + 1 : current - 1;
      return {
        ...prev,
        guests: Math.max(1, Math.min(10, next)),
      };
    });
  };

  const handleHover = () => {
    audio.playHover();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;

    // Play celebration success chimes
    audio.playSuccess();
    setSubmitted(true);

    // Save in LocalStorage so the user can see their RSVP logged
    const existingRsvps = JSON.parse(localStorage.getItem("rsvp_responses") || "[]");
    existingRsvps.push({ ...formData, id: Math.random().toString(), timestamp: Date.now() });
    localStorage.setItem("rsvp_responses", JSON.stringify(existingRsvps));
  };

  return (
    <div id="rsvp-section" className="w-full max-w-xl mx-auto py-12 px-4">
      <div className="glass-card p-6 sm:p-10 rounded-3xl border border-gold-500/20 relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 gold-grid opacity-10 pointer-events-none" />

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="rsvp-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-6"
            >
              <div className="text-center mb-2">
                <div className="w-12 h-12 rounded-full border border-gold-500/20 bg-gold-500/5 flex items-center justify-center mx-auto mb-3">
                  <CalendarHeart className="w-5 h-5 text-gold-600 animate-pulse" />
                </div>
                <h3 className="font-serif text-2xl text-slate-800 dark:text-gold-100 tracking-wide font-medium">
                  Xác Nhận Tham Dự (RSVP)
                </h3>
                <p className="font-serif text-xs italic text-slate-500 dark:text-gold-500/70 mt-1">
                  Vui lòng phản hồi để mình chuẩn bị đón tiếp chu đáo nhất nhé
                </p>
              </div>

              {/* Will Attend Selector */}
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => handleAttendanceChange(true)}
                  onMouseEnter={handleHover}
                  className={`flex-1 py-3.5 rounded-xl border font-serif text-sm tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                    formData.attending
                      ? "border-gold-500 bg-gold-500/10 text-gold-700 font-bold"
                      : "border-slate-300/40 dark:border-gold-500/10 hover:border-gold-500/30 text-slate-500 dark:text-gold-500/60"
                  }`}
                >
                  Sẽ Tham Dự
                </button>
                <button
                  type="button"
                  onClick={() => handleAttendanceChange(false)}
                  onMouseEnter={handleHover}
                  className={`flex-1 py-3.5 rounded-xl border font-serif text-sm tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                    !formData.attending
                      ? "border-gold-500 bg-gold-500/10 text-gold-700 font-bold"
                      : "border-slate-300/40 dark:border-gold-500/10 hover:border-gold-500/30 text-slate-500 dark:text-gold-500/60"
                  }`}
                >
                  Rất Tiếc Không Đến Được
                </button>
              </div>

              {/* Full Name input */}
              <div className="relative">
                <label className="block text-[10px] font-sans tracking-widest uppercase text-slate-400 font-semibold mb-2">
                  Họ Và Tên Của Bạn
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Nhập họ và tên của bạn"
                  className="w-full px-4 py-3 rounded-xl border border-gold-500/15 bg-slate-500/5 focus:bg-slate-500/10 focus:border-gold-500/50 outline-hidden font-serif text-slate-800 dark:text-gold-100 placeholder-slate-400/70 transition-colors"
                />
              </div>

              {/* Phone number */}
              <div className="relative">
                <label className="block text-[10px] font-sans tracking-widest uppercase text-slate-400 font-semibold mb-2">
                  Số Điện Thoại
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Nhập số điện thoại của bạn"
                  className="w-full px-4 py-3 rounded-xl border border-gold-500/15 bg-slate-500/5 focus:bg-slate-500/10 focus:border-gold-500/50 outline-hidden font-sans text-slate-800 dark:text-gold-100 placeholder-slate-400/70 transition-colors"
                />
              </div>

              {/* Guests Count Picker */}
              <AnimatePresence>
                {formData.attending && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <label className="block text-[10px] font-sans tracking-widest uppercase text-slate-400 font-semibold mb-2">
                      Số Lượng Người Đi Cùng
                    </label>
                    <div className="flex items-center gap-4 bg-slate-500/5 border border-gold-500/15 rounded-xl p-2.5">
                      <div className="p-2 bg-gold-500/10 rounded-lg text-gold-600 shrink-0">
                        <Users className="w-4 h-4" />
                      </div>
                      <span className="font-serif text-sm text-slate-700 dark:text-gold-100">
                        Tổng số người:
                      </span>
                      <div className="ml-auto flex items-center gap-3">
                        <button
                          type="button"
                          disabled={formData.guests <= 1}
                          onClick={() => handleGuestsChange(false)}
                          className="w-8 h-8 rounded-full border border-gold-500/25 flex items-center justify-center text-gold-600 hover:bg-gold-500 hover:text-neutral-950 transition-colors cursor-pointer disabled:opacity-40"
                        >
                          -
                        </button>
                        <span className="font-serif text-base font-bold w-4 text-center text-slate-800 dark:text-gold-100">
                          {formData.guests}
                        </span>
                        <button
                          type="button"
                          disabled={formData.guests >= 10}
                          onClick={() => handleGuestsChange(true)}
                          className="w-8 h-8 rounded-full border border-gold-500/25 flex items-center justify-center text-gold-600 hover:bg-gold-500 hover:text-neutral-950 transition-colors cursor-pointer disabled:opacity-40"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Message */}
              <div className="relative">
                <label className="block text-[10px] font-sans tracking-widest uppercase text-slate-400 font-semibold mb-2">
                  Lời Chúc / Nhắn Gửi Đến Lan Nhi
                </label>
                <div className="relative">
                  <textarea
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Gửi lời chúc mừng hoặc nhắn gửi đến Lan Nhi..."
                    className="w-full px-4 py-3 pl-10 rounded-xl border border-gold-500/15 bg-slate-500/5 focus:bg-slate-500/10 focus:border-gold-500/50 outline-hidden font-serif text-slate-800 dark:text-gold-100 placeholder-slate-400/70 transition-colors"
                  />
                  <MessageSquareCode className="w-4 h-4 text-gold-600/60 absolute left-3 top-3.5" />
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                onMouseEnter={handleHover}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-4 rounded-xl border border-gold-500 bg-linear-to-r from-gold-500 via-gold-600 to-gold-700 text-neutral-950 hover:text-neutral-950 font-serif font-semibold text-sm tracking-widest uppercase cursor-pointer hover:shadow-lg hover:shadow-gold-500/20 transition-all duration-300 mt-2"
              >
                Gửi Xác Nhận Tham Dự
              </motion.button>
            </motion.form>
          ) : (
            <motion.div
              key="rsvp-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="text-center py-8 flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full border border-emerald-500/40 bg-emerald-500/10 flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/5 relative">
                <Check className="w-7 h-7 text-emerald-500" />
                <div className="absolute inset-0 rounded-full border border-emerald-500/20 animate-ping" />
              </div>

              <h3 className="font-serif text-2xl text-slate-800 dark:text-gold-100 font-bold mb-3">
                Gửi Xác Nhận Thành Công!
              </h3>
              <p className="font-serif text-sm text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed mb-6">
                Cảm ơn bạn rất nhiều, <strong>{formData.name}</strong>. Phản hồi của bạn đã được ghi nhận. Rất mong được gặp bạn tại lễ tốt nghiệp sắp tới!
              </p>

              <div className="w-16 h-[1px] bg-gold-500/30 mb-6" />

              <motion.button
                onClick={() => setSubmitted(false)}
                onMouseEnter={handleHover}
                whileHover={{ scale: 1.05 }}
                className="text-xs font-serif italic text-gold-600 hover:text-gold-500 transition-colors uppercase tracking-widest cursor-pointer border border-gold-500/15 px-4 py-2 rounded-full"
              >
                Thay Đổi Phản Hồi
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
