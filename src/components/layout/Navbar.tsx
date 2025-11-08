'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Using inline SVG icons since external library installation failed

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
              {/* Navbar */}
              <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between items-center h-12">
                    {/* Left side - Logo */}
                    <div className="flex items-center space-x-3">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-6m-9 0H3m9 0v-4a2 2 0 012-2h2a2 2 0 012 2v4" />
                      </svg>
                      <span className="text-xl font-bold text-white">Briconnix</span>
                    </div>

                    {/* Right side - Navigation and Menu */}
                    <div className="flex items-center space-x-6">
                      <div className="hidden md:flex items-center space-x-6">
                        <a href="/discover" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                          Discover
                        </a>
                        <button className="px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium">
                          Download
                        </button>
                      </div>
              
                      {/* Menu Button */}
                      <button
                        onClick={toggleMenu}
                        className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        {isMenuOpen ? (
                          <svg className="w-5 h-5 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                          </svg>
                        )}
                      </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Menu Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
              className="fixed inset-0 z-40"
            />

                    {/* Menu Panel */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -10 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="fixed top-16 right-4 w-64 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden"
                    >
              {/* Menu Items */}
              <div className="py-2">
                <a
                  href="/"
                  onClick={toggleMenu}
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors text-sm"
                >
                  Home
                </a>
                <a
                  href="/discover"
                  onClick={toggleMenu}
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors text-sm"
                >
                  Discover Locals
                </a>
                <div className="border-t border-gray-100 my-1"></div>
                <a
                  href="/for-businesses"
                  onClick={toggleMenu}
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors text-sm"
                >
                  For Businesses
                </a>
                <a
                  href="/about"
                  onClick={toggleMenu}
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors text-sm"
                >
                  About Us
                </a>
                <a
                  href="/support"
                  onClick={toggleMenu}
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors text-sm"
                >
                  Support
                </a>
                <div className="border-t border-gray-100 my-1"></div>
                <a
                  href="/terms"
                  onClick={toggleMenu}
                  className="block px-4 py-3 text-gray-500 hover:bg-gray-50 transition-colors text-xs"
                >
                  Terms & Conditions
                </a>
                <a
                  href="/privacy"
                  onClick={toggleMenu}
                  className="block px-4 py-3 text-gray-500 hover:bg-gray-50 transition-colors text-xs"
                >
                  Privacy Policy
                </a>
              </div>

                      {/* Download App Button */}
                      <div className="border-t border-gray-100 p-3">
                        <button className="w-full px-4 py-2.5 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors text-sm font-medium">
                          Download the App
                        </button>
                      </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
