/**
 * TestimonialsSection — Featured quote with star ratings, auto-advancing
 * carousel of testimonial cards, with dot navigation.
 *
 * Owner: Developer
 * Non-developers: change testimonials in constants.ts TESTIMONIALS.
 */
'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/constants';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const reviews = TESTIMONIALS.reviews;

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > activeIndex ? 1 : -1);
      setActiveIndex(index);
    },
    [activeIndex]
  );

  // Auto-advance every 4 seconds
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, reviews.length]);

  return (
    <section className="py-16 md:py-24 bg-dark-bg text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Featured Quote */}
          <ScrollReveal>
            <div>
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <blockquote className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight mb-8">
                {TESTIMONIALS.featuredQuote}
              </blockquote>

              <div className="flex items-center gap-4">
                <Image
                  src={TESTIMONIALS.featuredAuthor.image.src}
                  alt={TESTIMONIALS.featuredAuthor.image.alt}
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{TESTIMONIALS.featuredAuthor.name}</p>
                  <p className="text-sm text-white/60">{TESTIMONIALS.featuredAuthor.role}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Carousel */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative min-h-[300px]" aria-live="polite">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * 80 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * -80 }
                  }
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8">
                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-white/90 text-base md:text-lg leading-relaxed mb-6">
                      &ldquo;{reviews[activeIndex].quote}&rdquo;
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3">
                      <Image
                        src={reviews[activeIndex].author.image.src}
                        alt={reviews[activeIndex].author.image.alt}
                        width={44}
                        height={44}
                        className="rounded-full object-cover"
                      />
                      <div>
                        <p className="text-white font-semibold text-sm">
                          {reviews[activeIndex].author.name}
                        </p>
                        <p className="text-white/60 text-xs">
                          {reviews[activeIndex].author.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dot indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                    i === activeIndex
                      ? 'bg-white w-6'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
