import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Minimal controlled modal dialog (no Radix dependency). Closes on Escape
 * or a click on the overlay.
 */
export function Dialog({ open, onOpenChange, title, description, className, children }) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onOpenChange?.(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onOpenChange?.(false);
      }}
    >
      <div
        className={cn(
          "w-full max-w-md rounded-lg border border-base-border bg-base-elevated p-6 shadow-xl",
          className
        )}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            {title && <h2 className="text-lg font-bold text-white">{title}</h2>}
            {description && (
              <p className="mt-1 text-sm text-text-subdued">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onOpenChange?.(false)}
            className="rounded-full p-1 text-text-subdued hover:bg-white/10 hover:text-white"
            aria-label="Close dialog"
          >
            <X className="size-4" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body
  );
}
