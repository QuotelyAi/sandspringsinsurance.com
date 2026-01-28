import Link from 'next/link';
import { agencyConfig, communityConfig } from '@/lib/config';

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400">
      {/* Community Callout */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
          <p className="text-gold-500 font-semibold">
            Proudly Serving the Sandite Community &bull; Go Sandites!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Column 1: NAP */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">
              <span className="text-gold-500">Sand Springs</span> Insurance
            </h3>
            <address className="not-italic text-sm leading-relaxed">
              <p>{agencyConfig.address.street}</p>
              <p>{agencyConfig.address.city}, {agencyConfig.address.state} {agencyConfig.address.zip}</p>
              <p className="mt-2">
                <a href={agencyConfig.phoneHref} className="text-gold-500 hover:text-gold-400 transition font-semibold">
                  {agencyConfig.phone}
                </a>
              </p>
            </address>
            <p className="text-xs mt-4">
              Mon&ndash;Fri: 9:00 AM &ndash; 5:00 PM
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-gold-500 transition">About Us</Link></li>
              <li><Link href="/services" className="hover:text-gold-500 transition">Services</Link></li>
              <li><Link href="/quote" className="hover:text-gold-500 transition">Get a Quote</Link></li>
              <li><Link href="/contact" className="hover:text-gold-500 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Legal & Community */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="hover:text-gold-500 transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-gold-500 transition">Terms of Service</Link></li>
            </ul>
            <div className="mt-6">
              <p className="text-xs">
                Licensed by the Oklahoma Insurance Department
              </p>
              {agencyConfig.oklahomaLicenseNumber && (
                <p className="text-xs mt-1">
                  License #{agencyConfig.oklahomaLicenseNumber}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-xs">
          <p>
            &copy; {new Date().getFullYear()} {agencyConfig.name}. All rights reserved.
          </p>
          <p className="mt-2 text-gray-500">
            {communityConfig.city}, Oklahoma &bull; Home &amp; Auto Insurance
          </p>
        </div>
      </div>
    </footer>
  );
}
