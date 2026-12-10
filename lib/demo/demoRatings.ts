import { ASSESSMENT_CATEGORIES, RATING_LEVELS } from "@/lib/assessmentSchema";

import type { DemoPlayer } from "./demoData";

export interface DemoCategoryScore {
  id: string;
  name: string;
  average: number;
  skills: Array<{ id: string; name: string; rating: number; previous: number }>;
}

/** Small deterministic hash so every visitor sees the same sample ratings. */
function seeded(text: string): number {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) / 4294967295;
}

function clampRating(value: number): number {
  return Math.max(1, Math.min(5, Math.round(value)));
}

export function getDemoScores(player: DemoPlayer): DemoCategoryScore[] {
  return ASSESSMENT_CATEGORIES.map((category) => {
    const skills = category.skills.map((skill) => {
      const base = 2.2 + seeded(`${player.id}-${skill.id}`) * 2.6;
      const growth = seeded(`${skill.id}-${player.id}-growth`) > 0.45 ? 1 : 0;
      const rating = clampRating(base);
      return {
        id: skill.id,
        name: skill.name,
        rating,
        previous: clampRating(rating - growth),
      };
    });
    const average = skills.reduce((sum, s) => sum + s.rating, 0) / skills.length;
    return { id: category.id, name: category.name, average, skills };
  });
}

export function getDemoOverall(player: DemoPlayer): number {
  const scores = getDemoScores(player);
  return scores.reduce((sum, c) => sum + c.average, 0) / scores.length;
}

export function getRatingLevel(value: number) {
  return RATING_LEVELS[clampRating(value) - 1];
}
