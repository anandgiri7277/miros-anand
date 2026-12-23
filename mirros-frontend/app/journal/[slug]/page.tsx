import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetailsClient } from "@/components/BlogDetailsClient";
import { getBlogPostBySlug, getJournalContent, getSiteContent } from "@/lib/content";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const journal = await getJournalContent();
  const slugs = new Set([
    journal.featuredPost.slug,
    ...journal.posts.map((p) => p.slug),
    ...journal.relatedPosts.map((p) => p.slug),
  ]);
  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [journal, post] = await Promise.all([getJournalContent(), getBlogPostBySlug(slug)]);

  if (!post) {
    return {
      title: journal.seo.title,
    };
  }

  return {
    title: `${post.title} | ${journal.seo.title}`,
    description: post.excerpt,
    keywords: [...journal.seo.keywords, ...post.categories],
    alternates: {
      canonical: `/journal/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | ${journal.seo.siteName}`,
      description: post.excerpt,
      url: `/journal/${post.slug}`,
      images: [
        {
          url: post.image.src,
          width: post.image.width,
          height: post.image.height,
          alt: post.image.alt,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const [site, journal, post] = await Promise.all([
    getSiteContent(),
    getJournalContent(),
    getBlogPostBySlug(slug),
  ]);

  if (!post) {
    notFound();
  }

  return <BlogDetailsClient site={site} journal={journal} post={post} />;
}
