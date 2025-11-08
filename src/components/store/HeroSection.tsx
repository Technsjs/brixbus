'use client';

import { Business, StoreTheme } from '@/lib/types';
import { getTextColorForBackground } from '@/lib/utils';
import { useMemo, useState } from 'react';

interface HeroSectionProps {
  business: Business;
  theme: StoreTheme;
}

export default function HeroSection({ business, theme }: HeroSectionProps) {
  const fallbackBanner = 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720265/bus_gthzzf.png';
  const initialBanner = useMemo(() => {
    const url = (business.bannerUrl || '').trim();
    return url.length > 0 ? url : fallbackBanner;
  }, [business.bannerUrl]);
  const [bannerSrc, setBannerSrc] = useState<string>(initialBanner);
  // Ensure fallback kicks in if background image fails to load
  // Preload image and swap to fallback on error once on mount or banner change
  useMemo(() => {
    const img = new Image();
    img.src = initialBanner;
    img.onload = () => setBannerSrc(initialBanner);
    img.onerror = () => setBannerSrc(fallbackBanner);
  }, [initialBanner]);
  return (
    <section id="hero" className="relative overflow-hidden">
      {/* Background image with fixed attachment to create static-like effect */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${bannerSrc})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.7), rgba(0,0,0,0.7))' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center" style={{ minHeight: 'calc(100svh - 4rem)' }}>
          {/* Left: Headline */}
          <div>
            {/* Category pill now lives in hero as per reference */}
            {business.category && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5" style={{ backgroundColor: '#ffffff1a' }}>
                <span className="text-xs font-medium text-white">{business.category}</span>
              </div>
            )}

   <p
     className="text-2xl md:text-6xl text-white/90 mb-1 tracking-widest font-semibold drop-shadow-2xl"
     style={{ letterSpacing: '0.08em', fontFamily: 'Figtree, sans-serif', fontWeight: 600 }}
   >
     Welcome to
   </p>       
                 <h1
                  className="mb-4 text-5xl md:text-7xl lg:text-7xl font-extrabold"
                  style={{
                    fontFamily: 'Pacifico, serif',
                    color: 'transparent',
                    backgroundImage: 'linear-gradient(to right, #fff, #d1d5db)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                  }}
                >
                  {business.name}
                </h1>
            <p className="mb-6 max-w-2xl" style={{ color: '#E5E7EB', fontSize: '26px', lineHeight: 1.3 }}>
              {business.description || ''}
            </p>

            {/* Stats row + verified + open status */}
            <div className="flex flex-wrap items-center gap-6 text-white/90">
              <div className="flex items-center gap-2">
                <span className="text-amber-400">★</span>
                <div>
                  <div className="text-2xl font-bold">{Number(business.rating || 0).toFixed(1)}</div>
                  <div className="text-xs opacity-80">Rating</div>
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold">{business.reviewCount || 0}</div>
                <div className="text-xs opacity-80">Reviews</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{business.followersCount || 0}</div>
                <div className="text-xs opacity-80">Followers</div>
              </div>
              {business.isVerified && (
                <div className="inline-flex items-center gap-3">
                  <div className="inline-flex items-center px-4 py-2 rounded-full" style={{ backgroundColor: '#064e3b', color: '#d1fae5' }}>
                    <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: '#34D399' }} />
                    Verified
                  </div>
                  <div className="inline-flex items-center px-4 py-2 rounded-full" style={{ backgroundColor: '#ffffff1a', color: '#FFFFFF' }}>
                    <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: business.isOpen !== false ? '#34D399' : '#EF4444' }} />
                    {business.isOpen !== false ? 'Open Now' : 'Closed'}
                  </div>
                </div>
              )}
            </div>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              {/* <a href="#contact" className="px-6 py-4 rounded-full font-semibold"
                 style={{ backgroundColor: theme.accentColor, color: theme.textColor === '#1F2937' ? '#111827' : '#0B0B0B' }}>
                Book Appointment
              </a> */}
              <a href="#products" className="px-6 py-4 rounded-full font-semibold"
  style={{
    backgroundColor: theme.accentColor,
    color: getTextColorForBackground(theme.accentColor),
  }}                 >
                {theme.ctaButtonText || 'Shop Now'}
              </a>
              <a href="#about" className="px-6 py-4 rounded-full font-semibold"
                 style={{ color: '#FFFFFF', border: '2px solid #FFFFFF20' }}>
                Learn More
              </a>
            </div>
          </div>

          {/* Right: Glass cards */}
          <div className="hidden lg:flex flex-col gap-6">
            {/* Latest Update */}
            <div className="rounded-2xl p-6 backdrop-blur-md" style={{ backgroundColor: '#ffffff14', border: '1px solid #ffffff22' }}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${theme.accentColor}22` }}>
                  <span role="img" aria-label="Announcement">📢</span>
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">Latest Update</p>
                  <p className="text-sm text-white/80">
                    {business.announcement || 'Stay tuned for updates from this business.'}
                  </p>
                </div>
              </div>
            </div>

            {/* What we offer */}
            <div className="rounded-2xl p-6 backdrop-blur-md" style={{ backgroundColor: '#ffffff14', border: '1px solid #ffffff22' }}>
              <p className="text-white font-semibold mb-4">What We Offer</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-white/90">
                  <span>🛍️</span>
                  <span>Products</span>
                </div>
                <div className="flex items-center gap-3 text-white/90">
                  <span>🛠️</span>
                  <span>Services</span>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="rounded-2xl p-6 backdrop-blur-md" style={{ backgroundColor: '#ffffff14', border: '1px solid #ffffff22' }}>
              <p className="text-white font-semibold mb-3">Get in Touch</p>
              <div className="space-y-3 text-white/85 text-sm">
                {business.email && <div className="flex items-center gap-2">✉️ <span>{business.email}</span></div>}
                {business.phone && (
                  <div className="flex items-center gap-3">
                    <button
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-md"
                      style={{ backgroundColor: '#ffffff1a', color: '#FFFFFF', border: '1px solid #ffffff22' }}
                      onClick={() => {
                        const raw = (business.phone || '').replace(/[^0-9+]/g, '');
                        const msg = encodeURIComponent(`Hello ${business.name}`);
                        window.location.href = `https://wa.me/${raw}?text=${msg}`;
                      }}
                    >
                      <span>📞 {business.phone}</span>
                    </button>
                    <button
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-md"
                      style={{ backgroundColor: '#25D366', color: '#000000' }}
                      onClick={() => {
                        const raw = (business.phone || '').replace(/[^0-9+]/g, '');
                        const msg = encodeURIComponent(`Hello ${business.name}`);
                        window.location.href = `https://wa.me/${raw}?text=${msg}`;
                      }}
                    >
                      WhatsApp
                    </button>
                    <button
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-md"
                      style={{ backgroundColor: '#ffffff1a', color: '#FFFFFF', border: '1px solid #ffffff22' }}
                      onClick={async () => {
                        const num = business.phone || '';
                        try {
                          await navigator.clipboard.writeText(num);
                          // Fallback prompt for unsupported environments
                        } catch {
                          const tmp = document.createElement('input');
                          tmp.value = num;
                          document.body.appendChild(tmp);
                          tmp.select();
                          try { document.execCommand('copy'); } catch {}
                          document.body.removeChild(tmp);
                        }
                      }}
                    >
                      Copy
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom meta row like reference: status, location, phone */}
        <div className="mt-10 flex flex-wrap items-center gap-6 text-white/90">
          {business.isOpen !== false && (
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#34D399' }} />
              <span>Open Now</span>
            </div>
          )}
          {business.locations[0]?.locationName && (
            <div className="flex items-center gap-2">
              <span>📍</span>
              <span>{business.locations[0].locationName}</span>
            </div>
          )}
          {business.phone && (
            <div className="flex items-center gap-2">
              <span>📞</span>
              <span>{business.phone}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}