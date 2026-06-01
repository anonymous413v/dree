/**
 * SocialCard — Community social proof card (Twitter/YouTube).
 *
 * Owner: Developer
 * Non-developers should not need to change this file.
 */
import Image from 'next/image';
import Button from './Button';
import type { CommunityCard } from '@/types';

interface SocialCardProps {
  card: CommunityCard;
}

export default function SocialCard({ card }: SocialCardProps) {
  return (
    <div className="group bg-white border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-300 flex flex-col">
      {/* Logo + follower count */}
      <div className="flex items-center gap-4 mb-4">
        <Image
          src={card.logo.src}
          alt={card.logo.alt}
          width={40}
          height={40}
          className="transition-transform duration-200 group-hover:scale-110"
        />
        <span className="text-xs text-text-secondary font-medium">{card.followerCount}</span>
      </div>

      {/* Platform name */}
      <h3 className="text-lg font-bold text-text-primary mb-2">{card.platform}</h3>

      {/* Description */}
      <p className="text-sm text-text-secondary flex-1 mb-6">{card.description}</p>

      {/* CTA */}
      <Button href={card.ctaHref} variant="ghost" size="sm">
        {card.ctaLabel}
      </Button>
    </div>
  );
}
