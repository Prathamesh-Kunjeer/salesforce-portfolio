"use client";

import { useCallback, useRef, type HTMLAttributes } from "react";
import { cn } from "@/src/lib/utils";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  spotlight?: boolean;
}

export function Card({
  className,
  spotlight = true,
  children,
  onMouseMove,
  ...props
}: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (spotlight && cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        cardRef.current.style.setProperty("--mouse-x", `${x}px`);
        cardRef.current.style.setProperty("--mouse-y", `${y}px`);
      }
      onMouseMove?.(e);
    },
    [spotlight, onMouseMove]
  );

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "spotlight-card group relative overflow-hidden rounded-xl border border-border/80 bg-surface/90 backdrop-blur-md p-6 shadow-sm shadow-black/5 transition-all duration-300 ease-out will-change-transform dark:border-white/10 dark:bg-surface/70 dark:shadow-black/20",
        className
      )}
      {...props}
    >
      {spotlight ? (
        <>
          {/* Subtle radial spotlight fill */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(420px circle at var(--mouse-x, -999px) var(--mouse-y, -999px), color-mix(in srgb, var(--accent) 12%, transparent), transparent 65%)`,
            }}
          />
          {/* Glowing border spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-xl border border-accent/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              maskImage: `radial-gradient(240px circle at var(--mouse-x, -999px) var(--mouse-y, -999px), black 20%, transparent 80%)`,
              WebkitMaskImage: `radial-gradient(240px circle at var(--mouse-x, -999px) var(--mouse-y, -999px), black 20%, transparent 80%)`,
            }}
          />
        </>
      ) : null}
      {children}
    </div>
  );
}
