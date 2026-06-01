import { Metadata } from 'next';
import Image from 'next/image';
import { Heart, Globe, Users, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Explore Pakistan — our mission to showcase the beauty of Pakistan to the world.',
};

const values = [
  {
    icon: Heart,
    title: 'Passion for Pakistan',
    description: 'We are Pakistanis who love our country deeply and want the world to experience its magnificence.',
  },
  {
    icon: Globe,
    title: 'Authentic Experiences',
    description: 'Every destination we feature is personally researched to give you the most accurate and honest guidance.',
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'We partner with local guides, hotels, and businesses to support sustainable tourism across Pakistan.',
  },
  {
    icon: Award,
    title: 'Trusted Information',
    description: 'Our content is updated regularly to reflect current conditions, safety, and travel requirements.',
  },
];

const team = [
  {
    name: 'Ahmed Raza',
    role: 'Founder & Lead Writer',
    bio: 'Adventure traveler who has visited all 7 divisions of Pakistan. Passionate about mountains and heritage.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
  },
  {
    name: 'Fatima Malik',
    role: 'Photography & Content',
    bio: 'Award-winning travel photographer with work featured in National Geographic Pakistan.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80',
  },
  {
    name: 'Omar Sheikh',
    role: 'Technology & Development',
    bio: 'Full-stack developer and hiking enthusiast who built the platform to share Pakistan\'s story.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FBF7EE]">
      {/* Hero */}
      <div className="relative bg-[#01411C] pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=60"
            alt="background"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <span className="text-[#C9A84C] font-sans text-sm tracking-widest uppercase font-semibold block mb-4">
            Our Story
          </span>
          <h1 className="font-display text-5xl lg:text-7xl font-bold text-white mb-6">
            About Explore Pakistan
          </h1>
          <p className="text-white/75 text-xl font-sans max-w-2xl mx-auto leading-relaxed">
            We are a team of passionate Pakistanis on a mission to show the world that Pakistan is one of the most extraordinary destinations on Earth.
          </p>
        </div>
      </div>

      {/* Mission */}
      <section id="mission" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#C9A84C] font-sans text-sm tracking-widest uppercase font-semibold">
                Our Mission
              </span>
              <h2 className="font-display text-4xl font-bold text-[#0A1628] mt-2 mb-6">
                Sharing Pakistan&apos;s Untold Beauty
              </h2>
              <p className="text-gray-600 font-sans leading-relaxed mb-4">
                Pakistan is home to some of the world&apos;s most spectacular landscapes — towering peaks, ancient ruins, lush valleys, rich culture, and incredibly warm people. Yet it remains one of the world&apos;s most underrepresented travel destinations.
              </p>
              <p className="text-gray-600 font-sans leading-relaxed mb-4">
                We created Explore Pakistan to change that narrative. We believe every traveler deserves to discover the magic that millions of Pakistanis call home every day.
              </p>
              <p className="text-gray-600 font-sans leading-relaxed">
                From the turquoise lakes of Gilgit-Baltistan to the Mughal grandeur of Lahore, from the ancient ruins of Mohenjo-daro to the green paradise of Swat — we are your trusted guide to all of it.
              </p>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1539302741-2fc1e4f6f5e5?w=800&q=80"
                alt="Pakistan landscape"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#FBF7EE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C9A84C] font-sans text-sm tracking-widest uppercase font-semibold">
              What Drives Us
            </span>
            <h2 className="font-display text-4xl font-bold text-[#0A1628] mt-2">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-white rounded-2xl p-8 shadow-sm flex gap-5">
                <div className="w-12 h-12 bg-[#01411C]/10 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-[#01411C]" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-[#0A1628] text-xl mb-2">{title}</h3>
                  <p className="text-gray-600 font-sans leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C9A84C] font-sans text-sm tracking-widest uppercase font-semibold">
              The People Behind It
            </span>
            <h2 className="font-display text-4xl font-bold text-[#0A1628] mt-2">Our Team</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center bg-[#FBF7EE] rounded-2xl p-8">
                <div className="relative w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 ring-4 ring-[#C9A84C]/30">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <h3 className="font-display font-bold text-[#0A1628] text-xl">{member.name}</h3>
                <p className="text-[#C9A84C] font-sans text-sm font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 font-sans text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
