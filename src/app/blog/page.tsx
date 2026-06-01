/**
 * Blog Listing Page — Grid of all blog post cards.
 *
 * Owner: Developer
 * Non-developers: change posts in constants.ts BLOG_POSTS.
 */
import { BLOG_POSTS } from '@/lib/constants';
import Badge from '@/components/ui/Badge';
import BlogCard from '@/components/ui/BlogCard';
import ScrollReveal from '@/components/ui/ScrollReveal';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog - Dreelio',
  description: 'Ideas, tips, and guides to level-up your freelance game.',
};

export default function BlogPage() {
  const featured = BLOG_POSTS.find((p) => p.isFeatured);
  const rest = BLOG_POSTS.filter((p) => !p.isFeatured);

  return (
    <div className="pt-32 md:pt-40 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-12">
          <Badge className="mb-4">blog</Badge>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
            Ideas to level-up your<br />freelance game
          </h1>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {featured && (
            <ScrollReveal delay={0} className="lg:row-span-3">
              <BlogCard post={featured} variant="large" />
            </ScrollReveal>
          )}
          {rest.map((post, i) => (
            <ScrollReveal key={post.slug} delay={(i + 1) * 0.1}>
              <BlogCard post={post} variant="small" />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
