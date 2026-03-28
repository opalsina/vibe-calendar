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

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const ThemeCalendar = () => {
  const [category, setCategory] = useState<Category>("fiction");
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth()); // 0-indexed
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

  const isFiction = category === "fiction";

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <CategoryToggle value={category} onChange={setCategory} />
          <div className="flex items-center gap-3">
            <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl md:text-2xl font-display tracking-wide text-foreground min-w-[200px] text-center">
              {MONTH_NAMES[currentMonth]} {currentYear}
            </h1>
            <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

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
          {/* Empty cells for offset */}
          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} className="min-h-[100px] rounded-lg bg-secondary/30" />
          ))}

          {/* Day cells */}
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

      {/* Expanded card overlay */}
      {selectedEntry && (
        <ExpandedCard entry={selectedEntry} onClose={() => setSelectedEntry(null)} />
      )}
    </div>
  );
};

export default ThemeCalendar;
