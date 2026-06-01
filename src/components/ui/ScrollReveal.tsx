/**
 * ScrollReveal — Wrapper component that fades + slides children in
 * when they enter the viewport using Framer Motion whileInView.
 *
 * Owner: Developer
 * Non-developers should not need to change this file.
 */
'use client';

import { motion, type Variants } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useMediaQuery';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
  once?: boolean;
  amount?: number;
}

export default function ScrollReveal({
  children,
  className = '',
  variants,
  delay = 0,
  direction = 'up',
  once = true,
  amount = 0.2,
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  const getInitial = () => {
    switch (direction) {
      case 'left':
        return { opacity: 0, x: -30 };
      case 'right':
        return { opacity: 0, x: 30 };
      default:
        return { opacity: 0, y: 24 };
    }
  };

  const getAnimate = () => {
    switch (direction) {
      case 'left':
        return { opacity: 1, x: 0 };
      case 'right':
        return { opacity: 1, x: 0 };
      default:
        return { opacity: 1, y: 0 };
    }
  };

  const defaultVariants: Variants = {
    hidden: getInitial(),
    visible: {
      ...getAnimate(),
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
        delay,
      },
    },
  };

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={variants || defaultVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
    >
      {children}
    </motion.div>
  );
}
