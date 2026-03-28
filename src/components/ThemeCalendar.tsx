import { useState, useMemo } from "react";
import { CalendarEntry, calendarEntries, Category } from "@/data/calendarData";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CategoryToggle from "@/components/CategoryToggle";
import EntryCard from "@/components/EntryCard";
import ExpandedCard from "@/components/ExpandedCard";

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

  const filteredEntries = useMemo(
    () => category === "both" ? calendarEntries : calendarEntries.filter((e) => e.category === category),
    [category]
  );

  const isRunescape = category === "fiction";

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

  const prevWeek = () => {
    const d = new Date(currentWeekStart);
    d.setDate(d.getDate() - 7);
    setCurrentWeekStart(d);
  };
  const nextWeek = () => {
    const d = new Date(currentWeekStart);
    d.setDate(d.getDate() + 7);
    setCurrentWeekStart(d);
  };

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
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

  const isFiction = category === "fiction" || category === "both";

  return (
    <div className={cn(
      "min-h-screen px-3 py-4 md:p-8 transition-all duration-500",
      isRunescape ? "theme-runescape bg-background" : "bg-background"
    )}>
      <div className={cn(
        "max-w-5xl mx-auto",
        isRunescape && "rs-stone-frame rounded-lg p-3 md:p-6"
      )}>
        {/* Header */}
        <div className="flex items-center justify-center mb-3 md:mb-6">
          <CategoryToggle value={category} onChange={setCategory} isRunescape={isRunescape} />
        </div>

        {/* Mobile: Week navigation */}
        <div className="md:hidden flex items-center justify-center gap-2 mb-4">
          <button onClick={prevWeek} className={cn(
            "p-1.5 rounded-lg transition-colors",
            isRunescape ? "rs-button" : "hover:bg-secondary text-muted-foreground hover:text-foreground"
          )}>
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className={cn(
            "text-lg font-display tracking-wide min-w-[180px] text-center",
            isRunescape ? "rs-gold-text" : "text-foreground"
          )}>
            {weekLabel}
          </h1>
          <button onClick={nextWeek} className={cn(
            "p-1.5 rounded-lg transition-colors",
            isRunescape ? "rs-button" : "hover:bg-secondary text-muted-foreground hover:text-foreground"
          )}>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Desktop: Month navigation */}
        <div className="hidden md:flex items-center justify-center gap-3 mb-6">
          <button onClick={prevMonth} className={cn(
            "p-2 rounded-lg transition-colors",
            isRunescape ? "rs-button" : "hover:bg-secondary text-muted-foreground hover:text-foreground"
          )}>
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className={cn(
            "text-2xl font-display tracking-wide min-w-[200px] text-center",
            isRunescape ? "rs-gold-text" : "text-foreground"
          )}>
            {MONTH_NAMES[currentMonth]} {currentYear}
          </h1>
          <button onClick={nextMonth} className={cn(
            "p-2 rounded-lg transition-colors",
            isRunescape ? "rs-button" : "hover:bg-secondary text-muted-foreground hover:text-foreground"
          )}>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile: Week list view */}
        <div className="md:hidden flex flex-col gap-2">
          {weekDaysWithEntries.length === 0 && (
            <p className={cn(
              "text-center font-body py-8 text-sm",
              isRunescape ? "rs-gold-text opacity-60" : "text-muted-foreground"
            )}>
              No entries this week
            </p>
          )}
          {weekDaysWithEntries.map(({ day, month, entries }) => (
            <div
              key={`${month}-${day}`}
              className={cn(
                "rounded-lg p-3 flex items-center gap-3",
                isRunescape
                  ? "rs-card"
                  : "border border-border/50 bg-card/50",
                !isRunescape && (isFiction ? "border-fiction/20" : "border-nonfiction/20")
              )}
            >
              <div className="flex-1 min-w-0">
                <span className={cn(
                  "text-sm font-display font-semibold",
                  isRunescape ? "rs-gold-text" : (isFiction ? "text-fiction" : "text-nonfiction")
                )}>
                  {MONTH_NAMES_SHORT[month - 1]} {day}
                </span>
                <div className="mt-2 flex flex-col gap-1.5">
                  {entries.map((e) => (
                    <EntryCard key={e.id} entry={e} onClick={() => setSelectedEntry(e)} isRunescape={isRunescape} />
                  ))}
                </div>
              </div>
              {(() => {
                const imgEntry = entries.find(e => e.image);
                return imgEntry?.image ? (
                  <img src={imgEntry.image} alt={imgEntry.name} className="w-10 h-10 rounded-lg object-cover shrink-0 bg-secondary" />
                ) : (
                  <div className={cn(
                    "w-10 h-10 rounded-full border flex items-center justify-center shrink-0",
                    isRunescape
                      ? "bg-[hsl(33,20%,25%)] border-[hsl(var(--rs-stone))]"
                      : "bg-secondary/60",
                    !isRunescape && (isFiction ? "border-fiction/40" : "border-nonfiction/40")
                  )}>
                    <span className="text-[9px] text-muted-foreground">img</span>
                  </div>
                );
              })()}
            </div>
          ))}
        </div>

        {/* Desktop: Month grid */}
        <div className="hidden md:block">
          <div className="grid grid-cols-7 gap-1 mb-1">
            {DAY_NAMES.map((d) => (
              <div key={d} className={cn(
                "text-center text-xs font-display tracking-widest py-2",
                isRunescape ? "rs-gold-text" : "text-muted-foreground"
              )}>
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} className={cn(
                "min-h-[100px] rounded-lg",
                isRunescape ? "bg-[hsl(30,18%,16%)] border border-[hsl(var(--rs-stone)/0.3)]" : "bg-secondary/30"
              )} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const entries = getEntriesForDay(currentMonth + 1, day);
              const characters = entries.filter((e) => e.type === "character");
              const events = entries.filter((e) => e.type === "event");
              return (
                <div
                  key={day}
                  className={cn(
                    "min-h-[100px] rounded-lg p-1.5 transition-colors",
                    isRunescape
                      ? cn(
                          "border border-[hsl(var(--rs-stone)/0.5)] bg-[hsl(33,22%,18%)]",
                          entries.length > 0 && "border-[hsl(var(--rs-gold)/0.4)] bg-[hsl(33,25%,22%)]"
                        )
                      : cn(
                          "border border-border/50 bg-card/50",
                          entries.length > 0 && (isFiction ? "border-fiction/20" : "border-nonfiction/20")
                        )
                  )}
                >
                  <span className={cn(
                    "text-xs font-display",
                    isRunescape
                      ? (entries.length > 0 ? "rs-gold-text" : "text-muted-foreground")
                      : (entries.length > 0
                        ? (isFiction ? "text-fiction" : "text-nonfiction")
                        : "text-muted-foreground")
                  )}>
                    {day}
                  </span>
                  <div className="mt-1 flex flex-col gap-0.5">
                    {characters.map((c) => (
                      <EntryCard key={c.id} entry={c} onClick={() => setSelectedEntry(c)} isRunescape={isRunescape} />
                    ))}
                    {events.map((e) => (
                      <EntryCard key={e.id} entry={e} onClick={() => setSelectedEntry(e)} isRunescape={isRunescape} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Expanded card overlay */}
      {selectedEntry && (
        <ExpandedCard entry={selectedEntry} onClose={() => setSelectedEntry(null)} isRunescape={isRunescape} />
      )}
    </div>
  );
};

export default ThemeCalendar;
