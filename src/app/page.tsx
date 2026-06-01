/**
 * Home Page — Imports all sections in order to build the full landing page.
 *
 * Owner: Developer
 * Non-developers: change content in constants.ts, not here.
 */
import HeroSection from '@/components/sections/HeroSection';
import LogoMarquee from '@/components/sections/LogoMarquee';
import DevicesSection from '@/components/sections/DevicesSection';
import ProjectManagementSection from '@/components/sections/ProjectManagementSection';
import FinancialManagementSection from '@/components/sections/FinancialManagementSection';
import FeaturesGridSection from '@/components/sections/FeaturesGridSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import PricingSection from '@/components/sections/PricingSection';
import BlogSection from '@/components/sections/BlogSection';
import CommunitySection from '@/components/sections/CommunitySection';
import CtaSection from '@/components/sections/CtaSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoMarquee />
      <DevicesSection />
      <ProjectManagementSection />
      <FinancialManagementSection />
      <FeaturesGridSection />
      <TestimonialsSection />
      <PricingSection />
      <BlogSection />
      <CommunitySection />
      <CtaSection />
    </>
  );
}
