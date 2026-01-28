import Link from 'next/link';
import { agencyConfig } from '@/lib/config';

interface CTASectionProps {
  heading?: string;
  subheading?: string;
}

export default function CTASection({
  heading = 'Ready to Protect What Matters?',
  subheading = 'Get a free, no-obligation quote on home or auto insurance today.',
}: CTASectionProps) {
  return (
    <section className="py-16 md:py-20 bg-gold-500">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
          {heading}
        </h2>
        <p className="text-lg text-black/80 mb-8">
          {subheading}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/quote"
            className="bg-black text-gold-500 px-8 py-4 rounded font-bold text-lg hover:bg-gray-900 transition"
          >
            Get a Free Quote
          </Link>
          <a
            href={agencyConfig.phoneHref}
            className="border-2 border-black text-black px-8 py-4 rounded font-bold text-lg hover:bg-black hover:text-gold-500 transition"
          >
            Call {agencyConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
