"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  value: number | string;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

export function AnimatedCounter({
  value,
  duration = 1600,
  className,
  prefix: manualPrefix,
  suffix: manualSuffix,
}: AnimatedCounterProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [displayValue, setDisplayValue] = useState<string>(() => {
    return typeof value === "number" ? "0" : String(value);
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const frameId = requestAnimationFrame(() => {
        setDisplayValue(String(value));
      });
      return () => cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          observer.disconnect();

          let num = 0;
          let prefix = manualPrefix ?? "";
          let suffix = manualSuffix ?? "";
          let hasCommas = false;

          if (typeof value === "number") {
            num = value;
          } else {
            const str = String(value);
            const match = str.match(/(.*?)([\d,]+(?:\.\d+)?)(.*)/);
            if (match) {
              prefix = manualPrefix ?? match[1];
              const rawNum = match[2];
              suffix = manualSuffix ?? match[3];
              hasCommas = rawNum.includes(",");
              num = parseFloat(rawNum.replace(/,/g, ""));
            } else {
              setDisplayValue(str);
              return;
            }
          }

          if (isNaN(num) || num === 0) {
            setDisplayValue(String(value));
            return;
          }

          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic: 1 - (1 - t)^3
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentVal = Math.round(easeOut * num);

            const formattedNum = hasCommas
              ? currentVal.toLocaleString("en-US")
              : String(currentVal);

            setDisplayValue(`${prefix}${formattedNum}${suffix}`);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              const finalNum = hasCommas
                ? num.toLocaleString("en-US")
                : String(num);
              setDisplayValue(`${prefix}${finalNum}${suffix}`);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [value, duration, hasAnimated, manualPrefix, manualSuffix]);

  return (
    <span ref={containerRef} className={className}>
      {displayValue}
    </span>
  );
}
