'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SearchBar from './SearchBar';
import BusinessCard from './BusinessCard';
import Navbar from '@/components/layout/Navbar';
import { BusinessWithBranch, getBusinessesByCity, searchBusinesses, getCategories, CategoryModel } from '@/lib/business';

export default function HomePage() {
  const [businessesByCity, setBusinessesByCity] = useState<Record<string, BusinessWithBranch[]>>({});
  const [searchResults, setSearchResults] = useState<BusinessWithBranch[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<CategoryModel[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [businessData, categoryData] = await Promise.all([
          getBusinessesByCity(),
          getCategories()
        ]);
        setBusinessesByCity(businessData);
        setCategories(categoryData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSearch = async (query: string) => {
    setIsSearching(true);
    setSearchQuery(query);
    
    try {
      if (query.trim()) {
        const results = await searchBusinesses(query);
        setSearchResults(results);
      } else {
        // Clear search results when query is empty
        setSearchResults([]);
      }
    } catch (error) {
      console.error('Error searching businesses:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const cities = Object.keys(businessesByCity);
  const totalBusinesses = Object.values(businessesByCity).reduce((sum, businesses) => sum + businesses.length, 0);

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-black min-h-screen flex items-center">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">
            {/* Elegant heading */}
            <div className="mb-4 mt-12">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-normal text-white mb-6 leading-tight">
                Discover nearby businesses<br />in seconds, not searches.
              </h1>
              
              <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Where real businesses meet real people.
              </p>
            </div>

            {/* Search Section */}
            <div className="mb-8">
              <SearchBar 
                onSearch={handleSearch} 
                categories={categories}
                searchResults={searchResults}
                isSearching={isSearching}
              />
            </div>

            {/* Subtle stats */}
            <div className="text-center mt-8">
              <div className="flex items-center justify-center space-x-8 text-gray-400 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>{totalBusinesses}+ businesses</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>{cities.length}+ cities</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Growing daily</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discovery Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Businesses by City */}

              {loading ? (
                <div className="space-y-8">
                  {[...Array(3)].map((_, i) => (
                    <div key={i}>
                      <div className="h-6 bg-gray-200 rounded w-32 mb-4 animate-pulse"></div>
                      <div className="flex flex-wrap gap-3">
                        {[...Array(8)].map((_, j) => (
                          <div key={j} className="bg-gray-200 rounded-xl animate-pulse w-40 h-48"></div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-8">
                  {cities.map((city, cityIndex) => {
                    const cityBusinesses = businessesByCity[city].slice(0, 8); // Max 8 per row
                    const hasMore = businessesByCity[city].length > 8;
                    
                    return (
                      <motion.div
                        key={city}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: cityIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="mb-8"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-xl font-bold text-gray-900">
                            Businesses in {city}
                            <span className="text-sm text-gray-500 ml-2 font-normal">
                              ({businessesByCity[city].length} total)
                            </span>
                          </h3>
                          {hasMore && (
                            <button className="text-sm text-black font-medium hover:underline">
                              View all ({businessesByCity[city].length})
                            </button>
                          )}
                        </div>
                        
                        <div className="flex flex-wrap gap-3">
                          {cityBusinesses.map((business, index) => (
                            <BusinessCard
                              key={business.id}
                              business={business}
                              index={index}
                            />
                          ))}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}

              {!loading && cities.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-6m-9 0H3m9 0v-4a2 2 0 012-2h2a2 2 0 012 2v4" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No businesses available</h3>
                  <p className="text-gray-600">Check back soon as we add more local businesses to your area.</p>
                </div>
              )}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                The Social App for Business
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Connect with authentic local businesses in your community
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Discover Local',
                description: 'Find businesses, services, and products in your neighborhood',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                )
              },
              {
                title: 'Connect Directly',
                description: 'Message, call, or visit businesses with just one tap',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                )
              },
              {
                title: 'Build Community',
                description: 'Support local businesses and strengthen your neighborhood',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                )
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6"
              >
                <div className="flex justify-center mb-4 text-black">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* For Businesses */}
      <section className="py-16 bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                For Local Businesses
              </h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Get discovered by customers in your area. No complex marketing needed.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  'Set up your profile in minutes',
                  'Showcase products and services',
                  'Connect directly with customers',
                  'Build your local reputation'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-white rounded-full flex items-center justify-center mt-0.5">
                      <svg className="w-3 h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="ml-3 text-gray-300">{benefit}</p>
                  </div>
                ))}
              </div>
              
              <button className="inline-flex items-center px-8 py-4 bg-white text-black rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200">
                Join as a Business
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gray-900 rounded-2xl p-8"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <blockquote className="text-lg text-gray-300 mb-6 italic">
                  "Since joining Briconnix, I get 3-5 new customers every week just from people discovering me locally."
                </blockquote>
                <div className="text-sm">
                  <div className="font-semibold text-white">Chuka's Electronics</div>
                  <div className="text-gray-400">Lagos, Nigeria</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Making Local Visible Again
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Every city has incredible businesses that deserve to be discovered. 
                Briconnix brings them into the light, one connection at a time.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Local Matters</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Local businesses are the heartbeat of every community. They create jobs, 
                  build relationships, and give neighborhoods their unique character.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-black rounded-full mr-3"></div>
                    <span className="text-gray-700">Support your neighbors</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-black rounded-full mr-3"></div>
                    <span className="text-gray-700">Build stronger communities</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-black rounded-full mr-3"></div>
                    <span className="text-gray-700">Discover authentic experiences</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-black text-white rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  We're building the bridge between local buyers and sellers, making it easier 
                  to find, connect with, and support businesses in your community.
                </p>
                <div className="flex items-center justify-between text-sm">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{totalBusinesses}+</div>
                    <div className="text-gray-400">Businesses</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{cities.length}+</div>
                    <div className="text-gray-400">Cities</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">1000+</div>
                    <div className="text-gray-400">Connections</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Start Discovering Today
            </h2>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="px-8 py-4 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition-all duration-200 text-lg">
                Download App
              </button>
              <button className="px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-lg font-semibold hover:bg-gray-900 hover:text-white transition-all duration-200 text-lg">
                For Businesses
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-8">
              <svg className="w-8 h-8 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-6m-9 0H3m9 0v-4a2 2 0 012-2h2a2 2 0 012 2v4" />
              </svg>
              <span className="text-2xl font-bold">Briconnix</span>
            </div>
            <p className="text-gray-400 mb-10 text-lg">The Social App for Business</p>
            
            <div className="flex flex-wrap justify-center gap-8 mb-12 text-lg">
              <a href="/about" className="text-gray-300 hover:text-white transition-colors">About</a>
              <a href="/for-businesses" className="text-gray-300 hover:text-white transition-colors">For Businesses</a>
              <a href="/support" className="text-gray-300 hover:text-white transition-colors">Support</a>
              <a href="/privacy" className="text-gray-300 hover:text-white transition-colors">Privacy</a>
              <a href="/terms" className="text-gray-300 hover:text-white transition-colors">Terms</a>
            </div>
            
            <div className="text-gray-500">
              © 2025 Briconnix. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}