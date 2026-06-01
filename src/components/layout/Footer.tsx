/**
 * Footer — Four-column footer with social links, nav links, and copyright.
 *
 * Owner: Developer
 * Non-developers: change links/text in constants.ts FOOTER.
 */
import Link from 'next/link';
import { FOOTER } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg text-text-primary mb-3">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="16" r="10" fill="#0D0F12" opacity="0.8" />
                <circle cx="20" cy="16" r="10" fill="#0D0F12" opacity="0.6" />
              </svg>
              {FOOTER.brand.name}
            </Link>
            <p className="text-sm text-text-secondary max-w-xs">{FOOTER.brand.tagline}</p>
          </div>

          {/* Nav Groups */}
          {FOOTER.navGroups.map((group) => (
            <div key={group.label}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-4">
                {group.label}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-primary hover:text-accent transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-secondary">
            {FOOTER.copyright} Created by{' '}
            <a
              href={FOOTER.builtBy.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-text-primary transition-colors"
            >
              {FOOTER.builtBy.name}
            </a>
          </p>
          <p className="text-xs text-text-secondary">
            Built with Next.js + Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
