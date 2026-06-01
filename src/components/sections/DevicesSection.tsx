/**
 * DevicesSection — "Work from anywhere" with tab toggle between
 * Mobile App and Web App screenshots with crossfade.
 *
 * Owner: Developer
 * Non-developers: change text/images in constants.ts DEVICES_SECTION.
 */
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { DEVICES_SECTION } from '@/lib/constants';
import Badge from '@/components/ui/Badge';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { useReducedMotion } from '@/hooks/useMediaQuery';

export default function DevicesSection() {
  const [activeTab, setActiveTab] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="benefits" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-12">
          <Badge className="mb-4">{DEVICES_SECTION.badge}</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
            {DEVICES_SECTION.headline.map((line, i) => (
              <span key={i}>
                {line}
                {i < DEVICES_SECTION.headline.length - 1 && <br />}
              </span>
            ))}
          </h2>
        </ScrollReveal>

        {/* Image container */}
        <ScrollReveal>
          <div className="relative max-w-4xl mx-auto bg-surface rounded-3xl overflow-hidden">
            <div className="relative aspect-[16/11] md:aspect-[16/10]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={DEVICES_SECTION.tabs[activeTab].image.src}
                    alt={DEVICES_SECTION.tabs[activeTab].image.alt}
                    fill
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Tab pills */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex bg-primary/80 backdrop-blur-md rounded-full p-1">
              {DEVICES_SECTION.tabs.map((tab, i) => (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(i)}
                  className={`relative px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-200 ${
                    activeTab === i
                      ? 'text-white'
                      : 'text-white/60 hover:text-white/80'
                  }`}
                >
                  {activeTab === i && (
                    <motion.div
                      layoutId="device-tab-indicator"
                      className="absolute inset-0 bg-white/20 rounded-full"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
