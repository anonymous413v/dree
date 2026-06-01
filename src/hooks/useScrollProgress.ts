/**
 * useScrollProgress — returns a 0–1 value for how far
 * a referenced element has been scrolled through the viewport.
 *
 * Owner: Developer
 */
'use client';

import { useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';

export function useScrollProgress(): {
  ref: React.RefObject<HTMLDivElement | null>;
  progress: MotionValue<number>;
} {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return { ref, progress };
}
