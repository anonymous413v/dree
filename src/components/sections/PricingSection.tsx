/**
 * PricingSection — Three pricing tiers with monthly/annual toggle
 * and animated price swap.
 *
 * Owner: Developer
 * Non-developers: change pricing in constants.ts PRICING.
 */
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { PRICING } from '@/lib/constants';
import Badge from '@/components/ui/Badge';
import PricingCard from '@/components/ui/PricingCard';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-16 md:py-24 sky-gradient-bottom">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-12">
          <Badge className="mb-4">{PRICING.badge}</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-8">
            {PRICING.headline.map((line, i) => (
              <span key={i}>
                {line}
                {i < PRICING.headline.length - 1 && <br />}
              </span>
            ))}
          </h2>

          {/* Toggle */}
          <div
            className="inline-flex items-center bg-white border border-border rounded-full p-1"
            role="group"
            aria-label="Billing period"
          >
            {['Annually', 'Monthly'].map((option) => {
              const isActive =
                (option === 'Annually' && isAnnual) ||
                (option === 'Monthly' && !isAnnual);
              return (
                <button
                  key={option}
                  onClick={() => setIsAnnual(option === 'Annually')}
                  aria-pressed={isActive}
                  className="relative px-6 py-2.5 text-sm font-medium rounded-full transition-colors duration-200"
                >
                  {isActive && (
                    <motion.div
                      layoutId="pricing-toggle"
                      className="absolute inset-0 bg-primary rounded-full"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className={`relative z-10 ${isActive ? 'text-white' : 'text-text-secondary'}`}>
                    {option}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PRICING.tiers.map((tier, i) => (
            <PricingCard key={tier.name} tier={tier} isAnnual={isAnnual} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
