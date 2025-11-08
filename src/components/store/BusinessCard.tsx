'use client';

import { Business } from '@/lib/types';
import Image from 'next/image';
import { formatCurrency } from '@/lib/utils';

interface BusinessCardProps {
  business: Business;
  distanceKm?: number;
  cityName?: string;
  className?: string;
}

export default function BusinessCard({ 
  business, 
  distanceKm, 
  cityName, 
  className = '' 
}: BusinessCardProps) {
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
  const isOpen = business.isOpen;

  return (
    <div className={`group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 ${className}`}>
      {/* Business Image/Logo */}
      <div className="relative h-48 overflow-hidden">
        {business.bannerUrl ? (
          <Image
            src={business.bannerUrl}
            alt={business.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : business.logoUrl ? (
          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <Image
              src={business.logoUrl}
              alt={business.name}
              width={80}
              height={80}
              className="object-contain rounded-lg"
            />
          </div>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <div className="text-6xl text-gray-400">🏢</div>
          </div>
        )}
        
        {/* Verification Badge */}
        {business.isVerified && (
          <div className="absolute top-4 left-4">
            <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Verified
            </div>
          </div>
        )}

        {/* Rating Badge */}
        {business.stats.reviewCount > 0 && (
          <div className="absolute top-4 right-4">
            <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
              <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-sm font-semibold text-gray-900">
                {business.stats.rating.toFixed(1)}
              </span>
            </div>
          </div>
        )}

        {/* Open/Closed Status */}
        <div className="absolute bottom-4 left-4">
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
            isOpen 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {isOpen ? 'Open' : 'Closed'}
          </div>
        </div>
      </div>

      {/* Business Info */}
      <div className="p-6">
        {/* Business Name with Verification */}
        <div className="flex items-center gap-2 mb-2">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
            {business.name}
          </h3>
          {business.isVerified && (
            <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          )}
        </div>

        {/* Category */}
        <p className="text-sm text-gray-600 mb-3 line-clamp-1">
          {business.category}
        </p>

        {/* Description */}
        {business.description && (
          <p className="text-gray-600 mb-4 line-clamp-2 text-sm">
            {business.description}
          </p>
        )}

        {/* Stats Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4 text-sm text-gray-600">
            {business.stats.reviewCount > 0 && (
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>{business.stats.reviewCount} reviews</span>
              </div>
            )}
            
            {business.followersCount > 0 && (
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>{business.followersCount} followers</span>
              </div>
            )}
          </div>
        </div>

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
            {cityName && (
              <span className="text-sm text-gray-500">
                • {cityName}
              </span>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200">
            View Store
          </button>
          <button className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
