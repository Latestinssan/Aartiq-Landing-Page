"use client";

import { useEffect, useRef } from "react";
import { createGradient, type ThemeName } from "@/lib/gradient";

/**
 * Animated painterly WebGL gradient from the /web gradient.ts drop.
 * Falls back to a CSS gradient when WebGL is unavailable, and freezes
 * automatically when the user prefers reduced motion.
 */
export function GradientBackground({
  theme = "periwinkle",
  speed = 1,
  grain = 0.05,
  interactive = true,
  className = "",
}: {
  theme?: ThemeName;
  speed?: number;
  grain?: number;
  interactive?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gradient = createGradient(canvas, { theme, speed, grain, interactive });
    return () => gradient.destroy();
  }, [theme, speed, grain, interactive]);

  return <canvas ref={ref} aria-hidden className={`h-full w-full ${className}`} />;
}
