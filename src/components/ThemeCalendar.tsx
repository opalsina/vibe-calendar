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
const DAY_NAMES_SHORT = ["S", "M", "T", "W", "T", "F", "S"];

const ThemeCalendar = () => {
  const [category, setCategory] = useState<Category>("fiction");
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedEntry, setSelectedEntry] = useState<CalendarEntry | null>(null);

  const filteredEntries = useMemo(
    () => calendarEntries.filter((e) => e.category === category),
    [category]
  );

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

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

  const getEntriesForDay = (day: number) => {
    return filteredEntries.filter(
      (e) => e.month === currentMonth + 1 && e.day === day
    );
  };

  // Collect days that have entries for the list view
  const daysWithEntries = useMemo(() => {
    const days: { day: number; entries: CalendarEntry[] }[] = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const entries = getEntriesForDay(d);
      if (entries.length > 0) {
        days.push({ day: d, entries });
      }
    }
    return days;
  }, [filteredEntries, currentMonth, daysInMonth]);

  const isFiction = category === "fiction";

  return (
    <div className="min-h-screen bg-background px-3 py-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-3 mb-4 md:flex-row md:items-center md:justify-between md:mb-6">
          <CategoryToggle value={category} onChange={setCategory} />
          <div className="flex items-center justify-center gap-2 md:gap-3">
            <button onClick={prevMonth} className="p-1.5 md:p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h1 className="text-lg md:text-2xl font-display tracking-wide text-foreground min-w-[160px] md:min-w-[200px] text-center">
              <span className="md:hidden">{MONTH_NAMES_SHORT[currentMonth]} {currentYear}</span>
              <span className="hidden md:inline">{MONTH_NAMES[currentMonth]} {currentYear}</span>
            </h1>
            <button onClick={nextMonth} className="p-1.5 md:p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile: List view of days with entries */}
        <div className="md:hidden flex flex-col gap-2">
          {daysWithEntries.length === 0 && (
            <p className="text-center text-muted-foreground font-body py-8 text-sm">
              No entries this month
            </p>
          )}
          {daysWithEntries.map(({ day, entries }) => (
            <div
              key={day}
              className={cn(
                "rounded-lg border border-border/50 bg-card/50 p-3",
                isFiction ? "border-fiction/20" : "border-nonfiction/20"
              )}
            >
              <span className={cn(
                "text-sm font-display font-semibold",
                isFiction ? "text-fiction" : "text-nonfiction"
              )}>
                {MONTH_NAMES_SHORT[currentMonth]} {day}
              </span>
              <div className="mt-2 flex flex-col gap-1.5">
                {entries.map((e) => (
                  <EntryCard key={e.id} entry={e} onClick={() => setSelectedEntry(e)} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Full calendar grid */}
        <div className="hidden md:block">
          {/* Day headers */}
          <div className="grid grid-cols-7 gap-1 mb-1">
            {DAY_NAMES.map((d) => (
              <div key={d} className="text-center text-xs font-display tracking-widest text-muted-foreground py-2">
                {d}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} className="min-h-[100px] rounded-lg bg-secondary/30" />
            ))}

            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const entries = getEntriesForDay(day);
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
      </div>

      {/* Expanded card overlay */}
      {selectedEntry && (
        <ExpandedCard entry={selectedEntry} onClose={() => setSelectedEntry(null)} />
      )}
    </div>
  );
};

export default ThemeCalendar;
