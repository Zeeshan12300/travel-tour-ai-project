import Link from 'next/link';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FBF7EE] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="w-20 h-20 bg-[#01411C] rounded-full flex items-center justify-center mx-auto mb-6">
          <Compass className="w-10 h-10 text-[#C9A84C]" />
        </div>
        <h1 className="font-display text-8xl font-bold text-[#01411C] mb-4">404</h1>
        <h2 className="font-display text-3xl font-bold text-[#0A1628] mb-3">
          Lost in the Mountains?
        </h2>
        <p className="text-gray-500 font-sans text-lg mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-[#01411C] hover:bg-[#025d28] text-white px-8 py-3 rounded-full font-sans font-semibold transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/destinations"
            className="border-2 border-[#01411C] text-[#01411C] hover:bg-[#01411C] hover:text-white px-8 py-3 rounded-full font-sans font-semibold transition-colors"
          >
            Browse Destinations
          </Link>
        </div>
      </div>
    </div>
  );
}
