'use client';

import { motion } from 'framer-motion';
import { BusinessWithBranch } from '@/lib/business';

interface MiniBusinessCardProps {
  business: BusinessWithBranch;
  index: number;
}

export default function MiniBusinessCard({ business, index }: MiniBusinessCardProps) {
  const handleClick = () => {
    if (business.slug) {
      window.open(`/business/${business.slug}`, '_blank');
    }
  };

  const displayCity = business.branch?.city || business.branch?.locationName;
  const imageUrl = business.logoUrl || business.bannerUrl || 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720265/bus_gthzzf.png';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.3,
        delay: index * 0.05,
        ease: "easeOut"
      }}
      whileHover={{ 
        y: -2,
        transition: { duration: 0.2 }
      }}
      className="group cursor-pointer flex-shrink-0"
      onClick={handleClick}
    >
            <div className="bg-gray-800/90 backdrop-blur-sm overflow-hidden transition-all duration-300 w-40 h-48 flex flex-col border border-gray-700 hover:shadow-xl hover:bg-gray-700/90">
        {/* Image */}
        <div className="relative overflow-hidden flex-shrink-0 rounded-xl h-32">
          <img
            src={imageUrl}
            alt={business.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://res.cloudinary.com/dijhekwvl/image/upload/v1760720265/bus_gthzzf.png';
            }}
          />
          
          {/* Open/Close status */}
          <div className="absolute bottom-2 left-2">
            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
              business.isOpen
                ? 'bg-emerald-500/90 text-white'
                : 'bg-red-500/90 text-white'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${business.isOpen ? 'bg-white' : 'bg-white'}`} />
              {business.isOpen ? 'Open' : 'Closed'}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-1.5 flex-1 flex flex-col bg-transparent">
          {/* Business name with verification */}
          <div className="flex items-center mb-0.5">
            <h3 className="font-semibold text-white text-xs truncate group-hover:text-gray-200 transition-colors">
              {business.name}
            </h3>
            {business.isVerified && (
              <svg className="w-3 h-3 text-white flex-shrink-0 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            )}
          </div>

          {/* Category */}
          <div>
            <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-gray-700 text-gray-200">
              {business.category}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
