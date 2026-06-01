/**
 * FeaturesGridSection — "Built for freelancers" with customization card,
 * integrations marquee, and three smaller feature cards.
 *
 * Owner: Developer
 * Non-developers: change text/images in constants.ts FEATURES_GRID.
 */
'use client';

import Image from 'next/image';
import { MessageSquare, Globe, LayoutGrid } from 'lucide-react';
import { FEATURES_GRID } from '@/lib/constants';
import Badge from '@/components/ui/Badge';
import IntegrationIcon from '@/components/ui/IntegrationIcon';
import ScrollReveal from '@/components/ui/ScrollReveal';

const iconMap: Record<string, React.ElementType> = {
  MessageSquare,
  Globe,
  LayoutGrid,
};

export default function FeaturesGridSection() {
  const integrationLogos = FEATURES_GRID.integrationsCard.logos;
  const allLogos = [...integrationLogos, ...integrationLogos, ...integrationLogos];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-12">
          <Badge className="mb-4">{FEATURES_GRID.badge}</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
            {FEATURES_GRID.headline.map((line, i) => (
              <span key={i}>
                {line}
                {i < FEATURES_GRID.headline.length - 1 && <br />}
              </span>
            ))}
          </h2>
        </ScrollReveal>

        {/* Two-column top row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Customization Card */}
          <ScrollReveal>
            <div className="group bg-white border border-border rounded-2xl p-8 hover:shadow-xl hover:rounded-3xl transition-all duration-300 h-full">
              <h3 className="text-lg font-bold text-text-primary mb-3">
                {FEATURES_GRID.customizationCard.headline}
              </h3>
              <p className="text-sm text-text-secondary mb-6">
                {FEATURES_GRID.customizationCard.body}
              </p>
              <div className="relative overflow-hidden rounded-xl bg-surface p-4 group-hover:rotate-[-0.5deg] transition-transform duration-400">
                <Image
                  src={FEATURES_GRID.customizationCard.image.src}
                  alt={FEATURES_GRID.customizationCard.image.alt}
                  width={400}
                  height={300}
                  className="w-full"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Integrations Card */}
          <ScrollReveal delay={0.1}>
            <div className="bg-white border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-300 h-full overflow-hidden">
              <h3 className="text-lg font-bold text-text-primary mb-3">
                {FEATURES_GRID.integrationsCard.headline}
              </h3>
              <p className="text-sm text-text-secondary mb-6">
                {FEATURES_GRID.integrationsCard.body}
              </p>

              {/* Integration icons marquee (two rows, opposite directions) */}
              <div className="space-y-4 marquee-container">
                {/* Row 1: left to right */}
                <div className="overflow-hidden">
                  <div className="flex gap-4 animate-marquee-reverse w-max">
                    {allLogos.map((logo, i) => (
                      <IntegrationIcon key={`r1-${i}`} src={logo.src} alt={logo.alt} />
                    ))}
                  </div>
                </div>
                {/* Row 2: right to left */}
                <div className="overflow-hidden">
                  <div className="flex gap-4 animate-marquee w-max">
                    {allLogos.map((logo, i) => (
                      <IntegrationIcon key={`r2-${i}`} src={logo.src} alt={logo.alt} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Three small feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES_GRID.smallCards.map((card, i) => {
            const Icon = iconMap[card.icon] || MessageSquare;
            return (
              <ScrollReveal key={card.headline} delay={i * 0.1}>
                <div className="bg-white border border-border rounded-2xl p-8 hover:-translate-y-1 hover:shadow-lg transition-all duration-250 h-full">
                  <div className="w-10 h-10 bg-surface rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-text-primary" />
                  </div>
                  <h4 className="text-base font-bold text-text-primary mb-2">{card.headline}</h4>
                  <p className="text-sm text-text-secondary leading-relaxed">{card.body}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
