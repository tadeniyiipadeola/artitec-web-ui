import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Artitec - Where Home Buyers and Builders Build Community Together',
    template: '%s | Artitec',
  },
  description: 'Discover your dream home and connect with future neighbors before you move in. Artitec brings home buyers, builders, and communities together.',
  keywords: ['new construction homes', 'home builders', 'new communities', 'Atlanta homes', 'home buying', 'real estate', 'community'],
  authors: [{ name: 'Artitec Inc.' }],
  creator: 'Artitec Inc.',
  publisher: 'Artitec Inc.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://artitecplatform.com',
    siteName: 'Artitec',
    title: 'Artitec - Build Community Together',
    description: 'Where Home Buyers and Builders Build Community Together. Discover homes, connect with neighbors, join the community.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Artitec - Build Community Together',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Artitec - Build Community Together',
    description: 'Where Home Buyers and Builders Build Community Together',
    images: ['/og-image.jpg'],
    creator: '@artitecplatform',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
  metadataBase: new URL('https://artitecplatform.com'),
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#030303]">
      {children}
    </div>
  );
}
