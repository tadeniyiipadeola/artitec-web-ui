import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Artitec - Build Community Together',
  description: 'Where Home Buyers and Builders Build Community Together. Discover your dream home, connect with neighbors before you move in.',
  openGraph: {
    title: 'Artitec - Build Community Together',
    description: 'Where Home Buyers and Builders Build Community Together',
    type: 'website',
  },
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
