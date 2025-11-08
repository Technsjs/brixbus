'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

import { BusinessWithBranch } from '@/lib/business';

interface MapboxMapProps {
  businesses: BusinessWithBranch[];
  userLocation: { lat: number; lng: number } | null;
  onBusinessSelect: (business: BusinessWithBranch | null) => void;
  selectedBusiness: BusinessWithBranch | null;
}

const MAPBOX_TOKEN = 'pk.eyJ1IjoiZGltZXgtMTIiLCJhIjoiY201dmZpNWJ1MDE1ZTJxc2I0OG9wOG0zbyJ9.jqJ35LzQ5MJZtfN0Lce0Wg';

// Calculate distance between two points
const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

// Estimate travel times (minutes) for walking and driving given distance in km
const estimateTimes = (distanceKm: number) => {
  const walkingSpeedKmh = 4.8; // avg
  const drivingSpeedKmh = 28; // city avg
  const walkingMins = Math.max(1, Math.round((distanceKm / walkingSpeedKmh) * 60));
  const drivingMins = Math.max(1, Math.round((distanceKm / drivingSpeedKmh) * 60));
  return { walkingMins, drivingMins };
};

function MapboxMap({ businesses, userLocation, onBusinessSelect, selectedBusiness }: MapboxMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [userLocation?.lng || 4.5507, userLocation?.lat || 7.4964],
      zoom: 12,
      attributionControl: false,
    });

    map.on('load', () => {
      setMapLoaded(true);
    });

    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [userLocation]);

  // Add markers when map is loaded
  useEffect(() => {
    if (!mapLoaded || !mapRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add new markers
    businesses.forEach((business) => {
      if (business.branch) {
        const markerElement = document.createElement('div');
        markerElement.className = 'cursor-pointer';
        const avatar = business.logoUrl || business.bannerUrl || '';
        markerElement.innerHTML = `
          <div class="relative">
            <div class="w-9 h-9 rounded-full border-2 border-white shadow-md overflow-hidden bg-gray-200">
              ${avatar ? `<img src="${avatar}" alt="${business.name}" class="w-full h-full object-cover" />` : ''}
            </div>
            ${business.isVerified ? '<div class="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border border-white"></div>' : ''}
          </div>
        `;

        markerElement.addEventListener('click', () => {
          onBusinessSelect(business);
        });

        const marker = new mapboxgl.Marker(markerElement)
          .setLngLat([business.branch.longitude, business.branch.latitude])
          .addTo(mapRef.current!);

        markersRef.current.push(marker);
      }
    });
  }, [mapLoaded, businesses, onBusinessSelect]);

  return (
    <div className="w-full h-full relative">
      <div
        ref={mapContainerRef}
        className="absolute inset-0 h-full w-full"
      />
      
      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10">
          <div className="text-center text-white">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-700 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Loading map...</h3>
            <p className="text-gray-400">Please wait while the map loads</p>
          </div>
        </div>
      )}

      {/* Selected Business Popup */}
      {selectedBusiness && selectedBusiness.branch && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-4 right-4 bg-white border border-gray-200 rounded-xl p-4 shadow-2xl z-20"
        >
          <div className="flex items-center space-x-3">
            <img
              src={selectedBusiness.logoUrl || selectedBusiness.bannerUrl || 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720265/bus_gthzzf.png'}
              alt={selectedBusiness.name}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 flex items-center text-base">
                {selectedBusiness.name}
                {selectedBusiness.isVerified && (
                  <svg className="w-4 h-4 text-blue-500 ml-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </h3>
              <p className="text-gray-600 text-sm">{selectedBusiness.category}</p>
              <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                {selectedBusiness.rating > 0 && (
                  <div className="flex items-center">
                    <span className="text-yellow-400 mr-1">★</span>
                    <span>{selectedBusiness.rating.toFixed(1)}</span>
                  </div>
                )}
                {userLocation && selectedBusiness.branch && (() => {
                  const d = calculateDistance(
                    userLocation.lat, userLocation.lng,
                    selectedBusiness.branch.latitude, selectedBusiness.branch.longitude
                  );
                  const { walkingMins, drivingMins } = estimateTimes(d);
                  return (
                    <span>
                      📍 {d.toFixed(1)}km · 🚶 {walkingMins}m · 🚗 {drivingMins}m
                    </span>
                  );
                })()}
              </div>
            </div>
            <button
              onClick={() => onBusinessSelect(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default MapboxMap;
