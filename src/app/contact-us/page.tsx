/**
 * Contact Page — Simple centered form with Name, Email, Message, and Submit.
 * Uses HTML5 validation only.
 *
 * Owner: Developer
 * // To add form submission logic, integrate with Resend, Formspree,
 * // or add a Next.js API route at /api/contact.
 */
import type { Metadata } from 'next';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import ScrollReveal from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
  title: 'Contact Us - Dreelio',
  description: 'Get in touch with the Dreelio team. We\'d love to hear from you.',
};

export default function ContactPage() {
  return (
    <div className="pt-32 md:pt-40 pb-16 md:pb-24">
      <div className="max-w-2xl mx-auto px-5 md:px-8">
        <ScrollReveal className="text-center mb-12">
          <Badge className="mb-4">Contact Us</Badge>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-4">
            Get in touch
          </h1>
          <p className="text-base text-text-secondary">
            Have a question or want to learn more? We&apos;d love to hear from you.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <form
            className="bg-white border border-border rounded-2xl p-8 space-y-6"
            // To add form submission logic, integrate with Resend, Formspree,
            // or add a Next.js API route at /api/contact.
          >
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-3 rounded-xl border border-border bg-surface text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="Your name"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-3 rounded-xl border border-border bg-surface text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="your@email.com"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full px-4 py-3 rounded-xl border border-border bg-surface text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                placeholder="Tell us how we can help..."
              />
            </div>

            {/* Submit */}
            <Button type="submit" variant="primary" className="w-full justify-center">
              Send Message
            </Button>
          </form>
        </ScrollReveal>
      </div>
    </div>
  );
}
