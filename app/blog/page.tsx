import { Metadata } from 'next';
import Image from 'next/image';
import { blogPosts } from '@/lib/data';
import { Clock, User, Tag } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Travel Blog',
  description: 'Tips, guides, and stories from across Pakistan to help you plan your perfect trip.',
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="min-h-screen bg-[#FBF7EE]">
      {/* Hero */}
      <div className="bg-[#01411C] pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <span className="text-[#C9A84C] font-sans text-sm tracking-widest uppercase font-semibold block mb-4">
            Stories & Guides
          </span>
          <h1 className="font-display text-5xl lg:text-6xl font-bold text-white mb-4">
            Travel Blog
          </h1>
          <p className="text-white/70 text-lg font-sans max-w-xl">
            Practical guides, travel tips, and inspiring stories from across Pakistan.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Post */}
        <div className="mb-12">
          <span className="text-[#C9A84C] font-sans text-sm tracking-widest uppercase font-semibold block mb-4">
            Featured Article
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-2xl overflow-hidden shadow-md">
            <div className="relative h-64 lg:h-auto min-h-64">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="inline-flex items-center gap-2 text-[#01411C] text-sm font-sans font-semibold mb-3">
                <Tag className="w-4 h-4" />
                {featured.category}
              </span>
              <h2 className="font-display text-3xl font-bold text-[#0A1628] mb-4 leading-snug">
                {featured.title}
              </h2>
              <p className="text-gray-600 font-sans leading-relaxed mb-6">{featured.excerpt}</p>
              <div className="flex items-center gap-4 text-gray-400 text-sm font-sans">
                <span className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  {featured.author}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {featured.readTime}
                </span>
              </div>
              <button className="mt-6 self-start bg-[#01411C] hover:bg-[#025d28] text-white px-6 py-3 rounded-full font-sans font-semibold text-sm transition-colors">
                Read Article
              </button>
            </div>
          </div>
        </div>

        {/* Other Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rest.map((post) => (
            <div key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-md card-hover group cursor-pointer">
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
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-[#0A1628] mb-3 leading-snug group-hover:text-[#01411C] transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm font-sans leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs font-sans text-gray-400">
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state / coming soon */}
        <div className="mt-12 text-center py-12 bg-white rounded-2xl shadow-sm">
          <h3 className="font-display text-2xl font-bold text-[#0A1628] mb-2">
            More Articles Coming Soon
          </h3>
          <p className="text-gray-500 font-sans">
            We&apos;re writing more guides and travel stories. Check back soon!
          </p>
        </div>
      </div>
    </div>
  );
}
