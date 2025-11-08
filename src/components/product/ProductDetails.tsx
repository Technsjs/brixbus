'use client';

import { motion } from 'framer-motion';
import type { Product, Business, StoreTheme } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

interface ProductDetailsProps {
  product: Product;
  business: Business;
  theme: StoreTheme;
}

export default function ProductDetails({ product, business, theme }: ProductDetailsProps) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercentage = hasDiscount 
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  return (
    <div className="space-y-8">
      {/* Business Info */}
      <motion.div
        className="flex items-center gap-3"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        {business.logoUrl && (
          <img
            src={business.logoUrl}
            alt={business.name}
            className="w-10 h-10 rounded-xl object-cover"
          />
        )}
        <div>
          <p className="text-sm font-semibold" style={{ color: theme.textColor }}>
            {business.name}
          </p>
          {business.isVerified && (
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" style={{ color: theme.accentColor }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-xs font-medium" style={{ color: theme.accentColor }}>
                Verified Business
              </span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Product Title */}
      <motion.h1
        className="text-4xl lg:text-5xl font-bold leading-tight"
        style={{ color: theme.textColor }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {product.name}
      </motion.h1>

      {/* Category */}
      <motion.div
        className="flex items-center gap-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <span 
          className="px-4 py-2 rounded-full text-sm font-semibold"
          style={{ 
            backgroundColor: `${theme.accentColor}15`,
            color: theme.accentColor
          }}
        >
          {product.category}
        </span>
        {product.productType === 'service' && (
          <span 
            className="px-4 py-2 rounded-full text-sm font-semibold"
            style={{ 
              backgroundColor: `${theme.secondaryColor}15`,
              color: theme.secondaryColor
            }}
          >
            Service
          </span>
        )}
      </motion.div>

      {/* Price */}
      <motion.div
        className="flex items-baseline gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <span 
          className="text-5xl font-bold"
          style={{ color: theme.accentColor }}
        >
          {formatCurrency(product.price, product.currency)}
        </span>
        {hasDiscount && (
          <span 
            className="text-2xl opacity-60 line-through"
            style={{ color: theme.textColor }}
          >
            {formatCurrency(product.originalPrice!, product.currency)}
          </span>
        )}
      </motion.div>

      {/* Description */}
      {product.description && (
        <motion.div
          className="prose prose-lg max-w-none"
          style={{ color: theme.textColor }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="text-lg leading-relaxed opacity-90">
            {product.description}
          </p>
        </motion.div>
      )}

      {/* Product Stats */}
      <motion.div
        className="grid grid-cols-2 gap-6 py-6 border-t border-b"
        style={{ borderColor: `${theme.accentColor}20` }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        {/* Rating */}
        {product.stats.reviewCount > 0 && (
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-2xl font-bold" style={{ color: theme.textColor }}>
                {product.stats.rating.toFixed(1)}
              </span>
            </div>
            <p className="text-sm opacity-70" style={{ color: theme.textColor }}>
              {product.stats.reviewCount} reviews
            </p>
          </div>
        )}

        {/* Views */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <svg className="w-5 h-5" style={{ color: theme.accentColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span className="text-2xl font-bold" style={{ color: theme.textColor }}>
              {product.stats.views}
            </span>
          </div>
          <p className="text-sm opacity-70" style={{ color: theme.textColor }}>
            views
          </p>
        </div>
      </motion.div>

      {/* Stock Information */}
      {product.trackStock && (
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <svg className="w-5 h-5" style={{ color: theme.accentColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <span className="text-sm font-medium" style={{ color: theme.textColor }}>
            Stock: {product.stockQuantity || 0} left
          </span>
        </motion.div>
      )}

      {/* Variants */}
      {product.variants && product.variants.length > 0 && (
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h3 className="text-lg font-semibold" style={{ color: theme.textColor }}>
            Available Variants
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {product.variants.map((variant, index) => (
              <div
                key={variant.id}
                className="flex items-center justify-between p-4 rounded-xl border"
                style={{ 
                  borderColor: `${theme.accentColor}20`,
                  backgroundColor: `${theme.accentColor}05`
                }}
              >
                <div>
                  <p className="font-medium" style={{ color: theme.textColor }}>
                    {variant.name}: {variant.value}
                  </p>
                  {variant.priceAdjustment && (
                    <p className="text-sm opacity-70" style={{ color: theme.textColor }}>
                      {variant.priceAdjustment > 0 ? '+' : ''}{formatCurrency(variant.priceAdjustment, product.currency)}
                    </p>
                  )}
                </div>
                <span 
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    variant.isAvailable ? 'text-white' : 'text-gray-500'
                  }`}
                  style={{
                    backgroundColor: variant.isAvailable ? theme.accentColor : '#9ca3af'
                  }}
                >
                  {variant.isAvailable ? 'Available' : 'Unavailable'}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
