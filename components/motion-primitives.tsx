"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Staggered hero entrance using progressive CSS keyframe animation.
 * Plays smoothly on initial load, completes to opacity: 1 / transform: none,
 * and disables automatically when prefers-reduced-motion is active.
 */
export function HeroEntrance({ children, className = "", delay = 0 }: RevealProps) {
  return (
    <div
      className={`hero-enter ${className}`}
      style={delay > 0 ? { animationDelay: `${Math.round(delay * 1000)}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/**
 * Progressive-enhancement viewport reveal.
 * Never starts hidden at opacity: 0 on SSR or when IntersectionObserver / JS is unavailable.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setHasMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const supportsIO =
    typeof window !== "undefined" && "IntersectionObserver" in window;
  const shouldAnimate = hasMounted && supportsIO && !prefersReduced;
  const shown = !shouldAnimate || inView;

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 1, y: 10 }}
      transition={{ duration: 0.38, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  index = 0,
}: RevealProps & { index?: number }) {
  return (
    <Reveal className={className} delay={Math.min(index * 0.05, 0.25)}>
      {children}
    </Reveal>
  );
}

interface AnimatedBarProps {
  widthPercent: number;
  highlight?: boolean;
  label?: string;
}

export function AnimatedBar({
  widthPercent,
  highlight = false,
  label,
}: AnimatedBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const clamped = Math.max(0, Math.min(100, widthPercent));

  return (
    <div
      ref={ref}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-primary)]"
    >
      <motion.div
        initial={false}
        animate={{
          width: prefersReduced || inView ? `${clamped}%` : "0%",
        }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : { duration: 0.55, ease: EDITORIAL_EASE }
        }
        className={`h-full rounded-full ${
          highlight
            ? "bg-[var(--accent)]"
            : "bg-[var(--text-secondary)]/45"
        }`}
      />
    </div>
  );
}

export function ReadingProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="h-[2px] w-full origin-left bg-[var(--accent)]"
    />
  );
}
