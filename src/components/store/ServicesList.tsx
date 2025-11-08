'use client';

import Image from 'next/image';
import type { Service, StoreTheme } from '@/lib/types';
import { formatCurrency, getDiscountPercentage } from '@/lib/utils';
import { trackServiceClick } from '@/lib/analytics';

interface ServicesListProps {
  services: Service[];
  theme: StoreTheme;
  businessId: string;
}

export default function ServicesList({ services, theme, businessId }: ServicesListProps) {
  if (!theme.showServicesSection || services.length === 0) return null;

  const handleServiceClick = async (service: Service) => {
    await trackServiceClick(businessId, service.id, service.name);
  };

  return (
    <section 
      id="services"
      className="py-16"
      style={{ backgroundColor:'#F8F8F8' }}
    >
      <div className="container mx-auto px-4">
        <h2 
          className="text-3xl md:text-4xl font-bold mb-8"
          style={{ 
            color: theme.primaryColor,
            fontFamily: theme.headingFontFamily || theme.fontFamily,
          }}
        >
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              theme={theme}
              onClick={() => handleServiceClick(service)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ 
  service, 
  theme, 
  onClick 
}: { 
  service: Service; 
  theme: StoreTheme;
  onClick: () => void;
}) {
  const discount = service.originalPrice 
    ? getDiscountPercentage(service.originalPrice, service.price)
    : 0;

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer overflow-hidden transition-all duration-300 hover:scale-105"
      style={{
        backgroundColor:  '#F8F8F8',
        borderRadius: '16px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}
    >
      {/* Service Image */}
      {service.images.length > 0 && (
        <div className="relative h-48 overflow-hidden">
          <Image
            src={service.images[0]}
            alt={service.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {discount > 0 && (
            <div 
              className="absolute top-2 right-2 px-3 py-1 rounded-full text-sm font-bold text-white"
              style={{ backgroundColor: '#EF4444' }}
            >
              -{discount}%
            </div>
          )}
        </div>
      )}

      {/* Service Info */}
      <div className="p-6">
        <h3 
          className="font-semibold text-xl mb-2"
          style={{ 
            color: theme.textColor,
            fontFamily: theme.fontFamily,
          }}
        >
          {service.name}
        </h3>

        {service.description && (
          <p 
            className="text-sm mb-4 line-clamp-3"
            style={{ color: theme.textColor, opacity: 0.7 }}
          >
            {service.description}
          </p>
        )}

        {/* Duration */}
        {service.duration && (
          <div className="flex items-center gap-2 mb-3 text-sm">
            <span>⏱️</span>
            <span style={{ color: theme.textColor, opacity: 0.8 }}>
              {service.duration}
            </span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span 
              className="text-2xl font-bold"
              style={{ color: theme.accentColor }}
            >
              {formatCurrency(service.price, service.currency)}
            </span>
            {service.originalPrice && (
              <span 
                className="text-sm line-through"
                style={{ color: theme.textColor, opacity: 0.5 }}
              >
                {formatCurrency(service.originalPrice, service.currency)}
              </span>
            )}
          </div>

          {/* Stats */}
          {service.stats.rating > 0 && (
            <div className="text-sm">
              ⭐ {service.stats.rating.toFixed(1)}
            </div>
          )}
        </div>

        {/* Bookings Count */}
        {service.stats.bookings > 0 && (
          <p 
            className="text-xs mt-2"
            style={{ color: theme.textColor, opacity: 0.6 }}
          >
            {service.stats.bookings} bookings
          </p>
        )}
      </div>
    </div>
  );
}

