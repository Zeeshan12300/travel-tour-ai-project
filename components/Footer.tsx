import Link from 'next/link';
import { Compass, MapPin, Mail, Phone, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A1628] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-[#C9A84C] rounded-full flex items-center justify-center">
                <Compass className="w-5 h-5 text-[#01411C]" />
              </div>
              <div>
                <span className="font-display text-white font-bold text-lg leading-none block">Explore</span>
                <span className="text-[#C9A84C] text-xs tracking-[0.2em] uppercase font-sans">Pakistan</span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed font-sans mb-6">
              Discover Pakistan&apos;s untold beauty — from the world&apos;s highest peaks to ancient civilizations that shaped humanity.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-[#C9A84C] rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-[#C9A84C] rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-[#C9A84C] rounded-full flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#C9A84C] font-sans font-semibold text-sm tracking-widest uppercase mb-5">
              Explore
            </h3>
            <ul className="space-y-3">
              {[
                { href: '/destinations', label: 'All Destinations' },
                { href: '/destinations?category=Mountains', label: 'Mountain Destinations' },
                { href: '/destinations?category=Heritage', label: 'Heritage Sites' },
                { href: '/destinations?category=Adventure', label: 'Adventure Travel' },
                { href: '/blog', label: 'Travel Blog' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#C9A84C] text-sm font-sans transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-[#C9A84C] font-sans font-semibold text-sm tracking-widest uppercase mb-5">
              Information
            </h3>
            <ul className="space-y-3">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact Us' },
                { href: '/about#mission', label: 'Our Mission' },
                { href: '/about#team', label: 'Our Team' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#C9A84C] text-sm font-sans transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#C9A84C] font-sans font-semibold text-sm tracking-widest uppercase mb-5">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/60 text-sm font-sans">
                <MapPin className="w-4 h-4 mt-0.5 text-[#C9A84C] shrink-0" />
                Islamabad, Pakistan
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm font-sans">
                <Mail className="w-4 h-4 text-[#C9A84C] shrink-0" />
                zeeshansialvi321@gmail.com
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm font-sans">
                <Phone className="w-4 h-4 text-[#C9A84C] shrink-0" />
                +92 315 4812662
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs font-sans">
            © 2026 Explore Pakistan. All rights reserved.
          </p>
          <p className="text-white/40 text-xs font-sans">
            Built with ❤️ for the love of Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
