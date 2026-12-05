import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import Script from 'next/script';
import { site } from '@/lib/site.mjs';
import { siteUrl } from '@/lib/seo.mjs';
import './globals.css';

const display = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-display', display: 'swap' });
const body = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body', display: 'swap' });

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: 'technology',
  formatDetection: { telephone: false, address: false },
  openGraph: { siteName: site.name, type: 'website', locale: 'en_US', images: [{ url: '/og/home.png', width: 1200, height: 630, alt: site.name }] },
  twitter: { card: 'summary_large_image', images: ['/og/home.png'] },
  // Paste the code from Google Search Console here to verify the site (optional)
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export const viewport = { themeColor: '#6a5598', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <Script src="/assets/main.js" strategy="afterInteractive" />
        <Script src="/assets/chat.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
