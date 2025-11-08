'use client';

import { Product, StoreTheme } from '@/lib/types';
import ProductCard from './ProductCard';
import { motion } from 'framer-motion';

interface ProductGridProps {
  products: Product[];
  theme: StoreTheme;
  businessName?: string;
  businessVerified?: boolean;
  onProductLike?: (productId: string) => void;
  onProductView?: (productId: string) => void;
}

export default function ProductGrid({ 
  products, 
  theme,
  businessName, 
  businessVerified = false,
  onProductLike,
  onProductView
}: ProductGridProps) {
  if (!products || products.length === 0) {
    return (
      <section id="products" className="py-20" style={{ backgroundColor: '#F8F8F8' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center" 
                 style={{ backgroundColor: `${theme.accentColor}20` }}>
              <svg className="w-12 h-12" style={{ color: theme.accentColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h2 className="text-4xl font-bold mb-4" style={{ color: theme.textColor }}>Our Products</h2>
            <p className="text-lg max-w-md mx-auto opacity-80" style={{ color: theme.textColor }}>
              No products available at the moment. Check back soon for our latest offerings!
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="py-20" style={{ backgroundColor: '#F8F8F8' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section matching reference */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-flex items-center gap-3 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
         
            <h2 className="text-5xl font-extrabold" style={{ color: theme.textColor }}>Our Products & Services</h2>
          </motion.div>
          
          <motion.p 
            className="text-lg md:text-xl max-w-3xl mx-auto mb-8 opacity-80" 
            style={{ color: theme.textColor }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Discover our range of quality products and professional services
          </motion.p>
          
          {/* Product Count Badge */}
          <motion.div 
            className="mt-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <span className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold"
                  style={{ 
                    backgroundColor: `${theme.accentColor}15`,
                    color: theme.accentColor,
                    border: `1px solid ${theme.accentColor}30`
                  }}>
              {products.length} {products.length === 1 ? 'Product' : 'Products'} Available
            </span>
          </motion.div>
        </motion.div>

        {/* Products Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: 0.8 + (index * 0.1),
                ease: "easeOut"
              }}
            >
              <ProductCard
                product={product}
                theme={theme}
                businessName={businessName}
                businessVerified={businessVerified}
                onLike={onProductLike}
                onViewDetails={onProductView}
                className="h-full"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Load More Section (if needed) */}
        {products.length >= 12 && (
          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <button className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                    style={{ 
                      backgroundColor: `${theme.accentColor}15`,
                      color: theme.accentColor,
                      border: `2px solid ${theme.accentColor}30`
                    }}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              Load More Products
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}