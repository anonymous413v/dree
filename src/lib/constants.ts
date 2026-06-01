/**
 * constants.ts — Single source of truth for ALL website content.
 *
 * NON-DEVELOPERS: This is the only file you need to edit to change
 * text, images, colors, pricing, blog posts, or any other content
 * on the website. See the README for a step-by-step guide.
 *
 * Owner: Content / Marketing team
 */

import type {
  SiteMeta,
  NavLink,
  HeroData,
  LogoMarqueeData,
  DevicesSectionData,
  FeatureSectionData,
  FeaturesGridData,
  TestimonialsData,
  PricingData,
  BlogPost,
  CommunityData,
  CtaSectionData,
  FooterData,
  DesignTokens,
} from '@/types';

// ─── Site Metadata ────────────────────────────────────────────────
export const SITE_META: SiteMeta = {
  title: 'Dreelio - Framer Website Template for Founders',
  description:
    'Simple, modern, and sleek. The Dreelio template is perfect for app creators, founders, and SaaS businesses who want a clean, eye-catching website that will convert visitors into customers.',
  ogImage: '/og-image.png',
  canonicalUrl: 'https://dreelio.com',
};

// ─── Navigation ───────────────────────────────────────────────────
export const NAV_LINKS: NavLink[] = [
  { label: 'Features', href: '/#features' },
  { label: 'Benefits', href: '/#benefits' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact-us' },
];

// ─── Hero Section ─────────────────────────────────────────────────
export const HERO: HeroData = {
  headline: 'Run your freelance business like a pro',
  subtext:
    'All-in-one platform for managing clients, projects, and payments without the chaos. From first contract to final invoice, we\'ve got your back.',
  ctaPrimary: { label: 'Try Dreelio free', href: '/contact-us' },
  ctaSecondary: { label: 'See features', href: '/#features' },
  dashboardImage: {
    src: '/images/hero-dashboard.png',
    alt: 'Dreelio dashboard showing project management, earnings, and task overview',
  },
};

// ─── Logo Marquee ─────────────────────────────────────────────────
export const LOGO_MARQUEE: LogoMarqueeData = {
  trustText: 'Trusted by 7,000+ top startups, freelancers and studios',
  logos: [
    { src: '/images/logos/theo.svg', alt: 'Theo' },
    { src: '/images/logos/amsterdam.svg', alt: 'Amsterdam' },
    { src: '/images/logos/savannah.svg', alt: 'Savannah' },
    { src: '/images/logos/milano.svg', alt: 'Milano' },
    { src: '/images/logos/luminous.svg', alt: 'Luminous' },
  ],
};

// ─── Devices Section ──────────────────────────────────────────────
export const DEVICES_SECTION: DevicesSectionData = {
  badge: 'Seamless across devices',
  headline: ['Work from anywhere,', 'stay in sync'],
  tabs: [
    {
      label: 'Mobile App',
      image: {
        src: '/images/mobile-app-mockup.png',
        alt: 'Dreelio mobile app interface showing project list and quick actions',
      },
    },
    {
      label: 'Web App',
      image: {
        src: '/images/web-app-mockup.png',
        alt: 'Dreelio web application dashboard with full project management view',
      },
    },
  ],
};

// ─── Feature Sections ─────────────────────────────────────────────
export const FEATURE_SECTIONS: FeatureSectionData[] = [
  {
    id: 'project-management',
    badge: 'project management',
    headline: 'Keep every project moving forward',
    body: 'Plan, assign, and deliver your work - all in one place. With smart task tracking, deadlines, and real-time progress, you stay organized and clients stay confident.',
    ctaLabel: 'Try Dreelio free',
    ctaHref: '/contact-us',
    tabs: ['Tasks', 'Time tracking', 'Timesheets', 'Reports'],
    image: {
      src: '/images/project-ui.png',
      alt: 'Project management interface showing task list with priorities and team assignments',
    },
    layout: 'image-right',
  },
  {
    id: 'financial-management',
    badge: 'financial management',
    headline: 'Track income, get paid, stress less',
    body: 'Create branded invoices, log expenses, and keep tabs on your earnings. Whether you bill hourly or per project, everything\'s automated and tax-friendly.',
    ctaLabel: 'Try Dreelio free',
    ctaHref: '/contact-us',
    tabs: ['Invoicing', 'Budgets', 'Forecasting', 'Integrations'],
    image: {
      src: '/images/budget-ui.png',
      alt: 'Financial dashboard showing budget tracking, margins, and revenue charts',
    },
    layout: 'image-left',
  },
];

// ─── Features Grid ────────────────────────────────────────────────
export const FEATURES_GRID: FeaturesGridData = {
  badge: 'features',
  headline: ['Built for freelancers,', 'powered by simplicity'],
  subtext: '',
  customizationCard: {
    headline: 'Smart, flexible, and built around your business workflow',
    body: 'Personalize every detail. From branding and interface layout to colors and menus, so Dreelio feels like an extension of your brand.',
    image: {
      src: '/images/customization-feature.svg',
      alt: 'Customization interface showing color picker, dark mode toggle, and layout options',
    },
  },
  integrationsCard: {
    headline: 'Integrates seamlessly with the tools you already use',
    body: 'Seamless integrations. Plug Dreelio into the tools you love. Set up automations, sync your data, and make your systems work smarter together.',
    logos: [
      { src: '/images/integrations/asana.svg', alt: 'Asana' },
      { src: '/images/integrations/linear.svg', alt: 'Linear' },
      { src: '/images/integrations/mailchimp.svg', alt: 'Mailchimp' },
      { src: '/images/integrations/confluence.svg', alt: 'Confluence' },
      { src: '/images/integrations/zapier.svg', alt: 'Zapier' },
      { src: '/images/integrations/slack.svg', alt: 'Slack' },
      { src: '/images/integrations/loom.svg', alt: 'Loom' },
      { src: '/images/integrations/google-meet.svg', alt: 'Google Meet' },
      { src: '/images/integrations/spectrum.svg', alt: 'Spectrum' },
    ],
  },
  smallCards: [
    {
      icon: 'MessageSquare',
      headline: 'Collaborate in realtime',
      body: 'Keep every conversation in sync — use comments, messages, and project chats to stay on the same page.',
    },
    {
      icon: 'Globe',
      headline: 'Speaks your language',
      body: 'Set your language, currency, time, and date preferences for a seamless experience that feels truly local.',
    },
    {
      icon: 'LayoutGrid',
      headline: 'View things your way',
      body: 'Easily toggle between various views, including Kanban, cards, list, table, timeline, and calendar.',
    },
  ],
};

// ─── Testimonials ─────────────────────────────────────────────────
export const TESTIMONIALS: TestimonialsData = {
  featuredQuote: '"Dreelio is by far the best agency tool I have ever used"',
  featuredAuthor: {
    name: 'Martha Punla',
    role: 'VP Marketing, Meta',
    image: {
      src: '/images/avatars/leah-daniel.jpg',
      alt: 'Martha Punla portrait',
    },
  },
  reviews: [
    {
      quote:
        'As a fast-moving design team, we needed a tool that matched our pace. From client onboarding to getting paid, this just works — clean, fast, and beautifully built.',
      author: {
        name: 'Leah Daniel',
        role: 'Design Ops Lead, teamwork.',
        image: { src: '/images/avatars/leah-daniel.jpg', alt: 'Leah Daniel' },
      },
    },
    {
      quote:
        'As a fast-moving design team, we needed a tool that matched our pace. From client onboarding to getting paid, this just works — clean, fast, and beautifully built.',
      author: {
        name: 'Sergio Walker',
        role: 'Agency Owner',
        image: { src: '/images/avatars/sergio-walker.jpg', alt: 'Sergio Walker' },
      },
    },
    {
      quote:
        'We used to duct-tape tools together. Now our contracts, time tracking, and payments live in one clean system. It\'s everything a small team needs to stay pro.',
      author: {
        name: 'Jane Jay Jay',
        role: 'Project Manager, Google',
        image: { src: '/images/avatars/jane-jay.jpg', alt: 'Jane Jay Jay' },
      },
    },
    {
      quote:
        'Managing projects used to mean spreadsheets, DMs, and missed invoices. This platform keeps our workflows tight and our clients impressed.',
      author: {
        name: 'Amos Chen',
        role: 'Art Director, Pentagram',
        image: { src: '/images/avatars/amos-chen.jpg', alt: 'Amos Chen' },
      },
    },
  ],
};

// ─── Pricing ──────────────────────────────────────────────────────
export const PRICING: PricingData = {
  badge: 'pricing',
  headline: ['Simple plans', 'for serious work'],
  tiers: [
    {
      name: 'Dreelio Basic',
      monthlyPrice: null,
      annualPrice: null,
      annualSavingLabel: null,
      priceLabel: 'Free',
      description: 'For solo use with light needs.',
      features: [
        'Unlimited projects',
        'Unlimited clients',
        'Time tracking',
        'CRM',
        'iOS & Android app',
      ],
      ctaLabel: 'Try Dreelio free',
      ctaHref: '/contact-us',
      isHighlighted: false,
    },
    {
      name: 'Dreelio Premium',
      monthlyPrice: '$189/mo',
      annualPrice: '$87/mo',
      annualSavingLabel: 'Save 20%',
      priceLabel: '$87/mo',
      description: 'For pro use with light needs.',
      features: [
        'Everything in Basic',
        'Invoices & payments',
        'Expense tracking',
        'Income tracking',
        'Scheduling',
      ],
      ctaLabel: 'Get started',
      ctaHref: '/contact-us',
      isHighlighted: true,
    },
    {
      name: 'Dreelio Enterprise',
      monthlyPrice: null,
      annualPrice: null,
      annualSavingLabel: null,
      priceLabel: 'Flexible',
      description: 'For team use with light needs.',
      features: [
        'Everything in Premium',
        'Custom data import',
        'Advanced onboarding',
        'Hubspot integration',
        'Timesheets',
      ],
      ctaLabel: 'Contact sales',
      ctaHref: '/contact-us',
      isHighlighted: false,
    },
  ],
};

// ─── Blog Posts ────────────────────────────────────────────────────
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-start-a-100k-creative-agency-in-2025',
    title: 'How to start a 100k creative agency in 2025',
    excerpt:
      'Learn how to kickstart your journey into agency ownership with our comprehensive guide.',
    category: 'Featured',
    tag: 'Must Read',
    author: { name: 'Dhyna Phils', role: 'Head of Marketing' },
    image: {
      src: '/images/blog-featured.jpg',
      alt: 'Creative agency workspace with modern laptop and design tools',
    },
    href: '/blog/how-to-start-a-100k-creative-agency-in-2025',
    isFeatured: true,
  },
  {
    slug: 'top-10-digital-agency-software',
    title: 'Top 10 digital agency software',
    excerpt:
      'Discover the best software tools that top agencies rely on to manage projects and teams.',
    category: 'Tools',
    tag: null,
    author: null,
    image: {
      src: '/images/blog-tools.jpg',
      alt: 'Digital tools and software interface collage',
    },
    href: '/blog/top-10-digital-agency-software',
    isFeatured: false,
  },
  {
    slug: '30-must-have-software-and-tools-for-agencies-2026',
    title: 'A complete guide to project success in 2026',
    excerpt:
      'Everything you need to know about running successful projects in the modern agency landscape.',
    category: 'Insight',
    tag: null,
    author: null,
    image: {
      src: '/images/blog-insight.jpg',
      alt: 'Project planning board with sticky notes and timeline',
    },
    href: '/blog/30-must-have-software-and-tools-for-agencies-2026',
    isFeatured: false,
  },
  {
    slug: 'what-are-billable-hours',
    title: 'What Are Billable Hours',
    excerpt:
      'Understanding billable hours and how to track them effectively for your freelance business.',
    category: 'Management',
    tag: null,
    author: null,
    image: {
      src: '/images/blog-management.jpg',
      alt: 'Time tracking interface with hourly billing breakdown',
    },
    href: '/blog/what-are-billable-hours',
    isFeatured: false,
  },
];

