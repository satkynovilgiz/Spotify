import { cn } from "@/lib/utils";

const VARIANTS = {
  default: "bg-white text-black hover:scale-105",
  ghost: "bg-transparent text-text-subdued hover:text-white hover:bg-white/10",
  outline: "bg-transparent text-white border border-zinc-600 hover:border-white",
  destructive: "bg-transparent text-red-500 hover:bg-red-500/10",
};

const SIZES = {
  default: "h-9 px-4 text-sm",
  sm: "h-8 px-3 text-xs",
  lg: "h-11 px-6 text-sm",
  icon: "h-9 w-9",
};

/**
 * Minimal, Spotify-flavored button. Not a full shadcn/ui copy - just
 * enough variants/sizes for this project's screens.
 */
export function Button({
  className,
  variant = "default",
  size = "default",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50",
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...props}
    />
  );
}
