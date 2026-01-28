'use client';

import { useState } from 'react';
import Link from 'next/link';
import { navigation, agencyConfig } from '@/lib/config';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-black text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Name */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-gold-500">Sand Springs</span>
            <span className="text-xl font-light">Insurance</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  item.label === 'Get a Quote'
                    ? 'bg-gold-500 text-black px-5 py-2 rounded font-semibold hover:bg-gold-400 transition'
                    : 'text-gray-300 hover:text-gold-500 transition text-sm font-medium'
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Phone (Desktop) */}
          <a
            href={agencyConfig.phoneHref}
            className="hidden lg:flex items-center gap-2 text-gold-500 hover:text-gold-400 transition font-semibold"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            {agencyConfig.phone}
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-300 hover:text-gold-500 transition"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-800">
            <div className="flex flex-col gap-2 pt-4">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={
                    item.label === 'Get a Quote'
                      ? 'bg-gold-500 text-black px-4 py-2 rounded font-semibold text-center hover:bg-gold-400 transition'
                      : 'text-gray-300 hover:text-gold-500 transition px-4 py-2'
                  }
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={agencyConfig.phoneHref}
                className="text-gold-500 font-semibold px-4 py-2"
              >
                Call: {agencyConfig.phone}
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
