'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Product, Business, StoreTheme } from '@/lib/types';
import { trackPageView } from '@/lib/analytics';
import ProductHeader from './ProductHeader';
import ProductGallery from './ProductGallery';
import ProductDetails from './ProductDetails';
import ProductActions from './ProductActions';
import RelatedProducts from './RelatedProducts';

interface ProductPageLayoutProps {
  product: Product;
  business: Business;
  theme: StoreTheme;
}

export default function ProductPageLayout({
  product,
  business,
  theme,
}: ProductPageLayoutProps) {
  useEffect(() => {
    // Track page view
    if (product.id && product.slug) {
      trackPageView(business.id, product.slug);
    }

    // Apply custom CSS if provided
    if (theme.customCSS) {
      const style = document.createElement('style');
      style.textContent = theme.customCSS;
      style.id = 'custom-product-css';
      document.head.appendChild(style);

      return () => {
        const existingStyle = document.getElementById('custom-product-css');
        if (existingStyle) {
          document.head.removeChild(existingStyle);
        }
      };
    }

    // Debug: log theme applied to product page to ensure parity with store theme
    // eslint-disable-next-line no-console
    console.debug('[ProductPageLayout] Applying theme', {
      businessId: business.id,
      productId: product.id,
      themeSummary: {
        primaryColor: theme.primaryColor,
        accentColor: theme.accentColor,
        fontFamily: theme.fontFamily,
      },
    });
  }, [product, business, theme]);

  // Apply theme CSS variables
  const themeStyles = {
    '--primary-color': theme.primaryColor,
    '--secondary-color': theme.secondaryColor,
    '--background-color': '#F8F8F8',
    '--text-color': theme.textColor,
    '--accent-color': theme.accentColor,
    '--font-family': theme.fontFamily === 'Playfair Display' ? theme.fontFamily : 'var(--font-figtree)',
    '--heading-font-family': theme.headingFontFamily || theme.fontFamily,
  } as React.CSSProperties;

  return (
    <div 
      className="min-h-screen"
      style={{
        ...themeStyles,
        fontFamily: theme.fontFamily === 'Playfair Display' ? theme.fontFamily : 'var(--font-figtree)',
        color: theme.textColor,
        backgroundColor:  '#F8F8F8',
      }}
    >
      {/* Header */}
      <ProductHeader business={business} theme={theme} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Product Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <ProductGallery product={product} theme={theme} />
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <ProductDetails product={product} business={business} theme={theme} />
            <ProductActions product={product} business={business} theme={theme} />
          </motion.div>
        </motion.div>

        {/* Related Products */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <RelatedProducts business={business} theme={theme} currentProductId={product.id} />
        </motion.div>
      </main>
    </div>
  );
}
