import { site } from '@/lib/site.mjs';

export default function manifest() {
  return {
    name: site.name,
    short_name: site.short,
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#f8f7fc',
    theme_color: '#6a5598',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
