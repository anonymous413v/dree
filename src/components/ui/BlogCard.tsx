/**
 * BlogCard — Blog preview card with large and small variants.
 *
 * Owner: Developer
 * Non-developers should not need to change this file.
 */
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { BlogPost } from '@/types';
import { cn } from '@/lib/utils';

interface BlogCardProps {
  post: BlogPost;
  variant?: 'large' | 'small';
}

export default function BlogCard({ post, variant = 'small' }: BlogCardProps) {
  if (variant === 'large') {
    return (
      <Link
        href={post.href}
        className="group relative block overflow-hidden rounded-2xl bg-white border border-border hover:shadow-xl transition-shadow duration-300"
      >
        {/* Image */}
        <div className="relative overflow-hidden aspect-[16/10]">
          <Image
            src={post.image.src}
            alt={post.image.alt}
            fill
            className="object-cover transition-transform duration-400 group-hover:scale-[1.04]"
          />
          {/* Tag overlay */}
          <div className="absolute top-4 left-4 flex gap-2">
            {post.tag && (
              <span className="bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                {post.tag}
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">
            {post.category}
          </p>
          <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
            {post.title}
          </h3>
          <p className="text-sm text-text-secondary mb-4 line-clamp-2">{post.excerpt}</p>
          {post.author && (
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <span className="font-medium text-text-primary">{post.author.name}</span>
              <span>·</span>
              <span>{post.author.role}</span>
            </div>
          )}
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={post.href}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-border hover:shadow-lg transition-shadow duration-300"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[16/10]">
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          className="object-cover transition-transform duration-400 group-hover:scale-[1.04]"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <p className={cn(
          'text-xs font-semibold uppercase tracking-wider mb-2 transition-opacity duration-200',
          'text-accent group-hover:opacity-100 opacity-70'
        )}>
          {post.category}
        </p>
        <h3 className="text-base font-bold text-text-primary mb-2 line-clamp-2">
          {post.title}
        </h3>
        <div className="mt-auto flex items-center gap-1 text-sm font-medium text-text-primary">
          <span>Read more</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
