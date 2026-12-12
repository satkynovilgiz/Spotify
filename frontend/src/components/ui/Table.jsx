import { cn } from "@/lib/utils";

export function Table({ className, children }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={cn("w-full text-left text-sm", className)}>{children}</table>
    </div>
  );
}

export function TableHeader({ children }) {
  return <thead className="border-b border-base-border text-text-subdued">{children}</thead>;
}

export function TableBody({ children }) {
  return <tbody className="divide-y divide-base-border/60">{children}</tbody>;
}

export function TableRow({ className, children, ...props }) {
  return (
    <tr className={cn("hover:bg-white/5", className)} {...props}>
      {children}
    </tr>
  );
}

export function TableHead({ className, children }) {
  return <th className={cn("py-2 pr-4 font-medium", className)}>{children}</th>;
}

export function TableCell({ className, children, ...props }) {
  return (
    <td className={cn("py-3 pr-4 align-middle", className)} {...props}>
      {children}
    </td>
  );
}
