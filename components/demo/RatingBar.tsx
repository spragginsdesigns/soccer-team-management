import { cn } from "@/lib/utils";
import { getRatingLevel } from "@/lib/demo/demoRatings";

interface RatingBarProps {
  value: number;
  showLabel?: boolean;
  className?: string;
}

/** Horizontal 1-5 meter with the rating level's color and label. */
export function RatingBar({ value, showLabel = true, className }: RatingBarProps) {
  const level = getRatingLevel(value);
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className="h-2 flex-1 overflow-hidden rounded-full bg-muted"
        role="meter"
        aria-valuemin={1}
        aria-valuemax={5}
        aria-valuenow={Number(value.toFixed(1))}
        aria-label={`${value.toFixed(1)} of 5, ${level.label}`}
      >
        <div className={cn("h-full rounded-full", level.colorClass)} style={{ width: `${(value / 5) * 100}%` }} />
      </div>
      <span className="w-8 text-right text-sm font-semibold tabular-nums">{value.toFixed(1)}</span>
      {showLabel && (
        <span className="hidden w-32 text-xs text-muted-foreground sm:inline">{level.label}</span>
      )}
    </div>
  );
}
