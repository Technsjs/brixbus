'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CategoryModel, BusinessWithBranch } from '@/lib/business';
import MiniBusinessCard from './MiniBusinessCard';

interface SearchBarProps {
  onSearch: (query: string) => void;
  categories?: CategoryModel[];
  searchResults?: BusinessWithBranch[];
  isSearching?: boolean;
  placeholder?: string;
}

export default function SearchBar({ onSearch, categories = [], searchResults = [], isSearching = false, placeholder = "Search businesses, products, or services..." }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch(query);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    
    // Trigger search as user types (with debounce could be added later)
    if (value.trim()) {
      onSearch(value);
    } else {
      // Clear search when input is empty
      onSearch('');
    }
  };


  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Advanced search bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative"
      >
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-lg">
          <div className="flex items-center">
            <div className="flex-1 px-6 py-4">
              <input
                type="search"
                placeholder="Search local businesses, services, or products..."
                value={query}
                onChange={handleInputChange}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSearch();
                }}
                className="w-full text-lg text-gray-900 placeholder-gray-500 bg-transparent border-none outline-none font-medium"
              />
            </div>
            <div className="px-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSearch}
                className="flex items-center justify-center w-12 h-12 bg-black text-white rounded-lg hover:bg-gray-900 transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Search Results - Mini Cards */}
      {searchResults.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-4"
        >
          {isSearching ? (
            <div className="space-y-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-gray-800/50 rounded-lg p-3 animate-pulse">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gray-700 rounded-lg"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <div className="flex space-x-3 pb-2">
                {searchResults.slice(0, 8).map((business, index) => (
                  <MiniBusinessCard
                    key={business.id}
                    business={business}
                    index={index}
                  />
                ))}
              </div>
              {searchResults.length > 8 && (
                <div className="text-center py-2 mt-2">
                  <button 
                    onClick={() => onSearch(query)}
                    className="text-sm text-white hover:text-gray-300 font-medium"
                  >
                    View all {searchResults.length} results →
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}

    </div>
  );
}
