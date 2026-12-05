import Sheet from '@/app/Sheet';
import { metaFor } from '@/lib/seo.mjs';

export const metadata = metaFor('/industries');

export default function Page() {
  return <Sheet route="/industries" />;
}
