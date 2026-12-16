import './globals.css';
import { site } from '@/data/site';

export const metadata = {
  metadataBase: new URL(site.url),
  title: 'KaverixTech — Software House | Web, E-commerce, ERP, AI & Video',
  description:
    'KaverixTech designs and builds custom websites, Shopify & WordPress stores, ERP & POS systems, AI solutions, AI micro dramas and UGC video ads for businesses worldwide.',
  keywords: [
    'software house', 'custom web development', 'Shopify development', 'WordPress development', 'ERP POS system',
    'AI solutions', 'UGC ads', 'AI micro drama', 'KaverixTech',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'KaverixTech — We engineer software that moves your business forward',
    description: 'Custom web platforms, mobile apps, ERP systems and AI solutions — from first sketch to launch.',
    url: site.url,
    siteName: 'KaverixTech',
    locale: 'en_US',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: '#0a2540' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'KaverixTech',
  url: site.url,
  email: site.email,
  logo: `${site.url}/logo/kaverixtech-mark.svg`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
