/**
 * Shared TypeScript interfaces and types for the Dreelio website.
 * 
 * Owner: Developer
 * Non-developers should not need to change this file.
 */

export interface ImageData {
  src: string;
  alt: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface HeroData {
  headline: string;
  subtext: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  dashboardImage: ImageData;
}

export interface LogoMarqueeData {
  trustText: string;
  logos: ImageData[];
}

export interface DeviceTab {
  label: string;
  image: ImageData;
}

export interface DevicesSectionData {
  badge: string;
  headline: string[];
  tabs: DeviceTab[];
}

export interface FeatureSectionData {
  id: string;
  badge: string;
  headline: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  tabs: string[];
  image: ImageData;
  layout: 'image-right' | 'image-left';
}

export interface SmallFeatureCard {
  icon: string;
  headline: string;
  body: string;
}

export interface FeaturesGridData {
  badge: string;
  headline: string[];
  subtext: string;
  customizationCard: {
    headline: string;
    body: string;
    image: ImageData;
  };
  integrationsCard: {
    headline: string;
    body: string;
    logos: ImageData[];
  };
  smallCards: SmallFeatureCard[];
}

export interface TestimonialAuthor {
  name: string;
  role: string;
  image: ImageData;
}

export interface TestimonialReview {
  quote: string;
  author: TestimonialAuthor;
}

export interface TestimonialsData {
  featuredQuote: string;
  featuredAuthor: TestimonialAuthor;
  reviews: TestimonialReview[];
}

export interface PricingTier {
  name: string;
  monthlyPrice: string | null;
  annualPrice: string | null;
  annualSavingLabel: string | null;
  priceLabel: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  isHighlighted: boolean;
}

export interface PricingData {
  badge: string;
  headline: string[];
  tiers: PricingTier[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tag: string | null;
  author: { name: string; role: string } | null;
  image: ImageData;
  href: string;
  isFeatured: boolean;
}

export interface CommunityCard {
  platform: string;
  followerCount: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  logo: ImageData;
}

export interface CommunityData {
  badge: string;
  headline: string;
  cards: CommunityCard[];
}

export interface CtaSectionData {
  headline: string;
  subtext: string;
  ctaLabel: string;
  ctaHref: string;
  images: (ImageData & { position: 'left' | 'right' })[];
}

export interface FooterNavGroup {
  label: string;
  links: { label: string; href: string }[];
}

export interface FooterData {
  brand: { name: string; tagline: string };
  socials: { platform: string; href: string }[];
  navGroups: FooterNavGroup[];
  copyright: string;
  builtBy: { name: string; href: string };
}

export interface SiteMeta {
  title: string;
  description: string;
  ogImage: string;
  canonicalUrl: string;
}

export interface DesignTokens {
  colors: {
    primary: string;
    primaryHover: string;
    accent: string;
    background: string;
    surface: string;
    textPrimary: string;
    textSecondary: string;
    border: string;
    darkBg: string;
  };
  fontFamily: {
    sans: string;
  };
}
