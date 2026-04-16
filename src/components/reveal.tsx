"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

type Direction = "up" | "down" | "left" | "right";

// Hoisted to module level — stable object references, no re-creation on render
const IN_VIEW_OPTIONS = { once: true } as const;

const INITIAL_VARIANTS: Record<Direction, { opacity: number; x?: number; y?: number }> = {
  up:    { opacity: 0, y: 40 },
  down:  { opacity: 0, y: -40 },
  left:  { opacity: 0, x: 40 },
  right: { opacity: 0, x: -40 },
};

const ANIMATE_IN = { opacity: 1, x: 0, y: 0 } as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
}

export function Reveal({ children, className, delay = 0, direction = "up" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, IN_VIEW_OPTIONS);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={INITIAL_VARIANTS[direction]}
      animate={inView ? ANIMATE_IN : INITIAL_VARIANTS[direction]}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerChildrenProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerChildren({ children, className, staggerDelay = 0.1 }: StaggerChildrenProps) {
  return (
    <div className={className}>
      {Array.isArray(children)
        ? children.map((child, i) => (
            <Reveal key={i} delay={i * staggerDelay}>
              {child}
            </Reveal>
          ))
        : <Reveal>{children}</Reveal>}
    </div>
  );
}
