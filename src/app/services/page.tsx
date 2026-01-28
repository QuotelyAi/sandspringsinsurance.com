import { Metadata } from 'next';
import ServiceCard from '@/components/ServiceCard';
import CTASection from '@/components/CTASection';
import { oklahomaCompliance } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Insurance Services',
  description: 'Home and auto insurance services in Sand Springs, OK. Compare rates from multiple carriers for the best coverage.',
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-black text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-500 font-semibold uppercase tracking-wide text-sm mb-3">Our Services</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Home &amp; Auto <span className="text-gold-500">Insurance</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Comprehensive coverage for Sand Springs families. We compare rates from multiple
            carriers to protect what matters most.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <ServiceCard
              title="Auto Insurance"
              description="Oklahoma law requires minimum 25/50/25 liability coverage. We help you meet that requirement and protect beyond the minimum."
              features={[
                'Liability coverage (required by OK law)',
                'Collision & comprehensive',
                'Uninsured/underinsured motorist',
                'Medical payments coverage',
                'Rental car reimbursement',
                'Multi-vehicle & multi-policy discounts',
                'SR-22 filing assistance',
              ]}
              href="/quote"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
            />
            <ServiceCard
              title="Home Insurance"
              description="Protect your Sand Springs home from Oklahoma storms, hail, theft, and liability with coverage from top carriers."
              features={[
                'Dwelling coverage',
                'Personal property protection',
                'Oklahoma storm & hail coverage',
                'Liability protection',
                'Medical payments to others',
                'Loss of use / additional living expenses',
                'Bundle with auto for savings',
              ]}
              href="/quote"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              }
            />
          </div>
        </div>
      </section>

      {/* Oklahoma Requirements */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Oklahoma Insurance Requirements
          </h2>
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Minimum Auto Liability Coverage</h3>
            <p className="text-gray-600 mb-6">
              Oklahoma law requires all drivers to carry minimum liability insurance:
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-3xl font-bold text-gold-600">
                  ${(oklahomaCompliance.minimumCoverage.bodilyInjuryPerPerson / 1000)}K
                </p>
                <p className="text-sm text-gray-600 mt-1">Bodily Injury<br />Per Person</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-3xl font-bold text-gold-600">
                  ${(oklahomaCompliance.minimumCoverage.bodilyInjuryPerAccident / 1000)}K
                </p>
                <p className="text-sm text-gray-600 mt-1">Bodily Injury<br />Per Accident</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-3xl font-bold text-gold-600">
                  ${(oklahomaCompliance.minimumCoverage.propertyDamage / 1000)}K
                </p>
                <p className="text-sm text-gray-600 mt-1">Property<br />Damage</p>
              </div>
            </div>
            <p className="text-sm text-gray-500">
              {oklahomaCompliance.minimumCoverage.description}. We recommend coverage above the state
              minimum to fully protect your assets.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
