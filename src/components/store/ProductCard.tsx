'use client';

import { Product, StoreTheme } from '@/lib/types';
import Image from 'next/image';
import { formatCurrency, getDiscountPercentage } from '@/lib/utils';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  theme: StoreTheme;
  businessName?: string;
  businessVerified?: boolean;
  distanceKm?: number;
  className?: string;
  onLike?: (productId: string) => void;
  onViewDetails?: (productId: string) => void;
}

export default function ProductCard({ 
  product, 
  theme,
  businessName, 
  businessVerified = false,
  distanceKm,
  className = '',
  onLike,
  onViewDetails
}: ProductCardProps) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercentage = hasDiscount 
    ? getDiscountPercentage(product.originalPrice!, product.price)
    : 0;

  const getDistanceDisplay = () => {
    if (!distanceKm) return null;
    
    if (distanceKm < 0.5) {
      return { text: 'Right here', color: 'text-green-600' };
    } else if (distanceKm <= 1.5) {
      const walkTime = Math.max(1, Math.round((distanceKm / 5.0) * 60));
      return { 
        text: `${distanceKm.toFixed(1)}km • ${walkTime} min walk`, 
        color: 'text-green-600' 
      };
    } else if (distanceKm <= 10.0) {
      const driveTime = Math.max(1, Math.round((distanceKm / 25.0) * 60));
      return { 
        text: `${Math.round(distanceKm)}km • ${driveTime} min drive`, 
        color: 'text-green-600' 
      };
    } else if (distanceKm <= 30.0) {
      return { 
        text: `${Math.round(distanceKm)}km away`, 
        color: 'text-orange-600' 
      };
    } else {
      return { 
        text: `${Math.round(distanceKm)}km away`, 
        color: 'text-red-600' 
      };
    }
  };

  const distanceInfo = getDistanceDisplay();

  return (
    <motion.div 
      className={`group rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border ${className}`}
      style={{ 
        borderColor: '#E5E7EB',
        backgroundColor: '#F8F8F8'
      }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
    >
      {/* Product Image */}
      <div className="relative h-52 overflow-hidden">
        {/* Image fallback if not available or fails to load */}
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Image
            src={
              product.images && product.images.length > 0 && product.images[0]
                ? product.images[0]
                : "https://res.cloudinary.com/dijhekwvl/image/upload/v1760722994/empty-removebg-preview_ssfte8.png"
            }
            alt={product.name}
            fill
            className="object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              // Only replace if not already on fallback,
              // prevent infinite loop due to broken fallback
              if (
                target.src !==
                "https://res.cloudinary.com/dijhekwvl/image/upload/v1760722994/empty-removebg-preview_ssfte8.png"
              ) {
                target.onerror = null;
                target.src =
                  "https://res.cloudinary.com/dijhekwvl/image/upload/v1760722994/empty-removebg-preview_ssfte8.png";
              }
            }}
          />
          {/* Overlay if missing image: subtle gray background and a simple icon/text */}
          {(!product.images ||
            !product.images.length ||
            !product.images[0]) && (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ backgroundColor: "#F3F4F6" }}
            >
              <motion.img
                src="https://res.cloudinary.com/dijhekwvl/image/upload/v1760722994/empty-removebg-preview_ssfte8.png"
                alt="No product image"
                className="object-contain max-h-28 opacity-60"
                initial={{ scale: 1 }}
                animate={{
                  scale: [1, 1.07, 1],
                  rotate: [0, 7, -7, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          )}
        </motion.div>

        {/* Availability Badge */}
        <motion.div 
          className="absolute top-3 left-3"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <span className={`px-3 py-1.5 rounded-full text-[10px] font-semibold ${
            product.isAvailable 
              ? 'text-white' 
              : 'text-white'
          }`}
          style={{
            backgroundColor: product.isAvailable 
              ? '#10B981' 
              : '#ef444490'
          }}>
            {product.isAvailable ? 'Available' : 'Out of Stock'}
          </span>
        </motion.div>

        {/* Discount Badge */}
        {hasDiscount && (
          <motion.div 
            className="absolute top-4 right-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="bg-red-500 text-white px-3 py-2 rounded-full text-xs font-bold shadow-lg">
              -{discountPercentage}%
            </div>
          </motion.div>
        )}

        {/* Removed floating favorite/like button */}
      </div>

      {/* Product Info */}
      <div className="p-5">
        {/* Business Name with Verification */}
        {businessName && (
          <motion.div 
            className="flex items-center gap-2 mb-3"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <p className="text-sm font-medium opacity-70 line-clamp-1" style={{ color: theme.textColor }}>
              {businessName}
            </p>
            {businessVerified && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold" style={{ backgroundColor: '#FFEDD5', color: '#C2410C' }}>
                <svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Verified
              </span>
            )}
          </motion.div>
        )}

        {/* Product Name */}
        <motion.h3 
          className="text-lg font-semibold mb-2 line-clamp-2 group-hover:opacity-80 transition-opacity"
          style={{ color: theme.textColor }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {product.name}
        </motion.h3>
        
        {/* Category */}
        <motion.p 
          className="text-sm font-medium mb-4 line-clamp-1"
          style={{ color: theme.accentColor }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          {product.category}
        </motion.p>

        {/* Description */}
        {product.description && (
          <motion.p 
            className="mb-4 line-clamp-2 text-sm opacity-80"
            style={{ color: theme.textColor }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            {product.description}
          </motion.p>
        )}

        {/* Price Section */}
        <motion.div 
          className="mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xl font-bold" style={{ color: theme.textColor }}>
              {formatCurrency(product.price, product.currency)}
            </span>
            {hasDiscount && (
              <span className="text-sm opacity-60 line-through" style={{ color: theme.textColor }}>
                {formatCurrency(product.originalPrice!, product.currency)}
              </span>
            )}
          </div>
          
          {/* Stock Info */}
          {product.trackStock && product.stockQuantity !== undefined && (
            <p className="text-sm opacity-70" style={{ color: theme.textColor }}>
              Stock: {product.stockQuantity} left
            </p>
          )}
        </motion.div>

        {/* Rating and Stats */}
        {product.stats.reviewCount > 0 && (
          <motion.div 
            className="flex items-center gap-4 mb-4 text-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-semibold" style={{ color: theme.textColor }}>
                {product.stats.rating.toFixed(1)} ({product.stats.reviewCount})
              </span>
            </div>
            
            {product.stats.likes > 0 && (
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" style={{ color: theme.accentColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span className="font-semibold" style={{ color: theme.textColor }}>
                  {product.stats.likes}
                </span>
              </div>
            )}
          </motion.div>
        )}

        {/* Distance and Location */}
        {distanceInfo && (
          <div className="flex items-center gap-2 mb-4">
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className={`text-sm font-medium ${distanceInfo.color}`}>
              {distanceInfo.text}
            </span>
          </div>
        )}

        {/* Product Type Badge */}
        {product.productType === 'service' && (
          <div className="mb-4">
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Service
            </span>
          </div>
        )}

        {/* Variants Info */}
        {product.variants && product.variants.length > 0 && (
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              {product.variants.length} variants available
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <motion.div 
          className="flex gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.0 }}
        >
          <motion.button 
            onClick={() => onViewDetails?.(product.id)}
            className="flex-1 py-2.5 px-4 rounded-md text-sm font-semibold text-white"
            style={{ backgroundColor: '#111827' }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Details
          </motion.button>
          <motion.button 
            className="px-4 py-2.5 rounded-md text-sm font-semibold"
            style={{ 
              backgroundColor: '#111827',
              color: '#FFFFFF',
              border: '1px solid #111827'
            }}
            onClick={() => {
              const ios = 'briconnix://';
              const android = 'intent://briconnix#Intent;scheme=briconnix;package=com.briconnix.app;end';
              const webStore = 'https://briconnix.com/app';
              const isAndroid = /Android/i.test(navigator.userAgent);
              const target = isAndroid ? android : ios;
              const timeout = setTimeout(() => {
                window.open(webStore, '_blank');
              }, 800);
              window.location.href = target;
              setTimeout(() => clearTimeout(timeout), 1200);
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Reserve
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}
