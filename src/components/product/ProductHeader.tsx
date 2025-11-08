'use client';

import { motion } from 'framer-motion';
import { getTextColorForBackground } from '@/lib/utils';
import Link from 'next/link';
import type { Business, StoreTheme } from '@/lib/types';

interface ProductHeaderProps {
  business: Business;
  theme: StoreTheme;
}

export default function ProductHeader({ business, theme }: ProductHeaderProps) {
  return (
    <motion.header 
      className="sticky top-0 z-50 backdrop-blur-md border-b"
      style={{ 
        backgroundColor: '#F8F8F8',
        borderColor: `${theme.accentColor}20`
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link 
              href={`/business/${business.slug}`}
              className="flex items-center gap-3"
            >
              {business.logoUrl && (
                <img
                  src={business.logoUrl}
                  alt={business.name}
                  className="w-8 h-8 rounded-lg object-cover"
                />
              )}
              <span 
                className="text-xl font-bold"
                style={{ color: theme.textColor }}
              >
                {business.name}
              </span>
            </Link>
          </motion.div>

          {/* Navigation */}
          <motion.nav
            className="hidden md:flex items-center gap-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link 
              href={`/business/${business.slug}`}
              className="text-sm font-medium hover:opacity-80 transition-opacity"
              style={{ color: theme.textColor }}
            >
              Back to Business
            </Link>
            <Link 
              href={`/business/${business.slug}#products`}
              className="text-sm font-medium hover:opacity-80 transition-opacity"
              style={{ color: theme.textColor }}
            >
              All Products
            </Link>
            <Link 
              href={`/business/${business.slug}#contact`}
              className="text-sm font-medium hover:opacity-80 transition-opacity"
              style={{ color: theme.textColor }}
            >
              Contact
            </Link>
          </motion.nav>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              href={`/business/${business.slug}`}
              className="px-6 py-2 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105"
              style={{ backgroundColor: theme.accentColor, color: getTextColorForBackground(theme.accentColor) }}
            >
              Visit Store
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
