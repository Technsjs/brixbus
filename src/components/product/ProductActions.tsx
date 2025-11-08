'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { getTextColorForBackground } from '@/lib/utils';
import type { Product, Business, StoreTheme } from '@/lib/types';

interface ProductActionsProps {
  product: Product;
  business: Business;
  theme: StoreTheme;
}

export default function ProductActions({ product, business, theme }: ProductActionsProps) {
  const [quantity, setQuantity] = useState(1);

  const handleWhatsAppOrder = () => {
    const message = `Hi! I'm interested in ordering ${quantity}x ${product.name} from ${business.name}.`;
    const whatsappUrl = `https://wa.me/${business.phone?.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleCallBusiness = () => {
    if (business.phone) {
      window.open(`tel:${business.phone}`, '_self');
    }
  };

  const handleGetDirections = () => {
    if (business.locations && business.locations.length > 0) {
      const location = business.locations[0];
      const address = encodeURIComponent(`${location.address}, ${location.locationName}`);
      window.open(`https://maps.google.com/?q=${address}`, '_blank');
    }
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.9 }}
    >
      {/* Quantity Selector */}
      {product.trackStock && (
        <div className="space-y-3">
          <label className="text-sm font-semibold" style={{ color: theme.textColor }}>
            Quantity
          </label>
          <div className="flex items-center gap-4">
            <motion.button
              className="w-12 h-12 rounded-xl border-2 flex items-center justify-center font-bold text-lg transition-all duration-300 hover:scale-105"
              style={{ 
                borderColor: theme.accentColor,
                color: theme.accentColor,
                backgroundColor: `${theme.accentColor}10`
              }}
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              -
            </motion.button>
            <span 
              className="text-2xl font-bold px-4"
              style={{ color: theme.textColor }}
            >
              {quantity}
            </span>
            <motion.button
              className="w-12 h-12 rounded-xl border-2 flex items-center justify-center font-bold text-lg transition-all duration-300 hover:scale-105"
              style={{ 
                borderColor: theme.accentColor,
                color: theme.accentColor,
                backgroundColor: `${theme.accentColor}10`
              }}
              onClick={() => setQuantity(Math.min(product.stockQuantity || 999, quantity + 1))}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              +
            </motion.button>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-4">
        {/* Primary Action - WhatsApp */}
        <motion.button
          className="w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
          style={{ backgroundColor: '#25D366', color: getTextColorForBackground('#25D366') }}
          onClick={handleWhatsAppOrder}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
          </svg>
          Order on WhatsApp
        </motion.button>

        {/* Secondary Actions */}
        <div className="grid grid-cols-2 gap-4">
          <motion.button
            className="py-4 px-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
            style={{ 
              backgroundColor: `${theme.accentColor}15`,
              color: theme.accentColor,
              border: `2px solid ${theme.accentColor}30`
            }}
            onClick={handleCallBusiness}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call Now
          </motion.button>

          <motion.button
            className="py-4 px-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
            style={{ 
              backgroundColor: `${theme.accentColor}15`,
              color: theme.accentColor,
              border: `2px solid ${theme.accentColor}30`
            }}
            onClick={handleGetDirections}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Directions
          </motion.button>
        </div>
      </div>

      {/* Product Features */}
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0 }}
      >
        <h3 className="text-lg font-semibold" style={{ color: theme.textColor }}>
          Why Choose This Product?
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div 
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${theme.accentColor}20` }}
            >
              <svg className="w-4 h-4" style={{ color: theme.accentColor }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-sm font-medium" style={{ color: theme.textColor }}>
              High Quality Product
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            <div 
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${theme.accentColor}20` }}
            >
              <svg className="w-4 h-4" style={{ color: theme.accentColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-sm font-medium" style={{ color: theme.textColor }}>
              Fast Delivery Available
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div 
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${theme.accentColor}20` }}
            >
              <svg className="w-4 h-4" style={{ color: theme.accentColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <span className="text-sm font-medium" style={{ color: theme.textColor }}>
              Customer Satisfaction Guaranteed
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
