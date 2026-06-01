/**
 * HeroSection — Full-width hero with headline, subtext, two CTAs,
 * and a dashboard image with scroll parallax and float animation.
 *
 * Owner: Developer
 * Non-developers: change text/images in constants.ts HERO.
 */
'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { HERO } from '@/lib/constants';
import Button from '@/components/ui/Button';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import { fadeUpDelay, scaleFade } from '@/lib/animations';

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section
      ref={sectionRef}
      className="relative pt-32 md:pt-40 pb-16 md:pb-24 sky-gradient overflow-hidden"
    >
      {/* Background cloud blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Image
          src="/images/bg-gradient-blob.png"
          alt=""
          width={600}
          height={400}
          className="absolute -top-20 -left-32 opacity-40 w-[500px] select-none"
          aria-hidden="true"
        />
        <Image
          src="/images/bg-gradient-blob.png"
          alt=""
          width={600}
          height={400}
          className="absolute -top-20 -right-32 opacity-40 w-[500px] scale-x-[-1] select-none"
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-5 md:px-8 text-center">
        {/* Headline */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary leading-[1.08] tracking-tight mb-6"
          variants={fadeUpDelay(0.1)}
          initial={prefersReducedMotion ? undefined : 'hidden'}
          animate={prefersReducedMotion ? undefined : 'visible'}
        >
          {HERO.headline}
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="text-base md:text-lg text-text-secondary max-w-2xl mx-auto mb-8 leading-relaxed"
          variants={fadeUpDelay(0.2)}
          initial={prefersReducedMotion ? undefined : 'hidden'}
          animate={prefersReducedMotion ? undefined : 'visible'}
        >
          {HERO.subtext}
        </motion.p>

        {/* Button row */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 md:mb-20"
          variants={fadeUpDelay(0.3)}
          initial={prefersReducedMotion ? undefined : 'hidden'}
          animate={prefersReducedMotion ? undefined : 'visible'}
        >
          <Button href={HERO.ctaPrimary.href} variant="primary" size="lg">
            {HERO.ctaPrimary.label}
          </Button>
          <Button href={HERO.ctaSecondary.href} variant="ghost" size="lg" showArrow>
            {HERO.ctaSecondary.label}
          </Button>
        </motion.div>
      </div>

      {/* Dashboard Image */}
      <div className="relative max-w-6xl mx-auto px-5 md:px-8">
        <motion.div
          variants={scaleFade}
          initial={prefersReducedMotion ? undefined : 'hidden'}
          animate={prefersReducedMotion ? undefined : 'visible'}
          style={prefersReducedMotion ? undefined : { y: imageY }}
        >
          <div className="animate-float">
            <Image
              src={HERO.dashboardImage.src}
              alt={HERO.dashboardImage.alt}
              width={1440}
              height={1000}
              priority
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
