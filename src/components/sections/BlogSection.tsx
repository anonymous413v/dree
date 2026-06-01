/**
 * BlogSection — Blog preview grid: one large featured card + three
 * smaller cards with scroll-reveal stagger.
 *
 * Owner: Developer
 * Non-developers: change posts in constants.ts BLOG_POSTS.
 */
import { BLOG_POSTS } from '@/lib/constants';
import Badge from '@/components/ui/Badge';
import BlogCard from '@/components/ui/BlogCard';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function BlogSection() {
  const featured = BLOG_POSTS.find((p) => p.isFeatured);
  const rest = BLOG_POSTS.filter((p) => !p.isFeatured);

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-12">
          <Badge className="mb-4">blog</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
            Ideas to level-up your<br />freelance game
          </h2>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Featured (large) */}
          {featured && (
            <ScrollReveal delay={0} className="lg:row-span-3">
              <BlogCard post={featured} variant="large" />
            </ScrollReveal>
          )}

          {/* Smaller cards */}
          {rest.map((post, i) => (
            <ScrollReveal key={post.slug} delay={(i + 1) * 0.1}>
              <BlogCard post={post} variant="small" />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
