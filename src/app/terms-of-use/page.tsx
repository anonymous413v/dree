/**
 * Terms of Use — Static text page with placeholder legal copy.
 * // Replace this placeholder text with your actual legal copy.
 *
 * Owner: Legal / Content team
 */
import type { Metadata } from 'next';
import ScrollReveal from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
  title: 'Terms of Use - Dreelio',
  description: 'Dreelio terms of use and service agreement.',
};

export default function TermsOfUsePage() {
  return (
    <div className="pt-32 md:pt-40 pb-16 md:pb-24">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <ScrollReveal>
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-8">
            Terms of Use
          </h1>
        </ScrollReveal>

        {/* // Replace this placeholder text with your actual legal copy. */}
        <ScrollReveal delay={0.1}>
          <div className="prose prose-lg max-w-none text-text-secondary space-y-6">
            <p className="text-sm text-text-secondary">Last updated: January 1, 2025</p>

            <h2 className="text-xl font-bold text-text-primary mt-8">1. Acceptance of Terms</h2>
            <p>
              By accessing and using Dreelio, you accept and agree to be bound by the terms
              and provision of this agreement. If you do not agree to abide by these terms,
              please do not use this service.
            </p>

            <h2 className="text-xl font-bold text-text-primary mt-8">2. Use License</h2>
            <p>
              Permission is granted to temporarily use Dreelio for personal, non-commercial
              transitory viewing only. This is the grant of a license, not a transfer of title.
            </p>

            <h2 className="text-xl font-bold text-text-primary mt-8">3. User Accounts</h2>
            <p>
              When you create an account with us, you must provide accurate, complete, and
              current information. Failure to do so constitutes a breach of the Terms, which
              may result in immediate termination of your account.
            </p>

            <h2 className="text-xl font-bold text-text-primary mt-8">4. Limitations</h2>
            <p>
              In no event shall Dreelio or its suppliers be liable for any damages arising
              out of the use or inability to use the materials on Dreelio&apos;s website.
            </p>

            <h2 className="text-xl font-bold text-text-primary mt-8">5. Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with
              applicable laws and you irrevocably submit to the exclusive jurisdiction
              of the courts in that location.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
