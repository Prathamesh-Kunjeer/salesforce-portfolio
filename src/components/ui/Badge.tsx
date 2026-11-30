import type { ReactNode } from "react";
import { cn } from "@/src/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border/70 bg-surface-muted/70 backdrop-blur-sm px-2.5 py-0.5 text-xs font-medium text-muted-foreground shadow-xs transition-all duration-200 hover:border-accent/40 hover:text-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
