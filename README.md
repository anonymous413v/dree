# Dreelio — Marketing Website

> A pixel-perfect recreation of the [Dreelio Framer template](https://short-emoji-872354.framer.app/) built with **Next.js 14+**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

---

## 1. Project Overview

This project replicates the Dreelio SaaS marketing website originally designed by **Leon Chike** in Framer. It has been rebuilt from scratch using modern web technologies with full animation support, responsive design, and a content system that non-developers can easily update.

### Tech Stack

| Technology      | Purpose                                      |
| --------------- | -------------------------------------------- |
| Next.js 16      | App Router, static export, routing           |
| TypeScript      | Strict mode type safety                      |
| Tailwind CSS v4 | Custom theme, design tokens, responsive      |
| Framer Motion   | Scroll, entrance, hover, layout animations   |
| Lucide React    | Consistent icon set                          |
| next/image      | Optimized, responsive images                 |
| next/font       | Self-hosted Inter font (Latin subset)        |
| pnpm            | Fast, disk-efficient package management      |

---

## 2. Prerequisites

- **Node.js** >= 18.17
- **pnpm** >= 8.0

Install pnpm globally if not already installed:

```bash
npm install -g pnpm
```

---

## 3. Getting Started

```bash
# 1. Clone the repository
git clone <your-repo-url> dreelio
cd dreelio

# 2. Install dependencies
pnpm install

# 3. Start the development server
pnpm dev

# 4. Open your browser
# Visit http://localhost:3000
```

---

## 4. File Map

| File / Directory                              | What it does                                          | Who should edit                |
| --------------------------------------------- | ----------------------------------------------------- | ------------------------------ |
| `src/lib/constants.ts`                        | **All website content** (text, images, colors, data)  | Content / Marketing team       |
| `public/images/`                              | All image assets                                      | Content team (add/replace)     |
| `src/app/globals.css`                         | Design tokens, base styles, animations                | Developer                      |
| `src/app/layout.tsx`                          | Root layout with font, metadata, nav, footer          | Developer                      |
| `src/app/page.tsx`                            | Home page — assembles all sections                    | Developer                      |
| `src/components/sections/HeroSection.tsx`     | Hero with headline, CTAs, dashboard image             | Developer                      |
| `src/components/sections/LogoMarquee.tsx`     | Infinite scrolling client logos                       | Developer                      |
| `src/components/sections/DevicesSection.tsx`  | Mobile/Web App tab toggle with image crossfade        | Developer                      |
| `src/components/sections/ProjectManagement*`  | Project management feature section                    | Developer                      |
| `src/components/sections/FinancialManagement*`| Financial management feature section                  | Developer                      |
| `src/components/sections/FeaturesGridSection*`| Features grid with integrations marquee               | Developer                      |
| `src/components/sections/TestimonialsSection*`| Auto-advancing testimonial carousel                   | Developer                      |
| `src/components/sections/PricingSection.tsx`  | Pricing tiers with annual/monthly toggle              | Developer                      |
| `src/components/sections/BlogSection.tsx`     | Blog preview grid                                     | Developer                      |
| `src/components/sections/CommunitySection.tsx`| Twitter/YouTube social proof cards                    | Developer                      |
| `src/components/sections/CtaSection.tsx`      | Full-width CTA with floating screenshots              | Developer                      |
| `src/components/ui/*`                         | Reusable UI primitives (Button, Badge, etc.)          | Developer                      |
| `src/components/layout/Navbar.tsx`            | Sticky nav with scroll blur, mobile menu              | Developer                      |
| `src/components/layout/Footer.tsx`            | Footer with nav links and copyright                   | Developer                      |
| `src/lib/animations.ts`                       | Shared Framer Motion animation variants               | Developer                      |
| `src/lib/utils.ts`                            | Utility functions (cn, formatPrice)                   | Developer                      |
| `src/hooks/useScrollProgress.ts`              | Scroll progress hook for parallax                     | Developer                      |
| `src/hooks/useMediaQuery.ts`                  | Breakpoint and reduced-motion hooks                   | Developer                      |
| `src/types/index.ts`                          | TypeScript interfaces                                 | Developer                      |
| `next.config.ts`                              | Static export and image config                        | Developer                      |
| `src/app/blog/page.tsx`                       | Blog listing page                                     | Developer                      |
| `src/app/blog/[slug]/page.tsx`                | Individual blog post page                             | Developer                      |
| `src/app/contact-us/page.tsx`                 | Contact form page                                     | Developer                      |
| `src/app/privacy-policy/page.tsx`             | Privacy policy page                                   | Legal team                     |
| `src/app/terms-of-use/page.tsx`               | Terms of use page                                     | Legal team                     |
| `src/app/not-found.tsx`                       | Custom 404 page                                       | Developer                      |

---

## 5. How the Components Connect

```
constants.ts (ALL content data)
    │
    ├──▶ Section Components (HeroSection, PricingSection, etc.)
    │        │
    │        └──▶ UI Primitives (Button, Badge, PricingCard, etc.)
    │
    ├──▶ Layout Components (Navbar, Footer)
    │
    └──▶ Pages (page.tsx imports sections, layout.tsx wraps everything)
```

**Data flow:** `constants.ts` → Section Components → UI Primitives → Rendered page

All text, images, colors, pricing, and blog data live in `constants.ts`. Section components import this data and pass it to UI primitives. The root layout wraps everything with the Navbar and Footer.

---

## 6. Non-Developer Update Guide

> **Important:** You only ever need to edit ONE file to change website content: `src/lib/constants.ts`

### 6a. How to Change Text and Copy

1. Open `src/lib/constants.ts`
2. Find the text you want to change
3. Update the string value between the quotation marks
4. Save the file — the website updates automatically

**Example — changing the hero headline:**

```typescript
// Before:
headline: 'Run your freelance business like a pro',

// After:
headline: 'Manage your agency like a boss',
```

### 6b. How to Change Images

1. Drop your new image into `public/images/`
2. In `constants.ts`, find the relevant image entry
3. Update the `src` path to match your new file name

```typescript
// Before:
dashboardImage: {
  src: '/images/hero-dashboard.png',
  alt: 'Dashboard overview',
},

// After:
dashboardImage: {
  src: '/images/my-new-dashboard.png',
  alt: 'Updated dashboard with new features',
},
```

⚠️ **Warning:** Try to keep similar dimensions. If sizes change dramatically, update the `width` and `height` props in the component.

### 6c. How to Change Colors

1. Open `src/lib/constants.ts`
2. Scroll to `DESIGN_TOKENS.colors`
3. Change the hex value for the color you want to update

```typescript
colors: {
  primary: '#0D0F12',      // Main dark color (buttons, navbar)
  primaryHover: '#1a1d23', // Button hover state
  accent: '#B45309',       // Copper/amber badges and labels
  background: '#F8F9FA',   // Page background
  surface: '#F2F4F7',      // Card backgrounds
  textPrimary: '#0D0F12',  // Main text color
  textSecondary: '#667085', // Muted/secondary text
  border: 'rgba(0,0,0,0.06)', // Subtle borders
  darkBg: '#111318',       // Testimonials dark background
}
```

> **Note:** After changing tokens here, also update the matching values in `src/app/globals.css` under `@theme` for Tailwind to pick them up.

### 6d. How to Add a Blog Post

Add a new object to the `BLOG_POSTS` array in `constants.ts`:

```typescript
{
  slug: 'my-new-post',
  title: 'My New Blog Post Title',
  excerpt: 'A brief description of what this post covers.',
  category: 'Guide',
  tag: null,
  author: { name: 'Your Name', role: 'Your Role' },
  image: { src: '/images/my-post-image.jpg', alt: 'Description' },
  href: '/blog/my-new-post',
  isFeatured: false,
},
```

Then add the post image to `public/images/`.

### 6e. How to Update Pricing

Find `PRICING.tiers` in `constants.ts`. Change the `priceLabel`, `monthlyPrice`, `annualPrice`, or `features` array for any tier.

### 6f. How to Change Navigation Links

Update `NAV_LINKS` in `constants.ts`:

```typescript
export const NAV_LINKS = [
  { label: 'Features', href: '/#features' },
  { label: 'Pricing', href: '/#pricing' },
  // Add or remove links here
];
```

### 6g. What NOT to Change

- ❌ Do **not** rename or move files between folders
- ❌ Do **not** edit files in `src/components/` unless you are a developer
- ❌ Do **not** modify `next.config.ts`, `tsconfig.json`, or `package.json`
- ❌ Changing these can break the website

---

## 7. Deployment

### Build for Production

```bash
pnpm build
```

This creates a static export in the `out/` directory.

### Deploy to Vercel

**Option 1 — CLI:**

```bash
npx vercel
```

**Option 2 — Drag and Drop:**

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repo or drag the `out/` folder

> **Note:** The `next.config.ts` has `output: 'export'` enabled for static hosting. This means the site works on any static host (Vercel, Netlify, CloudFlare Pages, etc.)

---

## 8. Animation Fallbacks Log

| Location | Fallback | Reasoning |
| -------- | -------- | --------- |
| `src/lib/animations.ts` — `clipReveal` | Uses `opacity + y` transform instead of `clip-path: inset()` | `clip-path` inset animations may cause z-index issues on Safari. The opacity + transform approach achieves the same visual intent. |
| `src/components/sections/CtaSection.tsx` | Uses `float` animation instead of `rotateY` 3D tilt | 3D CSS perspective with `rotateY` may cause rendering artifacts on Safari. The floating `translateY` animation preserves the visual intent of subtle motion. |

---

## 9. Credits

- **Original Design:** Leon Chike
- **Original Platform:** Built in Framer
- **Recreation:** Next.js + TypeScript + Tailwind CSS + Framer Motion
- **Icons:** Lucide React
- **Font:** Inter (Google Fonts)
