import { motion } from "motion/react";
import { Calendar, Download, ExternalLink } from "lucide-react";
import { audio } from "../utils/audio";

export default function CalendarButtons() {
  const eventDetails = {
    title: "Lễ Tốt Nghiệp Nguyễn Thị Lan Nhi",
    description: "Trân trọng kính mời bạn đến chung vui buổi lễ tốt nghiệp đáng nhớ của Nguyễn Thị Lan Nhi.",
    location: "Trường ĐH KHXH&NV, 10-12 Đinh Tiên Hoàng, P.Sài Gòn",
    start: "20260721T110000",
    end: "20260721T140000",
  };

  const handleHover = () => {
    audio.playHover();
  };

  const handleClick = () => {
    audio.playClick();
  };

  // Google Calendar URL
  const getGoogleCalendarUrl = () => {
    const startUTC = "20260721T040000Z"; // 11:00 AM HCMC is 4:00 AM UTC
    const endUTC = "20260721T070000Z";
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      eventDetails.title
    )}&dates=${startUTC}/${endUTC}&details=${encodeURIComponent(
      eventDetails.description
    )}&location=${encodeURIComponent(eventDetails.location)}`;
  };

  // Outlook Live URL
  const getOutlookCalendarUrl = () => {
    return `https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent&subject=${encodeURIComponent(
      eventDetails.title
    )}&startdt=2026-07-21T11:00:00&enddt=2026-07-21T14:00:00&body=${encodeURIComponent(
      eventDetails.description
    )}&location=${encodeURIComponent(eventDetails.location)}`;
  };

  // Direct RFC iCalendar (.ics) download for Apple Calendar / generic clients
  const downloadIcsFile = () => {
    handleClick();
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Graduation Invitation//NONSGML v1.0//EN",
      "BEGIN:VEVENT",
      "UID:lan-nhi-graduation-2026@aistudio",
      `DTSTART;TZID=Asia/Ho_Chi_Minh:${eventDetails.start}`,
      `DTEND;TZID=Asia/Ho_Chi_Minh:${eventDetails.end}`,
      `SUMMARY:${eventDetails.title}`,
      `DESCRIPTION:${eventDetails.description}`,
      `LOCATION:${eventDetails.location}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "lan-nhi-tot-nghiep.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const buttons = [
    {
      name: "Google Calendar",
      url: getGoogleCalendarUrl(),
      isDownload: false,
      icon: <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-60" />,
    },
    {
      name: "Outlook Calendar",
      url: getOutlookCalendarUrl(),
      isDownload: false,
      icon: <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-60" />,
    },
    {
      name: "Apple iCal (.ics)",
      url: "#",
      isDownload: true,
      onClick: downloadIcsFile,
      icon: <Download className="w-3.5 h-3.5 ml-1 opacity-60" />,
    },
  ];

  return (
    <div id="calendar-integration" className="mt-8 flex flex-col items-center">
      <div className="flex items-center gap-1.5 mb-3 text-slate-500 dark:text-gold-500/80">
        <Calendar className="w-4 h-4 text-gold-600" />
        <span className="font-serif text-[11px] tracking-widest uppercase font-semibold">
          Lên Lịch Hẹn Để Đừng Quên Nhé
        </span>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {buttons.map((btn) =>
          btn.isDownload ? (
            <motion.button
              key={btn.name}
              onClick={btn.onClick}
              onMouseEnter={handleHover}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="px-4 py-2 rounded-full text-xs font-sans tracking-wide border border-gold-500/25 bg-gold-50/5 hover:bg-gold-500 hover:text-neutral-950 text-slate-700 dark:text-gold-500 font-medium transition-all duration-300 cursor-pointer flex items-center shadow-sm"
            >
              {btn.name} {btn.icon}
            </motion.button>
          ) : (
            <motion.a
              key={btn.name}
              href={btn.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClick}
              onMouseEnter={handleHover}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="px-4 py-2 rounded-full text-xs font-sans tracking-wide border border-gold-500/25 bg-gold-50/5 hover:bg-gold-500 hover:text-neutral-950 text-slate-700 dark:text-gold-500 font-medium transition-all duration-300 cursor-pointer flex items-center shadow-sm"
            >
              {btn.name} {btn.icon}
            </motion.a>
          )
        )}
      </div>
    </div>
  );
}
