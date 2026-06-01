import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { destinations } from '@/lib/data';
import {
  MapPin,
  Clock,
  Star,
  TrendingUp,
  Calendar,
  Car,
  ArrowLeft,
  Check,
  Mountain,
} from 'lucide-react';
import DestinationCard from '@/components/DestinationCard';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const destination = destinations.find((d) => d.slug === params.slug);
  if (!destination) return { title: 'Not Found' };
  return {
    title: destination.title,
    description: destination.shortDescription,
  };
}

export default function DestinationPage({ params }: Props) {
  const destination = destinations.find((d) => d.slug === params.slug);
  if (!destination) notFound();

  const related = destinations
    .filter((d) => d.id !== destination.id && d.category === destination.category)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FBF7EE]">
      {/* Hero Image */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <Image
          src={destination.image}
          alt={destination.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />

        {/* Back button */}
        <div className="absolute top-24 left-4 lg:left-8 z-10">
          <Link
            href="/destinations"
            className="flex items-center gap-2 bg-black/30 backdrop-blur-sm hover:bg-black/50 text-white px-4 py-2 rounded-full text-sm font-sans transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="bg-[#C9A84C] text-[#01411C] px-3 py-1 rounded-full text-xs font-sans font-semibold">
                {destination.category}
              </span>
              <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-sans">
                {destination.province}
              </span>
            </div>
            <h1 className="font-display text-5xl lg:text-7xl font-bold text-white">
              {destination.title}
            </h1>
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-[#C9A84C] fill-[#C9A84C]" />
                <span className="text-white font-sans font-semibold">{destination.rating}</span>
              </div>
              <div className="flex items-center gap-1 text-white/80">
                <MapPin className="w-4 h-4" />
                <span className="text-sm font-sans">{destination.region}</span>
              </div>
              {destination.elevation && (
                <div className="flex items-center gap-1 text-white/80">
                  <Mountain className="w-4 h-4" />
                  <span className="text-sm font-sans">{destination.elevation}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <p className="font-display text-xl text-gray-700 leading-relaxed mb-8">
              {destination.description}
            </p>

            {/* Gallery */}
            <h2 className="font-display text-2xl font-bold text-[#0A1628] mb-4">Photo Gallery</h2>
            <div className="grid grid-cols-3 gap-3 mb-10">
              {destination.gallery.map((img, i) => (
                <div key={i} className="relative h-32 lg:h-48 rounded-xl overflow-hidden">
                  <Image
                    src={img}
                    alt={`${destination.title} gallery ${i + 1}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 33vw, 25vw"
                  />
                </div>
              ))}
            </div>

            {/* Highlights */}
            <h2 className="font-display text-2xl font-bold text-[#0A1628] mb-4">
              Top Highlights
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {destination.highlights.map((highlight) => (
                <div key={highlight} className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <div className="w-7 h-7 bg-[#01411C]/10 rounded-full flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-[#01411C]" />
                  </div>
                  <span className="font-sans text-gray-700 font-medium">{highlight}</span>
                </div>
              ))}
            </div>

            {/* How to reach */}
            <h2 className="font-display text-2xl font-bold text-[#0A1628] mb-4">
              How to Get There
            </h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm flex gap-4 mb-10">
              <div className="w-10 h-10 bg-[#C9A84C]/20 rounded-xl flex items-center justify-center shrink-0">
                <Car className="w-5 h-5 text-[#C9A84C]" />
              </div>
              <p className="text-gray-600 font-sans leading-relaxed">{destination.howToReach}</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-28">
              <h3 className="font-display text-xl font-bold text-[#0A1628] mb-5">Trip Details</h3>

              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                  <div className="w-9 h-9 bg-green-50 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-green-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-sans">Best Time to Visit</p>
                    <p className="text-gray-800 font-sans font-semibold text-sm">
                      {destination.bestTime}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                  <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-sans">Recommended Stay</p>
                    <p className="text-gray-800 font-sans font-semibold text-sm">
                      {destination.duration}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                  <div className="w-9 h-9 bg-amber-50 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-sans">Difficulty Level</p>
                    <p className="text-gray-800 font-sans font-semibold text-sm">
                      {destination.difficulty}
                    </p>
                  </div>
                </div>

                {destination.elevation && (
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                    <div className="w-9 h-9 bg-emerald-50 rounded-lg flex items-center justify-center">
                      <Mountain className="w-5 h-5 text-emerald-700" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-sans">Elevation</p>
                      <p className="text-gray-800 font-sans font-semibold text-sm">
                        {destination.elevation}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#C9A84C]/20 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#C9A84C]" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-sans">Region</p>
                    <p className="text-gray-800 font-sans font-semibold text-sm">
                      {destination.region}
                    </p>
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className="mt-6 block w-full bg-[#01411C] hover:bg-[#025d28] text-white text-center py-3 rounded-xl font-sans font-semibold transition-colors"
              >
                Plan This Trip
              </Link>
            </div>
          </div>
        </div>

        {/* Related Destinations */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-3xl font-bold text-[#0A1628] mb-8">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((d) => (
                <DestinationCard key={d.id} destination={d} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
