/**
 * Blog Post Page — Static shell for individual blog posts.
 * Pulls post data from BLOG_POSTS in constants.ts by matching slug.
 *
 * Owner: Developer
 * // To add real blog content, replace the body placeholder with your
 * // markdown or CMS integration here.
 */
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/constants';
import Badge from '@/components/ui/Badge';
import ScrollReveal from '@/components/ui/ScrollReveal';
import type { Metadata } from 'next';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  return {
    title: post ? `${post.title} - Dreelio Blog` : 'Blog Post - Dreelio',
    description: post?.excerpt || '',
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="pt-32 pb-16 text-center">
        <h1 className="text-2xl font-bold">Post not found</h1>
        <Link href="/blog" className="text-accent hover:underline mt-4 inline-block">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <article className="pt-32 md:pt-40 pb-16 md:pb-24">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        {/* Back link */}
        <ScrollReveal>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </ScrollReveal>

        {/* Category */}
        <ScrollReveal delay={0.1}>
          <Badge className="mb-4">{post.category}</Badge>
        </ScrollReveal>

        {/* Title */}
        <ScrollReveal delay={0.15}>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-6">
            {post.title}
          </h1>
        </ScrollReveal>

        {/* Author */}
        {post.author && (
          <ScrollReveal delay={0.2}>
            <div className="flex items-center gap-3 mb-8 text-sm text-text-secondary">
              <span className="font-medium text-text-primary">{post.author.name}</span>
              <span>·</span>
              <span>{post.author.role}</span>
            </div>
          </ScrollReveal>
        )}

        {/* Hero image */}
        <ScrollReveal delay={0.25}>
          <div className="relative overflow-hidden rounded-2xl mb-12 aspect-[16/9]">
            <Image
              src={post.image.src}
              alt={post.image.alt}
              fill
              className="object-cover"
            />
          </div>
        </ScrollReveal>

        {/* Body placeholder */}
        <ScrollReveal delay={0.3}>
          {/* // To add real blog content, replace the body placeholder with your
              // markdown or CMS integration here. */}
          <div className="prose prose-lg max-w-none">
            <p className="text-text-secondary leading-relaxed text-lg">{post.excerpt}</p>
            <p className="text-text-secondary leading-relaxed mt-6">
              This is a placeholder for the full blog post content. To add real content,
              you can integrate a headless CMS like Contentful, Sanity, or Strapi, or
              simply replace this section with your markdown content.
            </p>
            <h2 className="text-2xl font-bold text-text-primary mt-8 mb-4">Getting Started</h2>
            <p className="text-text-secondary leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
              quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <h2 className="text-2xl font-bold text-text-primary mt-8 mb-4">Key Takeaways</h2>
            <p className="text-text-secondary leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore
              eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </article>
  );
}
