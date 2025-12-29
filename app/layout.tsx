import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Vonlando Eyewear - Gothic Luxury',
  description: 'Gothic Luxury Meets Modern Streetwear. Handcrafted premium eyewear with sterling silver accents.',
  openGraph: {
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
