"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, ClipboardList, MessageSquare, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DEMO_PLAYERS, DEMO_TEAM } from "@/lib/demo/demoData";

import { DemoMessages } from "./DemoMessages";
import { DemoPlayerAssessment } from "./DemoPlayerAssessment";
import { DemoRoster } from "./DemoRoster";
import { DemoSchedule } from "./DemoSchedule";

type Tab = "roster" | "player" | "schedule" | "messages";

const TABS: Array<{ id: Tab; label: string; icon: typeof Users }> = [
  { id: "roster", label: "Roster", icon: Users },
  { id: "player", label: "Assessment", icon: ClipboardList },
  { id: "schedule", label: "Schedule", icon: CalendarDays },
  { id: "messages", label: "Messages", icon: MessageSquare },
];

/** Read-only tour of a sample team, built entirely from static data. */
export function DemoApp() {
  const [tab, setTab] = useState<Tab>("roster");
  const [playerId, setPlayerId] = useState(DEMO_PLAYERS[7].id);

  const selectPlayer = (id: string) => {
    setPlayerId(id);
    setTab("player");
  };

  return (
    <div className="min-h-screen pb-20 md:pb-10">
      <div className="bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground">
        You&apos;re viewing a read-only demo team with sample data.
      </div>

      <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Link href="/" className="rounded font-bold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            FormUp
          </Link>
          <div className="min-w-0 flex-1 border-l pl-3">
            <p className="truncate text-sm font-semibold">{DEMO_TEAM.name}</p>
            <p className="truncate text-xs text-muted-foreground">
              {DEMO_TEAM.ageGroup} · {DEMO_TEAM.season}
            </p>
          </div>
          <Button asChild size="sm" className="h-10">
            <Link href="/#get-started">Sign up free</Link>
          </Button>
        </div>
        <nav aria-label="Demo sections" className="mx-auto hidden max-w-6xl gap-1 px-4 md:flex">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              aria-current={tab === id ? "page" : undefined}
              className={cn(
                "flex items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                tab === id ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-4 md:py-6">
        {(tab === "roster" || tab === "player") && (
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div className={cn(tab === "player" && "hidden lg:block")}>
              <DemoRoster selectedId={playerId} onSelect={selectPlayer} />
            </div>
            <div className={cn(tab === "roster" && "hidden lg:block")}>
              <DemoPlayerAssessment playerId={playerId} />
            </div>
          </div>
        )}
        {tab === "schedule" && (
          <div className="mx-auto max-w-3xl">
            <DemoSchedule />
          </div>
        )}
        {tab === "messages" && <DemoMessages />}
      </main>

      <nav
        aria-label="Demo sections"
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            aria-current={tab === id ? "page" : undefined}
            className={cn(
              "flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
              tab === id ? "text-primary" : "text-muted-foreground"
            )}
          >
            <Icon className="h-5 w-5" aria-hidden />
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
