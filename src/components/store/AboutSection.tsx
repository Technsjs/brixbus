'use client';

import Image from 'next/image';
import type { Business, StoreTheme } from '@/lib/types';

interface AboutSectionProps {
  business: Business;
  theme: StoreTheme;
}

// Minimal stat card for product/follow counts, no icon
function MinimalStatCard({
  value,
  label,
  theme,
}: {
  value: string | number;
  label: string;
  theme: StoreTheme;
}) {
  return (
    <div className="flex flex-col items-center">
      <span
        className="text-3xl md:text-4xl font-extrabold"
        style={{
          color: theme.accentColor,
          lineHeight: 1.1,
          fontFamily: theme.headingFontFamily || theme.fontFamily,
        }}
      >
        {typeof value === 'number' ? value.toLocaleString() : value}
      </span>
      <span
        className="text-xs uppercase tracking-wide font-semibold mt-1"
        style={{
          color: theme.textColor,
          opacity: 0.7,
          fontWeight: 600,
        }}
      >
        {label}
      </span>
    </div>
  );
}

export default function AboutSection({ business, theme }: AboutSectionProps) {
  if (!theme.showAboutSection) return null;

  return (
    <section
      id="about"
      className="py-24"
      style={{ backgroundColor:  '#F8F8F8' }}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">

          {/* Label pill */}
          <div className="flex justify-start mb-6">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
              style={{ backgroundColor: '#E5E7EB' }}
            >
              <span role="img" aria-label="info">ℹ️</span>
              <span>About Our Business</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

            {/* LEFT SIDE: All except business logo */}
            <div>
              <h2
                className="text-4xl md:text-6xl font-extrabold mb-6"
                style={{
                  color: theme.textColor,
                  fontFamily: theme.headingFontFamily || theme.fontFamily,
                }}
              >
                Discover What Makes <span style={{ color: theme.accentColor }}>{business.name}</span> Special
              </h2>

              {business.description && (
                <p
                  className="text-xl mb-8 leading-8"
                  style={{ color: theme.textColor, opacity: 0.85 }}
                >
                  {business.description}
                </p>
              )}

              {/* MINIMAL: Products and Followers only, horizontally, no icons or decoration */}
              <div className="flex gap-8 mb-7">
                {business.showProductCount && business.stats.productCount > 0 && (
                  <MinimalStatCard
                    value={business.stats.productCount}
                    label="Products"
                    theme={theme}
                  />
                )}
                {business.showFollowerCount && business.followersCount > 0 && (
                  <MinimalStatCard
                    value={business.followersCount}
                    label="Followers"
                    theme={theme}
                  />
                )}
              </div>

              {/* Multiple Locations */}
              {business.locations.length > 1 && (
                <div className="mt-5">
                  <h3
                    className="font-semibold text-lg mb-3"
                    style={{ color: theme.textColor }}
                  >
                    Our Locations
                  </h3>
                  <div className="space-y-2">
                    {business.locations.map((location) => (
                      <div key={location.id} className="flex items-start gap-2">
                        <span className="text-lg">📍</span>
                        <div>
                          <p
                            className="font-medium"
                            style={{ color: theme.textColor }}
                          >
                            {location.locationName || 'Branch'}
                          </p>
                          {location.address && (
                            <p
                              className="text-sm"
                              style={{ color: theme.textColor, opacity: 0.7 }}
                            >
                              {location.address}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#products"
                  className="px-6 py-4 rounded-2xl font-semibold text-white"
                  style={{ backgroundColor: theme.accentColor }}
                >
                  Explore Our Offerings
                </a>
                <a
                  href="#contact"
                  className="px-6 py-4 rounded-2xl font-semibold border"
                  style={{ borderColor: theme.accentColor, color: theme.textColor }}
                >
                  Get in Touch
                </a>
              </div>
            </div>

            {/* RIGHT SIDE: Emphasized logo, bold, clipped, rounded corners */}
            <div className="flex flex-col justify-center items-center">
              <div
                className="relative flex flex-col items-center justify-center"
              >
                <div
                  className="overflow-hidden bg-white shadow-md"
                  style={{
                    width: 220,
                    height: 220,
                    minWidth: 220,
                    minHeight: 220,
                    borderRadius: '2rem',
                    border: `5px solid ${theme.accentColor}`,
                    marginBottom: '2.5rem',
                    boxShadow: '0 6px 30px 0 rgba(0,0,0,0.14)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    
                  }}
                >
                  <Image
                    src={business.logoUrl || 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720284/bus-removebg-preview_hdini9.png'}
                    alt={business.name}
                    fill
                    className="object-cover"
                    sizes="220px"
                    style={{
                      borderRadius: '2rem',
                      aspectRatio: '1/1', // maintain square
                      border: 'none',
                      transition: 'transform 0.3s cubic-bezier(.4,2.6,.2,1)',
                    }}
                  />
                </div>
                <div className="flex flex-col items-center mt-2">
                  <span
                    className="text-3xl font-extrabold tracking-wide"
                    style={{
                      color: theme.accentColor,
                      letterSpacing: '.03em',
                      fontFamily: theme.headingFontFamily || theme.fontFamily,
                    }}
                  >
                    {Math.max(1000, business.followersCount || 0).toLocaleString()}+
                  </span>
                  <span
                    className="text-sm uppercase tracking-wider font-semibold"
                    style={{ color: theme.textColor, opacity: 0.65 }}
                  >
                    Followers
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics + CTA row */}
          <div className="mt-14">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl shadow-md p-6" style={{ backgroundColor: theme?.backgroundColor || '#F8F8F8' }}>
                <p className="text-3xl font-bold" style={{ color: theme.accentColor }}>{business.rating > 0 ? business.rating.toFixed(1) : '4.8'}</p>
                <p className="text-sm" style={{ color: theme.textColor, opacity: 0.7 }}>Average Rating</p>
              </div>
              <div className="rounded-2xl shadow-md p-6" style={{ backgroundColor: theme?.backgroundColor || '#F8F8F8' }}>
                <p className="text-3xl font-bold" style={{ color: theme.accentColor }}>{Math.max(200, business.reviewCount).toLocaleString()}+</p>
                <p className="text-sm" style={{ color: theme.textColor, opacity: 0.7 }}>Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
