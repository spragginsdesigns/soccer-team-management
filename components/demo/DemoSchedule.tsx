import { CalendarDays, MapPin } from "lucide-react";

import { cn } from "@/lib/utils";
import { DEMO_EVENTS, type DemoEventType } from "@/lib/demo/demoData";

const TYPE_STYLES: Record<DemoEventType, { label: string; className: string }> = {
  game: { label: "Game", className: "bg-primary text-primary-foreground" },
  practice: { label: "Practice", className: "bg-chart-2/20 text-chart-2" },
  meeting: { label: "Meeting", className: "bg-chart-4/20 text-chart-4" },
};

function eventDate(dayOffset: number) {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  return {
    weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
    day: date.getDate(),
    month: date.toLocaleDateString("en-US", { month: "short" }),
  };
}

export function DemoSchedule() {
  return (
    <section aria-labelledby="demo-schedule-heading" className="rounded-xl border bg-card">
      <header className="flex items-center gap-2 border-b px-4 py-3">
        <CalendarDays className="h-4 w-4 text-primary" aria-hidden />
        <h2 id="demo-schedule-heading" className="font-semibold">
          Upcoming schedule
        </h2>
      </header>
      <ol className="divide-y">
        {DEMO_EVENTS.map((event) => {
          const date = eventDate(event.dayOffset);
          const type = TYPE_STYLES[event.type];
          return (
            <li key={event.id} className="flex gap-4 p-4">
              <div
                className="flex w-12 shrink-0 flex-col items-center rounded-lg bg-secondary py-1.5"
                suppressHydrationWarning
              >
                <span className="text-[11px] uppercase text-muted-foreground" suppressHydrationWarning>
                  {date.weekday}
                </span>
                <span className="text-lg font-bold leading-tight tabular-nums" suppressHydrationWarning>
                  {date.day}
                </span>
                <span className="text-[11px] text-muted-foreground" suppressHydrationWarning>
                  {date.month}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={cn("rounded px-1.5 py-0.5 text-xs font-semibold", type.className)}>
                    {type.label}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {event.start} - {event.end}
                  </span>
                </div>
                <p className="mt-1 font-medium">{event.title}</p>
                <p className="mt-0.5 flex items-start gap-1 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                  {event.location}
                </p>
                {event.notes && <p className="mt-1 text-sm">{event.notes}</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
