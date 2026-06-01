/**
 * CtaSection — Full-width CTA with floating app screenshots,
 * headline, and button. Sky-blue gradient background.
 *
 * Owner: Developer
 * Non-developers: change text in constants.ts CTA_SECTION.
 */
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { CTA_SECTION } from '@/lib/constants';
import Button from '@/components/ui/Button';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import { ctaSlideLeft, ctaSlideRight } from '@/lib/animations';

export default function CtaSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative py-16 md:py-24 sky-gradient-bottom overflow-hidden">
      {/* Floating screenshots - desktop only */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        {CTA_SECTION.images.map((img) => (
          <motion.div
            key={img.position}
            className={`absolute top-1/2 -translate-y-1/2 ${
              img.position === 'left' ? 'left-[-5%]' : 'right-[-5%]'
            }`}
            variants={img.position === 'left' ? ctaSlideLeft : ctaSlideRight}
            initial={prefersReducedMotion ? undefined : 'hidden'}
            whileInView={prefersReducedMotion ? undefined : 'visible'}
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* [ANIMATION FALLBACK] 3D CSS rotateY may cause Safari rendering 
                artifacts. Using float animation instead of tilt for cross-browser 
                compatibility. The visual intent of subtle motion is preserved. */}
            <div className="animate-float">
              <Image
                src={img.src}
                alt={img.alt}
                width={280}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-5 md:px-8 text-center">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-4">
            {CTA_SECTION.headline}
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="text-base text-text-secondary mb-8">{CTA_SECTION.subtext}</p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <Button href={CTA_SECTION.ctaHref} variant="primary" size="lg">
            {CTA_SECTION.ctaLabel}
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
}
