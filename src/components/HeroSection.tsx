import Link from 'next/link';
import { agencyConfig } from '@/lib/config';

export default function HeroSection() {
  return (
    <section className="bg-black text-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gold-500 font-semibold tracking-wide uppercase text-sm mb-4">
          Proudly Serving Sand Springs, Oklahoma
        </p>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Protecting <span className="text-gold-500">Sand Springs</span> Families
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-4">
          Home &amp; Auto Insurance from a team that knows your community.
        </p>
        <p className="text-gray-400 max-w-2xl mx-auto mb-10">
          Founded on the same values Charles Page built this city on&mdash;taking care of our neighbors.
          We compare rates from top carriers to protect what matters most to you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/quote"
            className="bg-gold-500 text-black px-8 py-4 rounded font-bold text-lg hover:bg-gold-400 transition"
          >
            Get a Free Quote
          </Link>
          <a
            href={agencyConfig.phoneHref}
            className="border-2 border-gold-500 text-gold-500 px-8 py-4 rounded font-bold text-lg hover:bg-gold-500 hover:text-black transition"
          >
            Call {agencyConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
