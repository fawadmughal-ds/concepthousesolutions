import Sheet from '@/app/Sheet';
import { pages } from '@/lib/site.mjs';

export const metadata = { title: { absolute: pages['/404'].title }, description: pages['/404'].desc, robots: { index: false, follow: true } };

export default function NotFound() {
  return <Sheet route="/404" />;
}
