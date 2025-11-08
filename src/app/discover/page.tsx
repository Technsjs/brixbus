'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Navbar from '@/components/layout/Navbar';
import { BusinessWithBranch, getBusinessBranches, getBusinessesByLocation, getCategories, CategoryModel } from '@/lib/business';

// Import MapboxMap directly
import MapboxMap from '../../components/discover/MapboxMap';

// Filter types
interface FilterState {
  category: string;
  businessType: string;
  distance: string;
  sortBy: string;
}

export default function DiscoverPage() {
  const [businesses, setBusinesses] = useState<BusinessWithBranch[]>([]);
  const [filteredBusinesses, setFilteredBusinesses] = useState<BusinessWithBranch[]>([]);
  const [categories, setCategories] = useState<CategoryModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedBusiness, setSelectedBusiness] = useState<BusinessWithBranch | null>(null);
  const [mapSize, setMapSize] = useState<'small' | 'medium' | 'large'>('medium'); // small=5%, medium=35%, large=100%
  const [locationPermission, setLocationPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  const [viewportState, setViewportState] = useState({
    latitude: 6.5244,
    longitude: 3.3792,
    zoom: 12
  });
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    businessType: 'all',
    distance: '25km',
    sortBy: 'nearest'
  });

  const MAPBOX_TOKEN = 'pk.eyJ1IjoiZGltZXgtMTIiLCJhIjoiY201dmZpNWJ1MDE1ZTJxc2I0OG9wOG0zbyJ9.jqJ35LzQ5MJZtfN0Lce0Wg';

  // Get current location on component mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const currentLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(currentLocation);
          setLocationPermission('granted');
          console.log('📍 Got current location:', currentLocation);
        },
        (error) => {
          console.log('🚫 Location denied:', error);
          setLocationPermission('denied');
          // Use default location - Ibadan, Nigeria
          const defaultLocation = { lat: 7.4964, lng: 4.5507 };
          setUserLocation(defaultLocation);
        },
        {
          timeout: 10000,
          enableHighAccuracy: true,
          maximumAge: 300000 // 5 minutes
        }
      );
    } else {
      console.log('🚫 Geolocation not supported');
      const defaultLocation = { lat: 7.4964, lng: 4.5507 };
      setUserLocation(defaultLocation);
    }
  }, []);

  // Fetch businesses using iOS app pattern: branches first, then businesses
  useEffect(() => {
    const fetchBusinessesLikeIOS = async () => {
      try {
        console.log('🔍 [iOS Pattern] Starting business fetch...');
        
        // Use current user location or default - Ibadan, Nigeria
        const currentLocation = userLocation || { lat: 7.4964, lng: 4.5507 };

        // Step 2: Fetch nearby businesses using location-based approach (like iOS)
        console.log('🔍 [iOS Pattern] Step 1: Fetching nearby businesses with location...');
        
        // Try different radius like iOS app (10km, 50km, 100km)
        const radiusSteps = [10, 25, 50, 100];
        let businesses: BusinessWithBranch[] = [];
        
        for (const radius of radiusSteps) {
          console.log(`🔍 [iOS Pattern] Trying ${radius}km radius...`);
          businesses = await getBusinessesByLocation(currentLocation.lat, currentLocation.lng, radius);
          console.log(`📊 [iOS Pattern] Found ${businesses.length} businesses at ${radius}km`);
          
          if (businesses.length >= 10) {
            console.log(`✅ [iOS Pattern] Got enough businesses (${businesses.length}), stopping search`);
            break;
          }
          
          // If first search (10km) returns 0, jump to larger radius
          if (radius === 10 && businesses.length === 0) {
            console.log('🔍 [iOS Pattern] Empty at 10km, jumping to 50km...');
            businesses = await getBusinessesByLocation(currentLocation.lat, currentLocation.lng, 50);
            console.log(`📊 [iOS Pattern] Found ${businesses.length} businesses at 50km`);
            break;
          }
        }

        // Step 3: If still no businesses, try getting all business branches (fallback)
        if (businesses.length === 0) {
          console.log('🔍 [iOS Pattern] No location-based results, trying getBusinessBranches...');
          businesses = await getBusinessBranches(100);
          console.log(`📊 [iOS Pattern] Fallback found ${businesses.length} businesses`);
        }

        // Step 4: Set the businesses
        if (businesses.length > 0) {
          console.log(`✅ [iOS Pattern] Final result: ${businesses.length} businesses loaded`);
          setBusinesses(businesses);
          setFilteredBusinesses(businesses);
        } else {
          console.log('❌ [iOS Pattern] No businesses found anywhere');
          setBusinesses([]);
          setFilteredBusinesses([]);
        }
        
      } catch (error) {
        console.error('❌ [iOS Pattern] Error:', error);
        setBusinesses([]);
        setFilteredBusinesses([]);
      } finally {
        setLoading(false);
      }
    };

    if (userLocation) {
      fetchBusinessesLikeIOS();
    }
  }, [userLocation]);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoryData = await getCategories();
        setCategories(categoryData);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Filter businesses based on current filters
  useEffect(() => {
    let filtered = [...businesses];

    // Filter by category
    if (filters.category !== 'all') {
      filtered = filtered.filter(business => 
        business.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    // Filter by business type
    if (filters.businessType !== 'all') {
      filtered = filtered.filter(business =>
        business.businessTypes.some(type => 
          type.toLowerCase() === filters.businessType.toLowerCase()
        )
      );
    }

    // Filter by distance
    if (filters.distance !== 'all' && userLocation) {
      const maxDistance = parseInt(filters.distance.replace('km', ''));
      filtered = filtered.filter(business => {
        if (!business.branch) return false;
        const distance = calculateDistance(
          userLocation.lat, userLocation.lng,
          business.branch.latitude, business.branch.longitude
        );
        return distance <= maxDistance;
      });
    }

    // Sort businesses
    if (filters.sortBy === 'nearest' && userLocation) {
      filtered.sort((a, b) => {
        const distanceA = calculateDistance(
          userLocation.lat, userLocation.lng,
          a.branch?.latitude || 0, a.branch?.longitude || 0
        );
        const distanceB = calculateDistance(
          userLocation.lat, userLocation.lng,
          b.branch?.latitude || 0, b.branch?.longitude || 0
        );
        return distanceA - distanceB;
      });
    } else if (filters.sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (filters.sortBy === 'newest') {
      filtered.sort((a, b) => {
        const dateA = new Date(a.createdAt || 0).getTime();
        const dateB = new Date(b.createdAt || 0).getTime();
        return dateB - dateA;
      });
    }

    setFilteredBusinesses(filtered);
  }, [businesses, filters, userLocation]);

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

  const businessTypes = ['All', 'Products', 'Services'];
  const distances = ['All', '1km', '5km', '10km', '25km'];
  const sortOptions = [
    { value: 'nearest', label: 'Nearest First' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Recently Added' }
  ];

  // Get categories for filter
  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    ...categories.map(cat => ({ value: cat.name.toLowerCase(), label: cat.name }))
  ];

  // Map size cycling function - 35% -> 100% -> 35% -> 5% -> 35% -> 100%
  const cycleMapSize = () => {
    if (mapSize === 'medium') {
      setMapSize('large'); // 35% -> 100%
    } else if (mapSize === 'large') {
      setMapSize('small'); // 100% -> 5%
    } else if (mapSize === 'small') {
      setMapSize('medium'); // 5% -> 35%
    }
  };

  // Get map width based on size
  const getMapWidth = () => {
    switch (mapSize) {
      case 'small': return 'w-[5%]';
      case 'medium': return 'w-[35%]';
      case 'large': return 'w-full';
      default: return 'w-[35%]';
    }
  };

  // Get business list width based on map size
  const getBusinessListWidth = () => {
    switch (mapSize) {
      case 'small': return 'w-[95%]';
      case 'medium': return 'w-[65%]';
      case 'large': return 'hidden';
      default: return 'w-[65%]';
    }
  };

  // Request location permission manually - more aggressive
  const requestLocationPermission = async () => {
    if (navigator.geolocation) {
      try {
        // First try with high accuracy
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(
            resolve, 
            reject, 
            { 
              timeout: 15000,
              enableHighAccuracy: true,
              maximumAge: 0
            }
          );
        });
        const newLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setUserLocation(newLocation);
        setLocationPermission('granted');
        console.log('📍 Location permission granted:', newLocation);
        // Trigger business fetching with new location
        // The useEffect will automatically run when userLocation changes
      } catch (error) {
        console.log('🚫 High accuracy failed, trying low accuracy...');
        try {
          // Fallback to low accuracy
          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
              resolve, 
              reject, 
              { 
                timeout: 10000,
                enableHighAccuracy: false,
                maximumAge: 300000 // 5 minutes
              }
            );
          });
          const newLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(newLocation);
          setLocationPermission('granted');
          console.log('📍 Location permission granted (low accuracy):', newLocation);
          // Trigger business fetching with new location
          // The useEffect will automatically run when userLocation changes
        } catch (fallbackError) {
          setLocationPermission('denied');
          console.log('🚫 Location permission denied:', fallbackError);
          alert('Location access denied. Please enable location permissions in your browser settings.');
        }
      }
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

    return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Main Content - Responsive Layout */}
      <div className="pt-16 h-screen flex flex-col lg:flex-row">
        
        {/* Left Side - Business Listings */}
        <div className={`${getBusinessListWidth()} flex flex-col h-full bg-white transition-all duration-300 overflow-hidden`}>
          
          {/* Header Section - Vercel Style */}
          <div className="bg-white border-b border-gray-100 p-6 lg:p-8 flex-shrink-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2 tracking-tight">
                  Discover Local
                </h1>
                <p className="text-lg text-gray-600 font-medium">
                  {filteredBusinesses.length} businesses found
                </p>
              </div>
              <div className="flex items-center space-x-3">
                {userLocation ? (
                  <div className="text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200 font-medium">
                    📍 {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
                  </div>
                ) : (
                  <button
                    onClick={requestLocationPermission}
                    className="text-sm bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                  >
                    📍 Enable Location
                  </button>
                )}
              </div>
            </div>
            
            {/* Filter Controls - Vercel Style */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Category Filter */}
              <div>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({...filters, category: e.target.value})}
                  className="w-full p-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-black focus:border-black transition-all duration-200 font-medium hover:border-gray-300"
                >
                  {categoryOptions.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Business Type Filter */}
              <div>
                <select
                  value={filters.businessType}
                  onChange={(e) => setFilters({...filters, businessType: e.target.value})}
                  className="w-full p-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-black focus:border-black transition-all duration-200 font-medium hover:border-gray-300"
                >
                  {businessTypes.map(type => (
                    <option key={type} value={type.toLowerCase() === 'all' ? 'all' : type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Distance Filter */}
              <div>
                <select
                  value={filters.distance}
                  onChange={(e) => setFilters({...filters, distance: e.target.value})}
                  className="w-full p-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-black focus:border-black transition-all duration-200 font-medium hover:border-gray-300"
                >
                  {distances.map(distance => (
                    <option key={distance} value={distance.toLowerCase()}>
                      {distance === 'All' ? 'Any Distance' : `Within ${distance}`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Filter */}
              <div>
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                  className="w-full p-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-black focus:border-black transition-all duration-200 font-medium hover:border-gray-300"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Business Cards Grid - Vercel Style */}
          <div className="flex-1 overflow-y-auto p-6 lg:p-8">
            {loading ? (
              <div className="space-y-6">
                {/* Loading Popular */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-gray-800 h-6 w-24 rounded animate-pulse"></div>
                    <div className="bg-gray-800 h-4 w-8 rounded animate-pulse"></div>
                  </div>
                  <div className="flex space-x-4 overflow-x-auto pb-2">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="bg-gray-800 rounded-2xl w-80 h-48 animate-pulse flex-shrink-0"></div>
                    ))}
                  </div>
                </div>
                
                {/* Loading For You */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-gray-800 h-6 w-20 rounded animate-pulse"></div>
                    <div className="bg-gray-800 h-4 w-8 rounded animate-pulse"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="bg-gray-800 rounded-xl w-full h-32 animate-pulse"></div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Popular Section - Horizontal Scroll like fitness app */}
                {filteredBusinesses.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-white">Popular</h3>
                      <span className="bg-gray-800 text-white text-sm px-2 py-1 rounded">{Math.min(3, filteredBusinesses.length)}</span>
                    </div>
                    <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
                      {filteredBusinesses.slice(0, 3).map((business, index) => (
                        <motion.div
                          key={business.id}
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="flex-shrink-0 w-80 h-48 bg-white border border-gray-200 rounded-xl overflow-hidden cursor-pointer group relative hover:shadow-lg transition-all duration-300 hover:border-gray-300"
                          onClick={() => business.slug && window.open(`/business/${business.slug}`, '_blank')}
                        >
                          {/* Business Image */}
                          <div className="absolute inset-0">
                            <img
                              src={business.logoUrl || business.bannerUrl || 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720265/bus_gthzzf.png'}
                              alt={business.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720265/bus_gthzzf.png';
                              }}
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                          </div>
                          
                          {/* Save Icon */}
                          <div className="absolute top-4 right-4">
                            <svg className="w-6 h-6 text-white/80 hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                            </svg>
                          </div>

                          {/* Content */}
                          <div className="absolute bottom-4 left-4 right-4">
                            <h4 className="text-gray-900 font-bold text-lg mb-1 flex items-center">
                              {business.name}
                              {business.isVerified && (
                                <svg className="w-4 h-4 text-blue-500 ml-2" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                              )}
                            </h4>
                            <p className="text-gray-600 text-sm mb-2">{business.category}</p>
                            
                            {/* Rating bars like in fitness app */}
                            <div className="flex items-center space-x-1 mb-2">
                              <span className="text-gray-500 text-xs mr-2">Rating</span>
                              {Array.from({ length: 5 }).map((_, i) => (
                                <div
                                  key={i}
                                  className={`h-1 w-6 rounded-full ${
                                    i < Math.floor(business.rating || 0)
                                      ? i < 2 ? 'bg-green-400' : i < 4 ? 'bg-yellow-400' : 'bg-red-400'
                                      : 'bg-gray-600'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* For You Section - Grid like fitness app */}
                {filteredBusinesses.length > 3 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-white">For You</h3>
                      <span className="bg-gray-800 text-white text-sm px-2 py-1 rounded">{Math.min(4, Math.max(0, filteredBusinesses.length - 3))}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {filteredBusinesses.slice(3, 7).map((business, index) => (
                        <motion.div
                          key={business.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="bg-gray-900 rounded-xl overflow-hidden cursor-pointer group h-32 relative"
                          onClick={() => business.slug && window.open(`/business/${business.slug}`, '_blank')}
                        >
                          <div className="flex h-full">
                            {/* Image */}
                            <div className="w-24 h-full relative flex-shrink-0">
                              <img
                                src={business.logoUrl || business.bannerUrl || 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720265/bus_gthzzf.png'}
                                alt={business.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.src = 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720265/bus_gthzzf.png';
                                }}
                              />
                            </div>
                            
                            {/* Content */}
                            <div className="flex-1 p-3 flex flex-col justify-between">
                              <div>
                                <h4 className="text-white font-semibold text-sm mb-1 line-clamp-1 flex items-center">
                                  {business.name}
                                  {business.isVerified && (
                                    <svg className="w-3 h-3 text-blue-400 ml-1" fill="currentColor" viewBox="0 0 20 20">
                                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                  )}
                                </h4>
                                <p className="text-gray-400 text-xs line-clamp-1">{business.category}</p>
                              </div>
                              
                              {/* Rating bars */}
                              <div className="flex items-center space-x-1">
                                <span className="text-gray-400 text-xs mr-1">Rating</span>
                                {Array.from({ length: 3 }).map((_, i) => (
                                  <div
                                    key={i}
                                    className={`h-1 w-4 rounded-full ${
                                      i < Math.floor((business.rating || 0) / 2)
                                        ? i < 1 ? 'bg-green-400' : i < 2 ? 'bg-yellow-400' : 'bg-red-400'
                                        : 'bg-gray-600'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {!loading && filteredBusinesses.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-700 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">No businesses found</h3>
                <p className="text-gray-400">Try adjusting your filters to see more results.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side - Resizable Map - Vercel Style */}
        <div className={`${getMapWidth()} h-full relative transition-all duration-300 border-l border-gray-100`}>
          {/* Map Controls */}
          <div className="absolute top-4 right-4 z-50 flex space-x-2">
            {/* Minimize to tiny map (5%) */}
            <button
              onClick={() => setMapSize('small')}
              className={`bg-white/95 text-gray-900 p-3 rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-sm border border-gray-200 ${
                mapSize === 'small' ? 'bg-gray-900 text-white border-gray-700' : ''
              }`}
              title="Minimize Map (5%)"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
            
            {/* Cycle through map sizes */}
            <button
              onClick={cycleMapSize}
              className="bg-white/95 text-gray-900 p-3 rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-sm border border-gray-200"
              title={`Current: ${mapSize === 'small' ? '5%' : mapSize === 'medium' ? '35%' : '100%'} - Click to cycle`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            </button>
          </div>

          <MapboxMap
            businesses={filteredBusinesses}
            userLocation={userLocation}
            onBusinessSelect={setSelectedBusiness}
            selectedBusiness={selectedBusiness}
          />
        </div>
      </div>
    </div>
  );
}