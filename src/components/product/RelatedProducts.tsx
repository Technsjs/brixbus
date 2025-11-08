'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import type { Business, StoreTheme } from '@/lib/types';
import { getProducts } from '@/lib/business';
import { formatCurrency } from '@/lib/utils';

interface RelatedProductsProps {
  business: Business;
  theme: StoreTheme;
  currentProductId: string;
}

export default function RelatedProducts({ business, theme, currentProductId }: RelatedProductsProps) {
  // For now, we'll show a placeholder. In a real implementation, you'd fetch related products
  const relatedProducts = [
    {
      id: 'related-1',
      name: 'Related Product 1',
      price: 15000,
      currency: 'NGN',
      images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'],
      slug: 'related-product-1',
      category: 'Electronics',
      isAvailable: true,
      stats: { rating: 4.5, reviewCount: 12, views: 89 }
    },
    {
      id: 'related-2',
      name: 'Related Product 2',
      price: 25000,
      currency: 'NGN',
      images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'],
      slug: 'related-product-2',
      category: 'Electronics',
      isAvailable: true,
      stats: { rating: 4.8, reviewCount: 25, views: 156 }
    },
    {
      id: 'related-3',
      name: 'Related Product 3',
      price: 35000,
      currency: 'NGN',
      images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'],
      slug: 'related-product-3',
      category: 'Electronics',
      isAvailable: true,
      stats: { rating: 4.2, reviewCount: 8, views: 67 }
    }
  ];

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <motion.section
      className="py-16"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center mb-12">
        <motion.h2
          className="text-4xl font-bold mb-4"
          style={{ color: theme.textColor }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          You Might Also Like
        </motion.h2>
        <motion.p
          className="text-lg opacity-80 max-w-2xl mx-auto"
          style={{ color: theme.textColor }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Discover more amazing products from {business.name}
        </motion.p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {relatedProducts.map((product, index) => (
          <motion.div
            key={product.id}
            className="group rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border"
            style={{ 
              borderColor: `${theme.accentColor}20`,
              backgroundColor:  '#F8F8F8'
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.6, 
              delay: 0.4 + (index * 0.1),
              ease: "easeOut"
            }}
            whileHover={{ 
              y: -8,
              scale: 1.02,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
          >
            <Link href={`/product/${product.slug}`}>
              {/* Product Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Availability Badge */}
                <div className="absolute top-4 left-4">
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm"
                    style={{
                      backgroundColor: product.isAvailable 
                        ? `${theme.accentColor}90` 
                        : '#ef444490',
                      color: 'white'
                    }}
                  >
                    {product.isAvailable ? 'Available' : 'Out of Stock'}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                {/* Category */}
                <p 
                  className="text-sm font-medium mb-2"
                  style={{ color: theme.accentColor }}
                >
                  {product.category}
                </p>

                {/* Product Name */}
                <h3 
                  className="text-xl font-bold mb-3 group-hover:opacity-80 transition-opacity line-clamp-2"
                  style={{ color: theme.textColor }}
                >
                  {product.name}
                </h3>

                {/* Price */}
                <div className="mb-4">
                  <span 
                    className="text-2xl font-bold"
                    style={{ color: theme.accentColor }}
                  >
                    {formatCurrency(product.price, product.currency)}
                  </span>
                </div>

                {/* Rating */}
                {product.stats.reviewCount > 0 && (
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-sm font-semibold" style={{ color: theme.textColor }}>
                        {product.stats.rating.toFixed(1)} ({product.stats.reviewCount})
                      </span>
                    </div>
                  </div>
                )}

                {/* View Button */}
                <div className="flex gap-3">
                  <button 
                    className="flex-1 py-3 px-4 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105"
                    style={{ backgroundColor: theme.accentColor }}
                  >
                    View Details
                  </button>
                  <button 
                    className="px-4 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                    style={{ 
                      backgroundColor: `${theme.accentColor}15`,
                      color: theme.accentColor,
                      border: `2px solid ${theme.accentColor}30`
                    }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* View All Products Link */}
      <motion.div
        className="text-center mt-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <Link
          href={`/business/${business.slug}#products`}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
          style={{ 
            backgroundColor: `${theme.accentColor}15`,
            color: theme.accentColor,
            border: `2px solid ${theme.accentColor}30`
          }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
          View All Products
        </Link>
      </motion.div>
    </motion.section>
  );
}
