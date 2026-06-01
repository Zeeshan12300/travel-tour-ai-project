import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';

export const metadata: Metadata = {
  title: {
    default: 'Explore Pakistan — Discover the Untold Beauty',
    template: '%s | Explore Pakistan',
  },
  description:
    'Your ultimate guide to Pakistan\'s breathtaking destinations — from the Karakoram peaks to ancient Mughal heritage. Plan your dream journey across Pakistan.',
  keywords: ['Pakistan travel', 'Hunza Valley', 'Lahore', 'K2', 'tourism Pakistan', 'Pakistan destinations'],
  openGraph: {
    title: 'Explore Pakistan — Discover the Untold Beauty',
    description: 'Discover Pakistan\'s most breathtaking destinations, from majestic mountains to ancient heritage.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
