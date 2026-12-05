import Sheet from '@/app/Sheet';
import { metaFor } from '@/lib/seo.mjs';

export const metadata = metaFor('/solutions');

export default function Page() {
  return <Sheet route="/solutions" />;
}
