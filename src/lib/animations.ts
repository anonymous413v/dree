/**
 * Shared Framer Motion animation variants for the Dreelio website.
 *
 * Owner: Developer
 * Non-developers should not need to change this file.
 */

import type { Variants, Transition } from 'framer-motion';

// ─── Shared Easing ────────────────────────────────────────────────
export const smoothEase = [0.16, 1, 0.3, 1] as const;

// ─── Standard Transition ──────────────────────────────────────────
export const standardTransition: Transition = {
  duration: 0.7,
  ease: smoothEase,
};

// ─── Fade Up (ScrollReveal default) ───────────────────────────────
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: smoothEase,
    },
  },
};

// ─── Fade Up with custom delay ────────────────────────────────────
export const fadeUpDelay = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: smoothEase,
      delay,
    },
  },
});

// ─── Stagger Container ───────────────────────────────────────────
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// ─── Scale Fade (for dashboard image) ─────────────────────────────
export const scaleFade: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: smoothEase,
      delay: 0.4,
    },
  },
};

// ─── Slide from Left ──────────────────────────────────────────────
export const slideFromLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: smoothEase,
    },
  },
};

// ─── Slide from Right ─────────────────────────────────────────────
export const slideFromRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: smoothEase,
    },
  },
};

// ─── Clip Reveal from Bottom ──────────────────────────────────────
// [ANIMATION FALLBACK] clip-path inset animation may cause z-index 
// issues on Safari. Falls back to opacity + y transform which 
// achieves the same visual intent of a bottom-to-top reveal.
export const clipReveal: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: smoothEase,
    },
  },
};

// ─── Tab Content transition ───────────────────────────────────────
export const tabContentFade: Variants = {
  initial: { opacity: 0, x: 20 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: smoothEase },
  },
  exit: {
    opacity: 0,
    x: -20,
    transition: { duration: 0.2, ease: smoothEase },
  },
};

// ─── Price Swap ───────────────────────────────────────────────────
export const priceSwap: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: smoothEase },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2, ease: smoothEase },
  },
};

// ─── Testimonial Slide ────────────────────────────────────────────
export const testimonialSlide = (direction: number): Variants => ({
  initial: { opacity: 0, x: direction * 80 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: smoothEase },
  },
  exit: {
    opacity: 0,
    x: direction * -80,
    transition: { duration: 0.4, ease: smoothEase },
  },
});

// ─── Page Transition ──────────────────────────────────────────────
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: smoothEase },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2, ease: smoothEase },
  },
};

// ─── CTA Screenshot Slide ─────────────────────────────────────────
export const ctaSlideLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: smoothEase,
    },
  },
};

export const ctaSlideRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: smoothEase,
      delay: 0.15,
    },
  },
};
