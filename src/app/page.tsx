import HeroSection from '@/components/HeroSection';
import WhyChooseUs from '@/components/WhyChooseUs';
import SanditesPride from '@/components/SanditesPride';
import CTASection from '@/components/CTASection';
import ServiceCard from '@/components/ServiceCard';

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhyChooseUs />

      {/* Services Overview */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Insurance Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive home and auto coverage tailored for Sand Springs families.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <ServiceCard
              title="Auto Insurance"
              description="Oklahoma requires 25/50/25 minimum liability. We'll find you the right coverage at the best rate."
              features={[
                'Liability, collision & comprehensive',
                'Uninsured motorist protection',
                'Multi-vehicle discounts',
                'SR-22 filing available',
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
              description="Protect your Sand Springs home from Oklahoma weather, theft, and liability."
              features={[
                'Dwelling & personal property coverage',
                'Oklahoma storm & hail protection',
                'Liability & medical payments',
                'Bundle with auto and save',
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

      <SanditesPride />
      <CTASection />
    </>
  );
}
