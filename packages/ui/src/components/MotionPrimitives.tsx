"use client";

import { MotionConfig, motion } from "framer-motion";
import type { ReactNode } from "react";

export interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Wraps the application with Framer Motion reduced-motion respect.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * GPU-only (`opacity`, `y`) below-the-fold scroll reveal container.
 * Never wrap the Hero `<h1>` or LCP visual with this component.
 */
export function RevealSection({
  children,
  className,
  delay = 0,
}: RevealSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
