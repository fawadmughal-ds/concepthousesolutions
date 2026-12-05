import Sheet from '@/app/Sheet';
import { metaFor } from '@/lib/seo.mjs';

export const metadata = metaFor('/approach');

export default function Page() {
  return <Sheet route="/approach" />;
}
