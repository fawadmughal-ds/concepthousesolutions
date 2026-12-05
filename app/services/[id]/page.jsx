import { notFound } from 'next/navigation';
import Sheet from '@/app/Sheet';
import { practices } from '@/lib/site.mjs';
import { metaFor } from '@/lib/seo.mjs';

export const dynamicParams = false;

export function generateStaticParams() {
  return practices.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return metaFor('/services/' + id);
}

export default async function Page({ params }) {
  const { id } = await params;
  if (!practices.some((p) => p.id === id)) notFound();
  return <Sheet route={'/services/' + id} />;
}
