/**
 * Privacy Policy — Static text page with placeholder legal copy.
 * // Replace this placeholder text with your actual legal copy.
 *
 * Owner: Legal / Content team
 */
import type { Metadata } from 'next';
import ScrollReveal from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
  title: 'Privacy Policy - Dreelio',
  description: 'Dreelio privacy policy. How we handle your data.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 md:pt-40 pb-16 md:pb-24">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <ScrollReveal>
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-8">
            Privacy Policy
          </h1>
        </ScrollReveal>

        {/* // Replace this placeholder text with your actual legal copy. */}
        <ScrollReveal delay={0.1}>
          <div className="prose prose-lg max-w-none text-text-secondary space-y-6">
            <p className="text-sm text-text-secondary">Last updated: January 1, 2025</p>

            <h2 className="text-xl font-bold text-text-primary mt-8">1. Information We Collect</h2>
            <p>
              We collect information you provide directly to us, such as when you create an account,
              make a purchase, or contact us for support. This may include your name, email address,
              payment information, and any other information you choose to provide.
            </p>

            <h2 className="text-xl font-bold text-text-primary mt-8">2. How We Use Your Information</h2>
            <p>
              We use the information we collect to provide, maintain, and improve our services,
              process transactions, send you technical notices and support messages, and respond
              to your comments and questions.
            </p>

            <h2 className="text-xl font-bold text-text-primary mt-8">3. Information Sharing</h2>
            <p>
              We do not share your personal information with third parties except as described
              in this privacy policy. We may share information with vendors and service providers
              who need access to such information to carry out work on our behalf.
            </p>

            <h2 className="text-xl font-bold text-text-primary mt-8">4. Data Security</h2>
            <p>
              We take reasonable measures to help protect your personal information from loss,
              theft, misuse, and unauthorized access, disclosure, alteration, and destruction.
            </p>

            <h2 className="text-xl font-bold text-text-primary mt-8">5. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at
              privacy@dreelio.com.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
