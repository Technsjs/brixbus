'use client';

import { Business, StoreTheme } from '@/lib/types';
import Image from 'next/image';
import { useState } from 'react';

interface StoreHeaderProps {
  business: Business;
  theme: StoreTheme;
}

export default function StoreHeader({ business, theme }: StoreHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Products & Services', href: '#products' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b"
      style={{ borderColor: `${theme.accentColor}1A` }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              {business.logoUrl ? (
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 relative">
                    <Image
                      src={business.logoUrl}
                      alt={business.name}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                  </div>
                  <div>
                    <h1 className="text-lg font-semibold" style={{ color: theme.textColor }}>{business.name}</h1>
                    {/* <p className="text-xs opacity-70" style={{ color: theme.textColor }}>{business.category}</p> */}
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${theme.accentColor}20` }}>
                    <span className="font-semibold" style={{ color: theme.accentColor }}>
                      {business.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h1 className="text-lg font-semibold" style={{ color: theme.textColor }}>{business.name}</h1>
                    {/* <p className="text-xs opacity-70" style={{ color: theme.textColor }}>{business.category}</p> */}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="px-3 py-2 text-sm font-medium transition-colors duration-200"
                style={{ color: theme.textColor }}
              >
                <span className="relative">
                  {item.name}
                  <span
                    className="absolute left-0 right-0 -bottom-1 h-[2px] scale-x-0 origin-left transition-transform duration-200"
                    style={{ backgroundColor: theme.accentColor }}
                  />
                </span>
              </a>
            ))}
          </nav>

          {/* Right side kept empty to match reference header (no CTA here) */}
          <div className="hidden md:flex items-center space-x-4" />

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="focus:outline-none"
              style={{ color: theme.textColor }}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t" style={{ borderColor: `${theme.accentColor}1A`, backgroundColor:  '#F8F8F8' }}>
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-base font-medium"
                  style={{ color: theme.textColor }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              {/* No CTA button in mobile menu to mirror reference */}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}