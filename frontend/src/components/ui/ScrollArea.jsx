import { cn } from "@/lib/utils";

/**
 * Lightweight stand-in for a Radix-style scroll area: a plain scrollable
 * div styled with a thin, Spotify-like scrollbar.
 */
export function ScrollArea({ className, children, ...props }) {
  return (
    <div className={cn("overflow-y-auto scrollbar-thin", className)} {...props}>
      {children}
    </div>
  );
}
