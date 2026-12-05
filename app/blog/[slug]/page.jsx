import { notFound } from 'next/navigation';
import Sheet from '@/app/Sheet';
import { posts } from '@/lib/blog.mjs';
import { metaFor } from '@/lib/seo.mjs';

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return metaFor('/blog/' + slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!posts.some((post) => post.slug === slug)) notFound();
  return <Sheet route={'/blog/' + slug} />;
}