// ─── Community ────────────────────────────────────────────────────
export const COMMUNITY: CommunityData = {
  badge: 'Community',
  headline: 'Stay in the loop',
  cards: [
    {
      platform: 'X/Twitter',
      followerCount: '15.2K followers',
      description:
        'Stay updated on new features and discover how others are using Dreelio.',
      ctaLabel: 'Follow us',
      ctaHref: 'https://x.com/Leonc7303',
      logo: { src: '/images/community/twitter-logo.png', alt: 'X/Twitter logo' },
    },
    {
      platform: 'YouTube',
      followerCount: '32k subscribers',
      description:
        'Tips, tutorials, and in-depth feature guides to inspire and enhance your Dreelio workflow.',
      ctaLabel: 'Subscribe',
      ctaHref: 'https://www.youtube.com/@Framer',
      logo: { src: '/images/community/youtube-logo.png', alt: 'YouTube logo' },
    },
  ],
};

// ─── CTA Section ──────────────────────────────────────────────────
export const CTA_SECTION: CtaSectionData = {
  headline: 'Ready to get started',
  subtext: 'Download Dreelio for free. No credit card required.',
  ctaLabel: 'Try Dreelio free',
  ctaHref: '/contact-us',
  images: [
    {
      src: '/images/cta-screenshot-1.png',
      alt: 'Dreelio app project view screenshot',
      position: 'left',
    },
    {
      src: '/images/cta-screenshot-2.png',
      alt: 'Dreelio app analytics dashboard screenshot',
      position: 'right',
    },
  ],
};

