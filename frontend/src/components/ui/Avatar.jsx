import { useState } from "react";
import { cn } from "@/lib/utils";

export function Avatar({ src, alt = "", className }) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-full bg-zinc-700 text-xs font-semibold text-white",
          className
        )}
        aria-label={alt}
      >
        {alt?.charAt(0)?.toUpperCase() || "?"}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setErrored(true)}
      className={cn("rounded-full object-cover", className)}
    />
  );
}
