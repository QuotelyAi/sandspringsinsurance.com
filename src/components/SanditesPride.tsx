import { communityConfig } from '@/lib/config';

export default function SanditesPride() {
  return (
    <section className="py-16 md:py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Championship Callout */}
          <div>
            <p className="text-gold-500 font-semibold uppercase tracking-wide text-sm mb-3">
              Sandite Pride
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Congratulations, <span className="text-gold-500">{communityConfig.championship.year} State Champions!</span>
            </h2>
            <p className="text-gray-300 mb-4 leading-relaxed">
              The {communityConfig.school} {communityConfig.mascot} brought home the state football
              championship&mdash;and the entire city celebrated. That&rsquo;s what makes Sand Springs
              special: when one of us wins, we all win.
            </p>
            <p className="text-gray-400 leading-relaxed">
              We&rsquo;re proud to protect the families who fill those stands on Friday nights,
              the coaches who shape our kids, and the community that rallies behind Black and Gold.
            </p>
          </div>

          {/* Right: Charles Page History */}
          <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
            <h3 className="text-xl font-bold text-gold-500 mb-4">
              Built on {communityConfig.founder}&rsquo;s Vision
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              In 1911, {communityConfig.founder} founded Sand Springs as a home for
              widows and orphans&mdash;a community built on the idea that neighbors take
              care of each other.
            </p>
            <p className="text-gray-400 leading-relaxed">
              That spirit lives on today in every Sandite family. And it&rsquo;s why we do
              what we do: protecting your home, your car, and your family is how we carry
              forward the legacy of looking out for one another.
            </p>
            <div className="mt-6 pt-6 border-t border-gray-800">
              <p className="text-gold-500 font-semibold text-sm">
                &ldquo;Take care of your neighbors&rdquo; &mdash; The Sand Springs Way
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
