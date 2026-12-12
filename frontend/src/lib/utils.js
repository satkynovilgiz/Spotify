import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind class names, letting later classes win over earlier
 * conflicting ones (e.g. "p-2" overridden by a passed-in "p-4").
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Format a duration given in seconds as "m:ss" (e.g. 125 -> "2:05").
 */
export function formatDuration(totalSeconds = 0) {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}
