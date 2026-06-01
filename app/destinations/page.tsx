import { Metadata } from 'next';
import { destinations, categories } from '@/lib/data';
import DestinationCard from '@/components/DestinationCard';
import { MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Destinations',
  description: 'Explore Pakistan\'s most beautiful destinations from the Karakoram peaks to ancient heritage sites.',
};

export default function DestinationsPage({
  searchParams,
}: {
  searchParams: { category?: string; region?: string };
}) {
  const activeCategory = searchParams.category || 'All';
  const activeRegion = searchParams.region || 'All Regions';

  const filtered = destinations.filter((d) => {
    const categoryMatch =
      activeCategory === 'All' || d.category === activeCategory;
    const regionMatch =
      activeRegion === 'All Regions' || d.province === activeRegion || d.region === activeRegion;
    return categoryMatch && regionMatch;
  });

  return (
    <div className="min-h-screen bg-[#FBF7EE]">
      {/* Hero */}
      <div className="bg-[#01411C] pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-[#C9A84C]" />
            <span className="text-[#C9A84C] font-sans text-sm tracking-widest uppercase">
              All Destinations
            </span>
          </div>
          <h1 className="font-display text-5xl lg:text-6xl font-bold text-white mb-4">
            Discover Pakistan
          </h1>
          <p className="text-white/70 text-lg font-sans max-w-2xl">
            From the frozen giants of the Karakoram to the warm streets of Lahore — every corner of Pakistan tells a story.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-100 sticky top-16 lg:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {categories.map((cat) => (
              <a
                key={cat}
                href={cat === 'All' ? '/destinations' : `/destinations?category=${cat}`}
                className={`px-5 py-2 rounded-full text-sm font-sans font-medium transition-colors whitespace-nowrap ${
                  activeCategory === cat || (cat === 'All' && activeCategory === 'All')
                    ? 'bg-[#01411C] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-gray-400 font-sans text-lg">No destinations found for this filter.</p>
            <a href="/destinations" className="text-[#01411C] font-sans font-semibold mt-4 inline-block">
              Clear filters
            </a>
          </div>
        ) : (
          <>
            <p className="text-gray-500 font-sans text-sm mb-6">
              Showing {filtered.length} destination{filtered.length !== 1 ? 's' : ''}
              {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((destination) => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
