'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import type { Product, StoreTheme } from '@/lib/types';

interface ProductGalleryProps {
  product: Product;
  theme: StoreTheme;
}

export default function ProductGallery({ product, theme }: ProductGalleryProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const images = product.images && product.images.length > 0 
    ? product.images 
    : []; // Empty array if no images

  const hasImages = images.length > 0;

  return (
    <div className="space-y-6">
      {/* Main Image */}
      <motion.div
        className="relative aspect-square rounded-3xl overflow-hidden bg-gray-100"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <AnimatePresence mode="wait">
          {hasImages ? (
            <motion.div
              key={selectedImageIndex}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full"
            >
              <Image
                src={images[selectedImageIndex]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          ) : (
            <motion.div
              className="w-full h-full flex items-center justify-center"
              style={{ backgroundColor: `${theme.accentColor}10` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div 
                className="text-9xl"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {product.productType === 'service' ? '🔧' : '📦'}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Image Navigation Arrows */}
        {hasImages && images.length > 1 && (
          <>
            <motion.button
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
              onClick={() => setSelectedImageIndex(prev => 
                prev === 0 ? images.length - 1 : prev - 1
              )}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            <motion.button
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
              onClick={() => setSelectedImageIndex(prev => 
                prev === images.length - 1 ? 0 : prev + 1
              )}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </>
        )}

        {/* Availability Badge */}
        <motion.div
          className="absolute top-6 left-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <span 
            className="px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm"
            style={{
              backgroundColor: product.isAvailable 
                ? `${theme.accentColor}90` 
                : '#ef444490',
              color: 'white'
            }}
          >
            {product.isAvailable ? 'Available' : 'Out of Stock'}
          </span>
        </motion.div>

        {/* Discount Badge */}
        {product.originalPrice && product.originalPrice > product.price && (
          <motion.div
            className="absolute top-6 right-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
              -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Thumbnail Images */}
      {hasImages && images.length > 1 && (
        <motion.div
          className="flex gap-4 overflow-x-auto pb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {images.map((image, index) => (
            <motion.button
              key={index}
              className={`relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 transition-all duration-300 ${
                selectedImageIndex === index 
                  ? 'ring-2 ring-offset-2' 
                  : 'opacity-60 hover:opacity-100'
              }`}
              style={{
                ringColor: theme.accentColor,
                ringOffsetColor: "#F8F8F8"
              }}
              onClick={() => setSelectedImageIndex(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Image
                src={image}
                alt={`${product.name} ${index + 1}`}
                fill
                className="object-cover"
              />
            </motion.button>
          ))}
        </motion.div>
      )}
    </div>
  );
}
