import { useState, useMemo } from "react";
import { CalendarEntry, calendarEntries, Category } from "@/data/calendarData";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CategoryToggle from "@/components/CategoryToggle";
import ViewToggle, { ViewMode } from "@/components/ViewToggle";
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
const DAY_NAMES_SHORT = ["S", "M", "T", "W", "T", "F", "S"];

const ThemeCalendar = () => {
  const [category, setCategory] = useState<Category>("fiction");
  const [viewMode, setViewMode] = useState<ViewMode>("week");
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
    () => calendarEntries.filter((e) => e.category === category),
    [category]
  );

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

  // Week navigation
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

  // Week days array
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

  // Collect days with entries for week list view
  const weekDaysWithEntries = useMemo(() => {
    return weekDays
      .map((wd) => ({ ...wd, entries: getEntriesForDay(wd.month, wd.day) }))
      .filter((wd) => wd.entries.length > 0);
  }, [weekDays, filteredEntries]);

  // Month list entries (for mobile week-style list in month mode — not used, we use grid)
  const daysWithEntries = useMemo(() => {
    const days: { day: number; entries: CalendarEntry[] }[] = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const entries = getEntriesForDay(currentMonth + 1, d);
      if (entries.length > 0) {
        days.push({ day: d, entries });
      }
    }
    return days;
  }, [filteredEntries, currentMonth, daysInMonth]);

  const isFiction = category === "fiction";

  const handlePrev = viewMode === "week" ? prevWeek : prevMonth;
  const handleNext = viewMode === "week" ? nextWeek : nextMonth;
  const navLabel = viewMode === "week" ? weekLabel : (
    <>
      <span className="md:hidden">{MONTH_NAMES_SHORT[currentMonth]} {currentYear}</span>
      <span className="hidden md:inline">{MONTH_NAMES[currentMonth]} {currentYear}</span>
    </>
  );

  return (
    <div className="min-h-screen bg-background px-3 py-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-center mb-3 md:mb-6">
          <CategoryToggle value={category} onChange={setCategory} />
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-2 md:gap-3 mb-4 md:mb-6">
          <button onClick={handlePrev} className="p-1.5 md:p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg md:text-2xl font-display tracking-wide text-foreground min-w-[180px] md:min-w-[200px] text-center">
            {navLabel}
          </h1>
          <button onClick={handleNext} className="p-1.5 md:p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* ==================== WEEK VIEW ==================== */}
        {viewMode === "week" && (
          <>
            {/* Mobile: list view */}
            <div className="md:hidden flex flex-col gap-2">
              {weekDaysWithEntries.length === 0 && (
                <p className="text-center text-muted-foreground font-body py-8 text-sm">
                  No entries this week
                </p>
              )}
              {weekDaysWithEntries.map(({ day, month, entries }) => (
                <div
                  key={`${month}-${day}`}
                  className={cn(
                    "rounded-lg border border-border/50 bg-card/50 p-3 flex items-center gap-3",
                    isFiction ? "border-fiction/20" : "border-nonfiction/20"
                  )}
                >
                  <div className="flex-1 min-w-0">
                    <span className={cn(
                      "text-sm font-display font-semibold",
                      isFiction ? "text-fiction" : "text-nonfiction"
                    )}>
                      {MONTH_NAMES_SHORT[month - 1]} {day}
                    </span>
                    <div className="mt-2 flex flex-col gap-1.5">
                      {entries.map((e) => (
                        <EntryCard key={e.id} entry={e} onClick={() => setSelectedEntry(e)} />
                      ))}
                    </div>
                  </div>
                  {(() => {
                    const imgEntry = entries.find(e => e.image);
                    return imgEntry?.image ? (
                      <img src={imgEntry.image} alt={imgEntry.name} className="w-10 h-10 rounded-full object-cover shrink-0" />
                    ) : (
                      <div className={cn(
                        "w-10 h-10 rounded-full bg-secondary/60 border flex items-center justify-center shrink-0",
                        isFiction ? "border-fiction/40" : "border-nonfiction/40"
                      )}>
                        <span className="text-[9px] text-muted-foreground">img</span>
                      </div>
                    );
                  })()}
                </div>
              ))}
            </div>

            {/* Desktop: week grid */}
            <div className="hidden md:block">
              <div className="grid grid-cols-7 gap-1 mb-1">
                {DAY_NAMES.map((d) => (
                  <div key={d} className="text-center text-xs font-display tracking-widest text-muted-foreground py-2">
                    {d}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {weekDays.map((wd) => {
                  const entries = getEntriesForDay(wd.month, wd.day);
                  const characters = entries.filter((e) => e.type === "character");
                  const events = entries.filter((e) => e.type === "event");
                  return (
                    <div
                      key={`${wd.month}-${wd.day}`}
                      className={cn(
                        "min-h-[100px] rounded-lg border border-border/50 bg-card/50 p-1.5 transition-colors",
                        entries.length > 0 && (isFiction ? "border-fiction/20" : "border-nonfiction/20")
                      )}
                    >
                      <span className={cn(
                        "text-xs font-display",
                        entries.length > 0
                          ? (isFiction ? "text-fiction" : "text-nonfiction")
                          : "text-muted-foreground"
                      )}>
                        {wd.day}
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
              </div>
            </div>
          </>
        )}

        {/* ==================== MONTH VIEW ==================== */}
        {viewMode === "month" && (
          <>
            {/* Mobile: compact grid with dot indicators */}
            <div className="md:hidden">
              <div className="grid grid-cols-7 gap-1 mb-1">
                {DAY_NAMES_SHORT.map((d, i) => (
                  <div key={`${d}-${i}`} className="text-center text-[10px] font-display tracking-widest text-muted-foreground py-1">
                    {d}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square rounded-md bg-secondary/20" />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const entries = getEntriesForDay(currentMonth + 1, day);
                  const hasEntries = entries.length > 0;
                  return (
                    <button
                      key={day}
                      onClick={() => {
                        if (entries.length === 1) {
                          setSelectedEntry(entries[0]);
                        }
                      }}
                      className={cn(
                        "aspect-square rounded-md border border-border/30 bg-card/40 relative p-1 transition-colors",
                        hasEntries && (isFiction ? "border-fiction/30" : "border-nonfiction/30"),
                        hasEntries && "active:bg-card/80"
                      )}
                    >
                      <span className={cn(
                        "text-[10px] font-display leading-none absolute top-1 left-1",
                        hasEntries
                          ? (isFiction ? "text-fiction" : "text-nonfiction")
                          : "text-muted-foreground"
                      )}>
                        {day}
                      </span>
                      {hasEntries && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          {(() => {
                            const imgEntry = entries.find(e => e.image);
                            return imgEntry?.image ? (
                              <img
                                src={imgEntry.image}
                                alt={imgEntry.name}
                                onClick={(ev) => { ev.stopPropagation(); setSelectedEntry(imgEntry); }}
                                className="w-6 h-6 rounded-full object-cover cursor-pointer"
                              />
                            ) : (
                              <div
                                onClick={(ev) => {
                                  ev.stopPropagation();
                                  if (entries.length === 1) setSelectedEntry(entries[0]);
                                }}
                                className={cn(
                                  "w-6 h-6 rounded-full bg-secondary/60 border flex items-center justify-center cursor-pointer",
                                  isFiction ? "border-fiction/40" : "border-nonfiction/40"
                                )}
                              >
                                <span className="text-[8px] text-muted-foreground">img</span>
                              </div>
                            );
                          })()}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Desktop: full calendar grid */}
            <div className="hidden md:block">
              <div className="grid grid-cols-7 gap-1 mb-1">
                {DAY_NAMES.map((d) => (
                  <div key={d} className="text-center text-xs font-display tracking-widest text-muted-foreground py-2">
                    {d}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} className="min-h-[100px] rounded-lg bg-secondary/30" />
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
                        "min-h-[100px] rounded-lg border border-border/50 bg-card/50 p-1.5 transition-colors",
                        entries.length > 0 && (isFiction ? "border-fiction/20" : "border-nonfiction/20")
                      )}
                    >
                      <span className={cn(
                        "text-xs font-display",
                        entries.length > 0
                          ? (isFiction ? "text-fiction" : "text-nonfiction")
                          : "text-muted-foreground"
                      )}>
                        {day}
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
              </div>
            </div>
          </>
        )}
        <div className="flex items-center justify-center mt-4 md:mt-6">
          <ViewToggle value={viewMode} onChange={setViewMode} />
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
