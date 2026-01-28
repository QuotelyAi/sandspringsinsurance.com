import { Metadata } from 'next';
import Link from 'next/link';
import { agencyConfig, communityConfig } from '@/lib/config';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Sand Springs Insurance is a local independent agency on Main Street, proudly serving the Sandite community with home and auto insurance.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-black text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-500 font-semibold uppercase tracking-wide text-sm mb-3">About Us</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Your Neighbors on <span className="text-gold-500">Main Street</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We&rsquo;re a local independent insurance agency in Sand Springs, Oklahoma&mdash;protecting
            families and serving the community we love.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {agencyConfig.name} was built on a simple idea: Sand Springs families deserve
                an insurance agent who knows them by name, lives in their community, and fights
                for the best rates on their behalf.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Located at {agencyConfig.address.street} in the heart of downtown Sand Springs,
                we&rsquo;re an independent agency. That means we&rsquo;re not locked into one
                insurance company&mdash;we shop multiple carriers to find you the right coverage
                at the best price.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Whether you need auto insurance for your daily commute or home insurance to
                protect your family from Oklahoma weather, we&rsquo;re here to help.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Community Roots</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Sand Springs was founded in 1911 by {communityConfig.founder}, a philanthropist
                who envisioned a community where neighbors look out for one another. That same
                spirit drives everything we do.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We&rsquo;re proud to be part of the Sandite community. From Friday night football
                at {communityConfig.school} to the Herr&rsquo;s Park Fourth of July celebration,
                this is our home.
              </p>
              <p className="text-gray-700 leading-relaxed">
                And we were thrilled to watch the {communityConfig.mascot} bring home
                the {communityConfig.championship.year} state football championship.
                Black and Gold forever.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">What We Offer</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Independent Agency</h3>
              <p className="text-gray-600">
                We represent multiple carriers, not just one. That means we can compare rates
                and find the best fit for your situation.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Home &amp; Auto</h3>
              <p className="text-gray-600">
                We specialize in home and auto insurance for Sand Springs families.
                Bundle both and save.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Local Service</h3>
              <p className="text-gray-600">
                Walk into our Main Street office or give us a call. We&rsquo;re here
                when you need us.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Claims Support</h3>
              <p className="text-gray-600">
                When you need to file a claim, we&rsquo;re your advocate. We help you
                navigate the process from start to finish.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Carrier Partners */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Carrier Partners</h2>
          <p className="text-gray-600 mb-8">
            We work with trusted insurance carriers to find you the best rates.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {agencyConfig.carriers.map((carrier) => (
              <span
                key={carrier.id}
                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium"
              >
                {carrier.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTASection heading="Ready to Get Started?" subheading="Let us find the right coverage for your family." />
    </>
  );
}
