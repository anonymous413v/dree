/**
 * LogoMarquee — Infinite horizontal ticker of client logos
 * with CSS animation, pause on hover.
 *
 * Owner: Developer
 * Non-developers: change logos in constants.ts LOGO_MARQUEE.
 */
import Image from 'next/image';
import { LOGO_MARQUEE } from '@/lib/constants';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function LogoMarquee() {
  const logos = LOGO_MARQUEE.logos;
  // Duplicate for seamless loop
  const allLogos = [...logos, ...logos, ...logos, ...logos];

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <ScrollReveal>
          <p className="text-center text-sm text-text-secondary mb-8">
            {LOGO_MARQUEE.trustText}
          </p>
        </ScrollReveal>
      </div>

      {/* Marquee */}
      <div className="marquee-container overflow-hidden relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="marquee-track flex items-center gap-12 md:gap-16 animate-marquee w-max">
          {allLogos.map((logo, i) => (
            <Image
              key={`${logo.alt}-${i}`}
              src={logo.src}
              alt={logo.alt}
              width={120}
              height={40}
              className="h-8 md:h-10 w-auto opacity-50 hover:opacity-100 transition-opacity duration-200 select-none"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
