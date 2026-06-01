/**
 * PricingCard — Single pricing tier card with feature list and CTA.
 * Accepts isHighlighted prop to elevate the Premium tier.
 *
 * Owner: Developer
 * Non-developers should not need to change this file.
 */
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import Button from './Button';
import { cn } from '@/lib/utils';
import type { PricingTier } from '@/types';
import { priceSwap } from '@/lib/animations';

interface PricingCardProps {
  tier: PricingTier;
  isAnnual: boolean;
  index: number;
}

export default function PricingCard({ tier, isAnnual, index }: PricingCardProps) {
  const displayPrice =
    tier.monthlyPrice || tier.annualPrice
      ? isAnnual
        ? tier.annualPrice
        : tier.monthlyPrice
      : tier.priceLabel;

  return (
    <motion.div
      className={cn(
        'relative flex flex-col rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl',
        tier.isHighlighted
          ? 'bg-white border-2 border-primary/20 shadow-lg'
          : 'bg-white border border-border shadow-sm'
      )}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
    >
      {/* Tier name + save badge */}
      <div className="flex items-center gap-3 mb-2">
        <span className="text-sm font-medium text-text-secondary">{tier.name}</span>
        <AnimatePresence>
          {tier.annualSavingLabel && isAnnual && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-xs font-semibold text-green-badge bg-green-100 px-2 py-0.5 rounded-full"
            >
              {tier.annualSavingLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Price */}
      <div className="h-16 flex items-end mb-4">
        <AnimatePresence mode="wait">
          <motion.span
            key={displayPrice}
            variants={priceSwap}
            initial="initial"
            animate="animate"
            exit="exit"
            className="text-4xl font-bold text-text-primary"
          >
            {displayPrice}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Description */}
      <p className="text-sm text-text-secondary mb-6">{tier.description}</p>

      {/* Features */}
      <ul className="flex-1 space-y-3 mb-8">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-text-primary">
            <Check className="w-4 h-4 mt-0.5 text-text-secondary flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Button
        href={tier.ctaHref}
        variant={tier.isHighlighted ? 'primary' : 'ghost'}
        className="w-full justify-center"
      >
        {tier.ctaLabel}
      </Button>
    </motion.div>
  );
}
