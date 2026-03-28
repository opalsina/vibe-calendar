import { useState, useMemo, useRef } from "react";
import { CalendarEntry, calendarEntries, Category } from "@/data/calendarData";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CategoryToggle from "@/components/CategoryToggle";
import EntryCard from "@/components/EntryCard";
import ExpandedCard from "@/components/ExpandedCard";
import PixelArtAvatar from "@/components/PixelArtAvatar";
import HandDrawnCircle from "@/components/HandDrawnCircle";

const today = new Date();
const TODAY_DAY = today.getDate();
const TODAY_MONTH = today.getMonth();
const TODAY_YEAR = today.getFullYear();

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const MONTH_NAMES_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const ThemeCalendar = () => {
  const [category, setCategory] = useState<Category>("fiction");
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const today = new Date();
    const day = today.getDay();
    const start = new Date(today);
    start.setDate(today.getDate() - day);
    return start;
  });
  const [selectedEntry, setSelectedEntry] = useState<CalendarEntry | null>(null);
  const [slideDirection, setSlideDirection] = useState(0); // -1 left, 1 right

  const filteredEntries = useMemo(
    () => category === "both" ? calendarEntries : calendarEntries.filter((e) => e.category === category),
    [category]
  );

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

  const prevWeek = () => {
    setSlideDirection(-1);
    const d = new Date(currentWeekStart);
    d.setDate(d.getDate() - 7);
    setCurrentWeekStart(d);
  };
  const nextWeek = () => {
    setSlideDirection(1);
    const d = new Date(currentWeekStart);
    d.setDate(d.getDate() + 7);
    setCurrentWeekStart(d);
  };

  const prevMonth = () => {
    setSlideDirection(-1);
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    setSlideDirection(1);
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const getEntriesForDay = (month: number, day: number) => {
    return filteredEntries.filter(
      (e) => e.month === month && e.day === day
    );
  };

  const weekDays = useMemo(() => {
    const days: { date: Date; day: number; month: number; year: number }[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(currentWeekStart);
      d.setDate(d.getDate() + i);
      days.push({ date: d, day: d.getDate(), month: d.getMonth() + 1, year: d.getFullYear() });
    }
    return days;
  }, [currentWeekStart]);

  const weekLabel = useMemo(() => {
    const first = weekDays[0];
    const last = weekDays[6];
    if (first.month === last.month) {
      return `${MONTH_NAMES_SHORT[first.month - 1]} ${first.day}–${last.day}, ${first.year}`;
    }
    return `${MONTH_NAMES_SHORT[first.month - 1]} ${first.day} – ${MONTH_NAMES_SHORT[last.month - 1]} ${last.day}`;
  }, [weekDays]);

  const weekDaysWithEntries = useMemo(() => {
    return weekDays
      .map((wd) => ({ ...wd, entries: getEntriesForDay(wd.month, wd.day) }))
      .filter((wd) => wd.entries.length > 0);
  }, [weekDays, filteredEntries]);

  const monthKey = `${currentYear}-${currentMonth}`;

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  const isHistorical = category === "nonfiction";

  const isFiction = category === "fiction";

  return (
    <div className={cn("min-h-screen px-3 py-4 md:p-8 theme-runescape transition-colors duration-500", isHistorical ? "bg-[hsl(35,25%,18%)]" : "bg-background")}>
      {/* SVG filter for hand-drawn wobbly edges */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <filter id="fiction-rough-edge">
            <feTurbulence type="turbulence" baseFrequency="0.04" numOctaves="4" seed="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      {/* Themed background */}
      <div
        className={cn("fixed inset-0 z-0 pointer-events-none transition-opacity duration-500", 
          isHistorical ? "opacity-[0.06]" : isFiction ? "opacity-[0.12]" : "opacity-[0.05]"
        )}
        style={{
          backgroundImage: isHistorical
            ? "url(/assets/parchment-bg.png)"
            : isFiction
              ? "url(/assets/runescape-map-bg.png)"
              : "url(/assets/both-theme-bg.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div className={cn(
        "relative z-10 max-w-5xl mx-auto rs-stone-frame rounded-lg p-3 md:p-6",
        isHistorical && "bg-[hsl(33,22%,16%/0.85)] backdrop-blur-sm",
        isFiction && "bg-[hsl(35,30%,14%/0.85)] backdrop-blur-sm"
      )}>
        {/* Header */}
        <div className="flex items-center justify-center mb-3 md:mb-6">
          <CategoryToggle value={category} onChange={setCategory} />
        </div>

        {/* Mobile: Week navigation */}
        <div className="md:hidden flex items-center justify-center gap-2 mb-4">
          <button onClick={prevWeek} className="p-1.5 rounded-lg rs-button">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-display tracking-wide min-w-[180px] text-center rs-gold-text">
            {weekLabel}
          </h1>
          <button onClick={nextWeek} className="p-1.5 rounded-lg rs-button">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Desktop: Month navigation with decorations */}
        <div className="hidden md:flex items-center justify-center gap-3 mb-6">
          <button onClick={prevMonth} className="p-2 rounded-lg rs-button">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <Sparkles className="w-4 h-4 rs-gold-text header-sparkle" />
            <AnimatePresence mode="wait" custom={slideDirection}>
              <motion.h1
                key={monthKey}
                custom={slideDirection}
                initial={{ opacity: 0, y: slideDirection > 0 ? 15 : -15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: slideDirection > 0 ? -15 : 15 }}
                transition={{ duration: 0.25 }}
                className="text-2xl font-display tracking-wide min-w-[200px] text-center rs-gold-text"
              >
                {MONTH_NAMES[currentMonth]} {currentYear}
              </motion.h1>
            </AnimatePresence>
            <Sparkles className="w-4 h-4 rs-gold-text header-sparkle" style={{ animationDelay: "1.5s" }} />
          </div>
          <button onClick={nextMonth} className="p-2 rounded-lg rs-button">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile: Week list view */}
        <div className="md:hidden flex flex-col gap-2">
          {weekDaysWithEntries.length === 0 && (
            <p className="text-center font-body py-8 text-sm rs-gold-text opacity-60">
              No entries this week
            </p>
          )}
          {weekDaysWithEntries.map(({ day, month, entries }) => (
            <div
              key={`${month}-${day}`}
              className="rounded-lg p-3 flex items-center gap-3 rs-card"
            >
              <div className="flex-1 min-w-0">
                <span className="relative inline-block text-sm font-display font-semibold rs-gold-text">
                  {MONTH_NAMES_SHORT[month - 1]} {day}
                  {day === TODAY_DAY && month === TODAY_MONTH + 1 && (
                    <HandDrawnCircle className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] pointer-events-none" />
                  )}
                </span>
                <div className="mt-2 flex flex-col gap-1.5">
                  {entries.map((e) => (
                    <EntryCard key={e.id} entry={e} onClick={() => setSelectedEntry(e)} />
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-1 shrink-0">
                {entries.map((e) => {
                  if (e.image) {
                    return <img key={e.id} src={e.image} alt={e.name} className="w-10 h-10 rounded-lg object-cover bg-secondary" />;
                  }
                  if (e.pixelArtType) {
                    return <PixelArtAvatar key={e.id} characterType={e.pixelArtType} size={40} className="rounded-lg" />;
                  }
                  return (
                    <div key={e.id} className="w-10 h-10 rounded-full border flex items-center justify-center bg-[hsl(33,20%,25%)] border-[hsl(var(--rs-stone))]">
                      <span className="text-[9px] text-muted-foreground">img</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Month grid with glassmorphism */}
        <div className="hidden md:block overflow-hidden">
          <div className="grid grid-cols-7 gap-1 mb-1">
            {DAY_NAMES.map((d) => (
              <div key={d} className="text-center text-xs font-display tracking-widest py-2 rs-gold-text">
                {d}
              </div>
            ))}
          </div>
          <AnimatePresence mode="wait" custom={slideDirection}>
            <motion.div
              key={monthKey}
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="grid grid-cols-7 gap-1"
            >
              {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} className={cn("min-h-[100px] rounded-lg bg-[hsl(30,18%,16%/0.6)] border border-[hsl(var(--rs-stone)/0.2)] calendar-cell calendar-cell-empty backdrop-blur-sm", isFiction && "fiction-ragged")} />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const entries = getEntriesForDay(currentMonth + 1, day);
                const characters = entries.filter((e) => e.type === "character");
                const events = entries.filter((e) => e.type === "event");
                const hasLegendary = entries.some(e => e.legendary);
                return (
                   <div
                    key={day}
                    className={cn(
                      "min-h-[100px] rounded-lg p-1.5 border calendar-cell",
                      entries.length > 0
                        ? cn(
                            "border-[hsl(var(--rs-gold)/0.3)] bg-[hsl(33,25%,22%/0.7)] calendar-cell-active",
                            hasLegendary && "legendary-shimmer"
                          )
                        : "border-[hsl(var(--rs-stone)/0.3)] bg-[hsl(33,22%,18%/0.5)] calendar-cell-empty",
                      isFiction && "fiction-ragged"
                    )}
                  >
                    <span className={cn(
                      "text-xs font-display relative inline-block",
                      entries.length > 0 ? "rs-gold-text" : "text-muted-foreground"
                    )}>
                      {day}
                      {day === TODAY_DAY && currentMonth === TODAY_MONTH && currentYear === TODAY_YEAR && (
                        <HandDrawnCircle className="absolute -inset-1.5 w-[calc(100%+12px)] h-[calc(100%+12px)] pointer-events-none" />
                      )}
                    </span>
                    <div className="mt-1 flex flex-col gap-0.5">
                      {characters.map((c) => (
                        <EntryCard key={c.id} entry={c} onClick={() => setSelectedEntry(c)} />
                      ))}
                      {events.map((e) => (
                        <EntryCard key={e.id} entry={e} onClick={() => setSelectedEntry(e)} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Expanded card overlay */}
      {selectedEntry && (
        <ExpandedCard entry={selectedEntry} onClose={() => setSelectedEntry(null)} />
      )}
    </div>
  );
};

export default ThemeCalendar;