// ─── Footer ───────────────────────────────────────────────────────
export const FOOTER: FooterData = {
  brand: {
    name: 'Dreelio',
    tagline: 'Your favourite business management software. Built for early startup founders.',
  },
  socials: [
    { platform: 'twitter', href: 'https://x.com/Leonc7303' },
    { platform: 'youtube', href: 'https://www.youtube.com/@Framer' },
  ],
  navGroups: [
    {
      label: 'Pages',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Features', href: '/#features' },
        { label: 'Pricing', href: '/#pricing' },
        { label: 'Blog', href: '/blog' },
      ],
    },
    {
      label: 'Information',
      links: [
        { label: 'Contact', href: '/contact-us' },
        { label: 'Privacy', href: '/privacy-policy' },
        { label: 'Terms of use', href: '/terms-of-use' },
      ],
    },
  ],
  copyright: '© 2025 Dreelio.',
  builtBy: { name: 'Leon Chike', href: 'https://leonchike.com' },
};

// ─── Design Tokens ────────────────────────────────────────────────
export const DESIGN_TOKENS: DesignTokens = {
  colors: {
    primary: '#0D0F12',
    primaryHover: '#1a1d23',
    accent: '#B45309',
    background: '#F8F9FA',
    surface: '#F2F4F7',
    textPrimary: '#0D0F12',
    textSecondary: '#667085',
    border: 'rgba(0, 0, 0, 0.06)',
    darkBg: '#111318',
  },
  fontFamily: {
    sans: 'Inter',
  },
};
