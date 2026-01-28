import { Metadata } from 'next';
import Link from 'next/link';
import { agencyConfig } from '@/lib/config';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact Sand Springs Insurance at (918) 245-3360 or visit us at 203 N Main St. Suite A, Sand Springs, OK 74063.',
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-black text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-500 font-semibold uppercase tracking-wide text-sm mb-3">Contact Us</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Get in <span className="text-gold-500">Touch</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Stop by our Main Street office, give us a call, or request a quote online. We&rsquo;re here to help.
          </p>
        </div>
      </section>

      {/* Contact Info + Map */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-black text-gold-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Phone</h3>
                    <a href={agencyConfig.phoneHref} className="text-gold-600 hover:text-gold-700 text-lg font-semibold">
                      {agencyConfig.phone}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-black text-gold-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Address</h3>
                    <p className="text-gray-600">{agencyConfig.address.street}</p>
                    <p className="text-gray-600">
                      {agencyConfig.address.city}, {agencyConfig.address.state} {agencyConfig.address.zip}
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-black text-gold-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Office Hours</h3>
                    <p className="text-gray-600">Monday &ndash; Friday: 9:00 AM &ndash; 5:00 PM</p>
                    <p className="text-gray-600">Saturday &ndash; Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/quote"
                  className="inline-block bg-gold-500 text-black px-6 py-3 rounded font-semibold hover:bg-gold-400 transition"
                >
                  Request a Quote Online
                </Link>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-lg overflow-hidden shadow-lg h-[400px] md:h-auto">
              <iframe
                title="Sand Springs Insurance Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3252.5!2d-96.1089!3d36.1398!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s203+N+Main+St+Sand+Springs+OK+74063!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <CTASection heading="Ready for a Quote?" subheading="We make it easy to get covered. Start your free quote today." />
    </>
  );
}
