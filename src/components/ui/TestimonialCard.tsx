/**
 * TestimonialCard — Individual testimonial card with avatar, quote,
 * name, and role.
 *
 * Owner: Developer
 * Non-developers should not need to change this file.
 */
import Image from 'next/image';
import { Star } from 'lucide-react';
import type { TestimonialReview } from '@/types';

interface TestimonialCardProps {
  review: TestimonialReview;
}

export default function TestimonialCard({ review }: TestimonialCardProps) {
  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 h-full flex flex-col">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-white/90 text-sm leading-relaxed flex-1 mb-6">
        &ldquo;{review.quote}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <Image
          src={review.author.image.src}
          alt={review.author.image.alt}
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
        <div>
          <p className="text-white font-medium text-sm">{review.author.name}</p>
          <p className="text-white/60 text-xs">{review.author.role}</p>
        </div>
      </div>
    </div>
  );
}
