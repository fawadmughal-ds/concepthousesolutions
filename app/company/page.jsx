import Sheet from '@/app/Sheet';
import { metaFor } from '@/lib/seo.mjs';

export const metadata = metaFor('/company');

export default function Page() {
  return <Sheet route="/company" />;
}
