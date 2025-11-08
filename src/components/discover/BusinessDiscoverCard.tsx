'use client';

import { motion } from 'framer-motion';
import { BusinessWithBranch } from '@/lib/business';

interface BusinessDiscoverCardProps {
  business: BusinessWithBranch;
  userLocation: { lat: number; lng: number } | null;
  index: number;
}

// Calculate distance between two points using Haversine formula
const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

export default function BusinessDiscoverCard({ business, userLocation, index }: BusinessDiscoverCardProps) {
  const handleClick = () => {
    if (business.slug) {
      window.open(`/business/${business.slug}`, '_blank');
    }
  };

  const distance = userLocation && business.branch 
    ? calculateDistance(
        userLocation.lat, userLocation.lng,
        business.branch.latitude, business.branch.longitude
      )
    : null;

  // Determine card style based on index for variety (like fitness app)
  const getCardStyle = (index: number) => {
    if (index < 3) {
      // Popular cards - large gradient style
      return "bg-gradient-to-br from-purple-600 to-pink-600 text-white p-6 rounded-2xl col-span-2";
    } else if (index < 7) {
      // For You cards - medium style
      return "bg-gray-700 text-white p-4 rounded-xl border border-gray-600 hover:border-purple-500";
    } else {
      // Regular cards - compact style
      return "bg-gray-700/50 text-white p-3 rounded-lg border border-gray-600 hover:border-purple-500";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: index < 3 ? 1.02 : 1.01, y: -2 }}
      className={`${getCardStyle(index)} cursor-pointer transition-all duration-300 group`}
      onClick={handleClick}
    >
      {index < 3 ? (
        // Popular large cards
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <img
                src={business.logoUrl || business.bannerUrl || 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720265/bus_gthzzf.png'}
                alt={business.name}
                className="w-12 h-12 rounded-xl object-cover border-2 border-white/20"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720265/bus_gthzzf.png';
                }}
              />
              <div>
                <h3 className="font-bold text-lg flex items-center">
                  {business.name}
                  {business.isVerified && (
                    <svg className="w-4 h-4 text-blue-300 ml-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  )}
                </h3>
                <p className="text-white/80 text-sm">{business.category}</p>
              </div>
            </div>
            
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${
              business.isOpen 
                ? 'bg-green-500/20 text-green-300' 
                : 'bg-red-500/20 text-red-300'
            }`}>
              {business.isOpen ? 'Open' : 'Closed'}
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-white/60 text-xs">Rating</p>
              <div className="flex items-center mt-1">
                <span className="text-yellow-300 mr-1">★</span>
                <span className="font-semibold">{business.rating > 0 ? business.rating.toFixed(1) : 'New'}</span>
              </div>
            </div>
            
            <div>
              <p className="text-white/60 text-xs">Distance</p>
              <p className="font-semibold mt-1">
                {distance ? `${distance.toFixed(1)}km` : 'N/A'}
              </p>
            </div>
            
            <div>
              <p className="text-white/60 text-xs">Reviews</p>
              <p className="font-semibold mt-1">{business.ratingCount || 0}</p>
            </div>
          </div>
        </div>
      ) : index < 7 ? (
        // For You medium cards
        <div>
          <div className="flex items-center space-x-3 mb-3">
            <img
              src={business.logoUrl || business.bannerUrl || 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720265/bus_gthzzf.png'}
              alt={business.name}
              className="w-12 h-12 rounded-lg object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720265/bus_gthzzf.png';
              }}
            />
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-white text-sm truncate flex items-center">
                {business.name}
                {business.isVerified && (
                  <svg className="w-3 h-3 text-blue-400 ml-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </h4>
              <p className="text-xs text-gray-400 truncate">{business.category}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-400">
              {distance ? `${distance.toFixed(1)}km away` : 'Location N/A'}
            </span>
            <div className="flex items-center">
              <span className="text-yellow-400 mr-1">★</span>
              <span className="text-white">{business.rating > 0 ? business.rating.toFixed(1) : 'New'}</span>
            </div>
          </div>
        </div>
      ) : (
        // Compact list cards
        <div className="flex items-center space-x-3">
          <img
            src={business.logoUrl || business.bannerUrl || 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720265/bus_gthzzf.png'}
            alt={business.name}
            className="w-10 h-10 rounded-lg object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720265/bus_gthzzf.png';
            }}
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-white text-sm truncate flex items-center">
              {business.name}
              {business.isVerified && (
                <svg className="w-3 h-3 text-blue-400 ml-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </h4>
            <p className="text-xs text-gray-400 truncate">{business.category}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center text-xs text-gray-300 mb-1">
              <span className="text-yellow-400 mr-1">★</span>
              <span>{business.rating > 0 ? business.rating.toFixed(1) : 'New'}</span>
            </div>
            <p className="text-xs text-gray-500">
              {distance ? `${distance.toFixed(1)}km` : 'N/A'}
            </p>
          </div>
        </div>
      )}
    </motion.div>
  );
}






