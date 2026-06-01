/**
 * CommunitySection — Twitter and YouTube social proof cards.
 *
 * Owner: Developer
 * Non-developers: change community data in constants.ts COMMUNITY.
 */
import { COMMUNITY } from '@/lib/constants';
import Badge from '@/components/ui/Badge';
import SocialCard from '@/components/ui/SocialCard';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function CommunitySection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-12">
          <Badge className="mb-4">{COMMUNITY.badge}</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
            {COMMUNITY.headline}
          </h2>
        </ScrollReveal>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {COMMUNITY.cards.map((card, i) => (
            <ScrollReveal
              key={card.platform}
              direction={i === 0 ? 'left' : 'right'}
            >
              <SocialCard card={card} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
