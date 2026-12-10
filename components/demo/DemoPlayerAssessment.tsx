import { TrendingUp } from "lucide-react";

import { DEMO_PLAYERS } from "@/lib/demo/demoData";
import { getDemoOverall, getDemoScores, getRatingLevel } from "@/lib/demo/demoRatings";

import { RatingBar } from "./RatingBar";

interface DemoPlayerAssessmentProps {
  playerId: string;
  /** Show every skill, or only the category averages (used in the landing preview). */
  isCompact?: boolean;
}

export function DemoPlayerAssessment({ playerId, isCompact = false }: DemoPlayerAssessmentProps) {
  const player = DEMO_PLAYERS.find((p) => p.id === playerId) ?? DEMO_PLAYERS[0];
  const scores = getDemoScores(player);
  const overall = getDemoOverall(player);
  const improved = scores.flatMap((c) => c.skills).filter((s) => s.rating > s.previous).length;

  return (
    <section aria-labelledby="demo-player-heading" className="rounded-xl border bg-card">
      <header className="flex items-start gap-3 border-b p-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground tabular-nums">
          {player.number}
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="demo-player-heading" className="truncate text-lg font-semibold">
            {player.name}
          </h2>
          <p className="text-sm text-muted-foreground">
            {player.position} · Age {player.age} · Assessed Nov 22, 2026
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold tabular-nums text-primary">{overall.toFixed(1)}</p>
          <p className="text-xs text-muted-foreground">{getRatingLevel(overall).label}</p>
        </div>
      </header>

      <p className="flex items-center gap-2 border-b px-4 py-2 text-sm text-muted-foreground">
        <TrendingUp className="h-4 w-4 text-primary" aria-hidden />
        Up in {improved} skills since the September assessment
      </p>

      <div className="space-y-5 p-4">
        {scores.map((category) => (
          <div key={category.id}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold">{category.name}</h3>
            </div>
            <RatingBar value={category.average} />
            {!isCompact && (
              <ul className="mt-3 space-y-2 border-l pl-3">
                {category.skills.map((skill) => (
                  <li key={skill.id} className="grid grid-cols-[1fr_auto] items-center gap-3 text-sm">
                    <span className="min-w-0 text-muted-foreground">{skill.name}</span>
                    <span className="flex items-center gap-1 font-medium tabular-nums">
                      {skill.rating > skill.previous && (
                        <span className="text-xs text-primary" aria-label={`up from ${skill.previous}`}>
                          ▲
                        </span>
                      )}
                      {skill.rating}/5
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {!isCompact && (
        <div className="border-t p-4 text-sm">
          <h3 className="mb-1 font-semibold">Coach notes</h3>
          <p className="text-muted-foreground">
            Reads the game well and communicates more each week. Next focus: first touch under
            pressure and using the weak foot in tight spaces.
          </p>
        </div>
      )}
    </section>
  );
}
