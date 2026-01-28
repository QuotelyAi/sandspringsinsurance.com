import Link from 'next/link';

interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
  href: string;
  icon: React.ReactNode;
}

export default function ServiceCard({ title, description, features, href, icon }: ServiceCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8 hover:shadow-lg transition">
      <div className="w-14 h-14 bg-black text-gold-500 rounded-lg flex items-center justify-center mb-5">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 mb-5">{description}</p>
      <ul className="space-y-2 mb-6">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-gray-700 text-sm">
            <svg className="h-5 w-5 text-gold-500 flex-shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className="inline-block bg-gold-500 text-black px-6 py-3 rounded font-semibold hover:bg-gold-400 transition"
      >
        Get a Quote
      </Link>
    </div>
  );
}
