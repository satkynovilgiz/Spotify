import { cn } from "@/lib/utils";

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        "h-9 w-full rounded-md border border-base-border bg-base-highlight px-3 text-sm text-white placeholder:text-text-subdued focus:border-brand focus:outline-none",
        className
      )}
      {...props}
    />
  );
}

export function Label({ className, children, ...props }) {
  return (
    <label className={cn("mb-1.5 block text-sm font-medium text-text-subdued", className)} {...props}>
      {children}
    </label>
  );
}

export function Select({ className, children, ...props }) {
  return (
    <select
      className={cn(
        "h-9 w-full rounded-md border border-base-border bg-base-highlight px-3 text-sm text-white focus:border-brand focus:outline-none",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
