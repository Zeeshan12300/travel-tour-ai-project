import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Star, ChevronRight, Wind, Mountain, Building2, Leaf } from 'lucide-react';
import { destinations, blogPosts } from '@/lib/data';
import DestinationCard from '@/components/DestinationCard';

const stats = [
  { value: '8', label: 'Provinces & Territories' },
  { value: '5', label: 'Peaks Above 8000m' },
  { value: '6', label: 'UNESCO World Heritage Sites' },
  { value: '7000+', label: 'Years of Civilization' },
];

const categories = [
  { icon: Mountain, label: 'Mountains', count: '100+ peaks', color: 'bg-emerald-50 text-emerald-800' },
  { icon: Building2, label: 'Heritage', count: '6 UNESCO sites', color: 'bg-amber-50 text-amber-800' },
  { icon: Wind, label: 'Adventure', count: 'Trek & Climb', color: 'bg-blue-50 text-blue-800' },
  { icon: Leaf, label: 'Nature', count: 'Valleys & Lakes', color: 'bg-green-50 text-green-800' },
];

export default function HomePage() {
  const featured = destinations.slice(0, 3);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1600&q=90"
          alt="Pakistan mountains"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-[#C9A84C]/40 rounded-full px-4 py-2 mb-6">
            <MapPin className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-white/90 text-sm font-sans tracking-wide">
              Discover Unexplored Pakistan
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            Where Earth
            <br />
            <span style={{ color: '#C9A84C' }}>Touches Sky</span>
          </h1>

          <p className="text-white/80 text-lg sm:text-xl font-sans max-w-2xl mx-auto mb-10 leading-relaxed">
            From the world&apos;s highest peaks to ancient Mughal splendors — Pakistan holds
            wonders that will leave you breathless.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/destinations"
              className="bg-[#C9A84C] hover:bg-[#E8D5A3] text-[#01411C] px-8 py-4 rounded-full font-sans font-bold text-base tracking-wide transition-colors shadow-lg"
            >
              Explore Destinations
            </Link>
            <Link
              href="/about"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-full font-sans font-semibold text-base tracking-wide transition-colors"
            >
              Our Story
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs font-sans tracking-widest uppercase">Scroll</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </section>

      {/* STATS */}
      <section className="bg-[#01411C] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-4xl lg:text-5xl font-bold text-[#C9A84C] mb-1">
                  {stat.value}
                </p>
                <p className="text-white/70 text-sm font-sans">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20 bg-[#FBF7EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C9A84C] font-sans text-sm tracking-widest uppercase font-semibold">
              What Awaits You
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#0A1628] mt-2">
              Every Kind of Journey
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map(({ icon: Icon, label, count, color }) => (
              <Link
                key={label}
                href={`/destinations?category=${label}`}
                className={`${color} rounded-2xl p-6 text-center hover:shadow-lg transition-shadow group`}
              >
                <div className="w-12 h-12 bg-white/60 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg mb-1">{label}</h3>
                <p className="text-xs font-sans opacity-70">{count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED DESTINATIONS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-[#C9A84C] font-sans text-sm tracking-widest uppercase font-semibold">
                Top Picks
              </span>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#0A1628] mt-2">
                Featured Destinations
              </h2>
            </div>
            <Link
              href="/destinations"
              className="flex items-center gap-2 text-[#01411C] font-sans font-semibold hover:text-[#C9A84C] transition-colors"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      {/* HIGHLIGHT BANNER */}
      <section className="relative py-28 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80"
          alt="K2 Pakistan"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0A1628]/70" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <span className="inline-flex items-center gap-2 bg-[#C9A84C]/20 border border-[#C9A84C]/40 rounded-full px-4 py-1.5 mb-6">
            <Star className="w-4 h-4 text-[#C9A84C] fill-[#C9A84C]" />
            <span className="text-[#C9A84C] text-sm font-sans">Pakistan is the #1 Rising Travel Destination 2026</span>
          </span>
          <h2 className="font-display text-4xl lg:text-6xl font-bold text-white mb-6">
            Home to 5 of the World&apos;s
            <br />
            <span style={{ color: '#C9A84C' }}>14 Highest Peaks</span>
          </h2>
          <p className="text-white/70 text-lg font-sans mb-8 max-w-2xl mx-auto">
            Pakistan holds the greatest concentration of high-altitude peaks on Earth,
            making it the ultimate destination for mountaineers and adventurers.
          </p>
          <Link
            href="/destinations?category=Adventure"
            className="inline-block bg-[#C9A84C] hover:bg-[#E8D5A3] text-[#01411C] px-8 py-4 rounded-full font-sans font-bold transition-colors"
          >
            Adventure Destinations
          </Link>
        </div>
      </section>

      {/* BLOG SECTION */}
      <section className="py-20 bg-[#FBF7EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-[#C9A84C] font-sans text-sm tracking-widest uppercase font-semibold">
                Travel Inspiration
              </span>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#0A1628] mt-2">
                From the Blog
              </h2>
            </div>
            <Link
              href="/blog"
              className="flex items-center gap-2 text-[#01411C] font-sans font-semibold hover:text-[#C9A84C] transition-colors"
            >
              All Articles <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link key={post.id} href={`/blog`} className="group">
                <div className="bg-white rounded-2xl overflow-hidden shadow-md card-hover">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#01411C] text-white px-3 py-1 rounded-full text-xs font-sans">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-gray-400 text-xs font-sans mb-2">{post.readTime}</p>
                    <h3 className="font-display font-bold text-[#0A1628] text-lg leading-snug group-hover:text-[#01411C] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-500 text-sm font-sans mt-2 leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 flex items-center gap-2">
                      <div className="w-6 h-6 bg-[#C9A84C]/20 rounded-full flex items-center justify-center">
                        <span className="text-[#01411C] text-xs font-bold">{post.author[0]}</span>
                      </div>
                      <span className="text-xs font-sans text-gray-500">{post.author}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-[#01411C] py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready to Explore Pakistan?
          </h2>
          <p className="text-white/70 text-lg font-sans mb-8 max-w-xl mx-auto">
            Use our AI travel guide chatbot or browse all destinations to start planning your dream journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/destinations"
              className="bg-[#C9A84C] hover:bg-[#E8D5A3] text-[#01411C] px-8 py-4 rounded-full font-sans font-bold transition-colors"
            >
              Browse All Destinations
            </Link>
            <Link
              href="/contact"
              className="border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-full font-sans font-semibold transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
