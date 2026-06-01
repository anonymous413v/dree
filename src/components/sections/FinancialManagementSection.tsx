/**
 * FinancialManagementSection — Mirrored feature block: financial
 * management copy + static tabs + screenshot (image-left layout).
 *
 * Owner: Developer
 * Non-developers: change text/images in constants.ts FEATURE_SECTIONS[1].
 */
'use client';

import Image from 'next/image';
import { FEATURE_SECTIONS } from '@/lib/constants';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import FeatureTab from '@/components/ui/FeatureTab';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function FinancialManagementSection() {
  const section = FEATURE_SECTIONS[1];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image (left on desktop) */}
          <ScrollReveal direction="left" className="order-2 lg:order-1">
            <div className="relative">
              <Image
                src={section.image.src}
                alt={section.image.alt}
                width={508}
                height={614}
                className="w-full rounded-2xl shadow-lg"
              />
            </div>
          </ScrollReveal>

          {/* Content (right on desktop) */}
          <div className="order-1 lg:order-2">
            <ScrollReveal delay={0}>
              <Badge className="mb-4">{section.badge}</Badge>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-4">
                {section.headline}
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-base text-text-secondary leading-relaxed mb-6">
                {section.body}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <Button href={section.ctaHref} variant="primary" showArrow>
                {section.ctaLabel}
              </Button>
            </ScrollReveal>

            {/* Feature tabs (static labels) */}
            <ScrollReveal delay={0.4}>
              <div className="flex flex-wrap gap-2 mt-8">
                {section.tabs.map((tab, i) => (
                  <FeatureTab key={tab} label={tab} isActive={i === 0} />
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
