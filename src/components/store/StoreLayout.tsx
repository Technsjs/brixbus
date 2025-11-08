'use client';

import { useEffect } from 'react';
import type { Business, Product, Service, StoreTheme } from '@/lib/types';
import { trackPageView } from '@/lib/analytics';
import StoreHeader from './StoreHeader';
import HeroSection from './HeroSection';
import ProductGrid from './ProductGrid';
import ServicesList from './ServicesList';
import AboutSection from './AboutSection';
import GallerySection from './GallerySection';
import ContactSection from './ContactSection';
import StoreFooter from './StoreFooter';

interface StoreLayoutProps {
  business: Business;
  theme: StoreTheme;
  products: Product[];
  services: Service[];
}

export default function StoreLayout({
  business,
  theme,
  products,
  services,
}: StoreLayoutProps) {
  useEffect(() => {
    // Track page view
    if (business.id && business.slug) {
      trackPageView(business.id, business.slug);
    }

    // Apply custom CSS if provided
    if (theme.customCSS) {
      const style = document.createElement('style');
      style.textContent = theme.customCSS;
      style.id = 'custom-store-css';
      document.head.appendChild(style);

      return () => {
        const existingStyle = document.getElementById('custom-store-css');
        if (existingStyle) {
          document.head.removeChild(existingStyle);
        }
      };
    }

    // Debug: log theme applied to store
    // Purpose: verify the correct theme is applied per business
    // Remove or guard by env var in production if needed
    // eslint-disable-next-line no-console
    console.debug('[StoreLayout] Applying theme for business', {
      businessId: business.id,
      slug: business.slug,
      themeSummary: {
        primaryColor: theme.primaryColor,
        accentColor: theme.accentColor,
        fontFamily: theme.fontFamily,
      },
    });
  }, [business, theme]);

  // Apply theme CSS variables
  const themeStyles = {
    '--primary-color': theme.primaryColor,
    '--secondary-color': theme.secondaryColor,
    '--background-color': '#F8F8F8',
    '--text-color': theme.textColor,
    '--accent-color': theme.accentColor,
    '--font-family': theme.fontFamily || 'var(--font-figtree)',
    '--heading-font-family': theme.headingFontFamily || theme.fontFamily || 'var(--font-figtree)',
  } as React.CSSProperties;

  return (
    <div 
      className="store-wrapper"
      style={{
        ...themeStyles,
        fontFamily: theme.fontFamily === 'Playfair Display' ? theme.fontFamily : 'var(--font-figtree)',
        color: theme.textColor,
        backgroundColor: "#F8F8F8",
      }}
    >
      {/* Header */}
      <StoreHeader business={business} theme={theme} />

      {/* Hero Section */}
      {theme.showHeroBanner !== false && (
        <HeroSection business={business} theme={theme} />
      )}

      {/* About Section (immediately after hero) */}
      {theme.showAboutSection !== false && (
        <AboutSection business={business} theme={theme} />
      )}

      {/* Products Section */}
      {theme.showProductsSection !== false && (
        products.length > 0 ? (
          <ProductGrid
            products={products}
            theme={theme}
            businessName={business.name}
            businessVerified={business.isVerified}
          />
        ) : (
          <section id="products" className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center rounded-2xl border p-8" style={{ borderColor: `${theme.accentColor}20` }}>
                <h3 className="text-xl font-semibold mb-2" style={{ color: theme.textColor }}>
                  No products available at the moment
                </h3>
                <p className="opacity-70" style={{ color: theme.textColor }}>
                  Please check back later.
                </p>
              </div>
            </div>
          </section>
        )
      )}

      {/* Services Section */}
      {theme.showServicesSection !== false && (
        services.length > 0 ? (
          <ServicesList
            services={services}
            theme={theme}
            businessId={business.id}
          />
        ) : (
          <section id="services" className="py-16" style={{ backgroundColor: `${theme.primaryColor}05` }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center rounded-2xl border p-8" style={{ borderColor: `${theme.accentColor}20` }}>
                <h3 className="text-xl font-semibold mb-2" style={{ color: theme.textColor }}>
                  No services available at the moment
                </h3>
                <p className="opacity-70" style={{ color: theme.textColor }}>
                  Please check back later.
                </p>
              </div>
            </div>
          </section>
        )
      )}

      {/* Gallery Section */}
      {theme.showGallerySection !== false && (
        <GallerySection business={business} />
      )}

      {/* Contact Section */}
      {theme.showContactSection !== false && (
        <ContactSection business={business} />
      )}

      {/* Footer */}
      <StoreFooter business={business} theme={theme} />
    </div>
  );
}

