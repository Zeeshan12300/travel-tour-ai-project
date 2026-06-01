import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Clock, Star, TrendingUp } from 'lucide-react';
import { Destination } from '@/lib/data';

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Link href={`/destinations/${destination.slug}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md card-hover h-full flex flex-col">
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <Image
            src={destination.image}
            alt={destination.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="bg-[#C9A84C] text-[#01411C] px-3 py-1 rounded-full text-xs font-sans font-semibold">
              {destination.category}
            </span>
          </div>

          {/* Rating */}
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/40 backdrop-blur-sm rounded-full px-2 py-1">
            <Star className="w-3 h-3 text-[#C9A84C] fill-[#C9A84C]" />
            <span className="text-white text-xs font-sans font-semibold">{destination.rating}</span>
          </div>

          {/* Location at bottom */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#C9A84C]" />
            <span className="text-white/90 text-xs font-sans">{destination.region}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-display text-xl font-bold text-[#0A1628] mb-2 group-hover:text-[#01411C] transition-colors">
            {destination.title}
          </h3>
          <p className="text-gray-600 text-sm font-sans leading-relaxed mb-4 flex-1">
            {destination.shortDescription}
          </p>

          {/* Meta */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center gap-1 text-gray-500">
              <Clock className="w-4 h-4" />
              <span className="text-xs font-sans">{destination.duration}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-500">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs font-sans">{destination.difficulty}</span>
            </div>
            <span className="text-[#01411C] text-sm font-sans font-semibold group-hover:text-[#C9A84C] transition-colors">
              Explore →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
