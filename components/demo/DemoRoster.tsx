import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { DEMO_PLAYERS } from "@/lib/demo/demoData";
import { getDemoOverall } from "@/lib/demo/demoRatings";

import { RatingBar } from "./RatingBar";

interface DemoRosterProps {
  selectedId?: string;
  onSelect: (playerId: string) => void;
}

const POSITION_ORDER = { GK: 0, DEF: 1, MID: 2, FWD: 3 } as const;

export function DemoRoster({ selectedId, onSelect }: DemoRosterProps) {
  const players = [...DEMO_PLAYERS].sort(
    (a, b) => POSITION_ORDER[a.position] - POSITION_ORDER[b.position] || a.number - b.number
  );

  return (
    <section aria-labelledby="demo-roster-heading" className="rounded-xl border bg-card">
      <header className="flex items-baseline justify-between border-b px-4 py-3">
        <h2 id="demo-roster-heading" className="font-semibold">
          Roster
        </h2>
        <span className="text-sm text-muted-foreground">{players.length} players</span>
      </header>
      <ul className="divide-y">
        {players.map((player) => {
          const isSelected = player.id === selectedId;
          return (
            <li key={player.id}>
              <button
                type="button"
                onClick={() => onSelect(player.id)}
                aria-current={isSelected ? "true" : undefined}
                className={cn(
                  "flex min-h-14 w-full items-center gap-3 px-4 py-2 text-left transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                  isSelected && "bg-accent"
                )}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold tabular-nums">
                  {player.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{player.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {player.position} · Age {player.age}
                  </span>
                </span>
                <RatingBar value={getDemoOverall(player)} showLabel={false} className="w-28 sm:w-40" />
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
