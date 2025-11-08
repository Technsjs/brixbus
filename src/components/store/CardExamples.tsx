'use client';

import { Business, Product } from '@/lib/types';
import BusinessCard from './BusinessCard';
import ProductCard from './ProductCard';

// Example usage component showing how to use the new card components
export default function CardExamples() {
  // Example business data
  const exampleBusiness: Business = {
    id: '1',
    name: 'Artisan Coffee Roasters',
    category: 'Food & Beverage',
    description: 'Premium coffee roasters specializing in single-origin beans and custom blends. We source directly from farmers and roast in small batches to ensure the highest quality.',
    businessTypes: ['Products', 'Services'],
    rating: 4.8,
    reviewCount: 247,
    logoUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400',
    bannerUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800',
    phone: '+1 (555) 123-4567',
    email: 'hello@artisancoffee.com',
    isVerified: true,
    isOpen: true,
    isActive: true,
    visibleOnMap: true,
    locations: [{
      id: '1',
      address: '123 Coffee Street, Seattle, WA',
      latitude: 47.6062,
      longitude: -122.3321,
      locationName: 'Main Location',
      isPrimary: true
    }],
    followersCount: 1250,
    stats: {
      views: 15420,
      clicks: 3240,
      likes: 892,
      productCount: 12,
      rating: 4.8,
      reviewCount: 247,
      totalSales: 1840
    },
    showContactInfo: true,
    showBusinessHours: true,
    showProductCount: true,
    showFollowerCount: true,
    allowDirectMessages: true,
    businessHours: {
      isAlwaysOpen: false,
      weekDays: {
        monday: { isOpen: true, openTime: '7:00 AM', closeTime: '7:00 PM' },
        tuesday: { isOpen: true, openTime: '7:00 AM', closeTime: '7:00 PM' },
        wednesday: { isOpen: true, openTime: '7:00 AM', closeTime: '7:00 PM' },
        thursday: { isOpen: true, openTime: '7:00 AM', closeTime: '7:00 PM' },
        friday: { isOpen: true, openTime: '7:00 AM', closeTime: '8:00 PM' },
        saturday: { isOpen: true, openTime: '8:00 AM', closeTime: '8:00 PM' },
        sunday: { isOpen: true, openTime: '8:00 AM', closeTime: '6:00 PM' }
      }
    }
  };

  // Example product data
  const exampleProducts: Product[] = [
    {
      id: '1',
      name: 'Ethiopian Single Origin',
      description: 'Bright and fruity coffee with notes of blueberry and citrus. Grown at high altitude in the Yirgacheffe region.',
      price: 18.99,
      originalPrice: 22.99,
      currency: 'USD',
      businessId: '1',
      businessName: 'Artisan Coffee Roasters',
      category: 'Coffee Beans',
      subcategoryName: 'Single Origin',
      images: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400'],
      isAvailable: true,
      isHidden: false,
      stockQuantity: 45,
      trackStock: true,
      variants: [],
      specifications: {},
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-20'),
      stats: {
        views: 245,
        clicks: 23,
        likes: 8,
        orders: 12,
        rating: 4.9,
        reviewCount: 23
      },
      slug: 'ethiopian-single-origin',
      productType: 'product'
    },
    {
      id: '2',
      name: 'House Blend',
      description: 'Our signature blend combining beans from Central and South America for a balanced, full-bodied flavor.',
      price: 15.99,
      currency: 'USD',
      businessId: '1',
      businessName: 'Artisan Coffee Roasters',
      category: 'Coffee Beans',
      subcategoryName: 'Blends',
      images: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400'],
      isAvailable: true,
      isHidden: false,
      stockQuantity: 67,
      trackStock: true,
      variants: [],
      specifications: {},
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-18'),
      stats: {
        views: 189,
        clicks: 15,
        likes: 5,
        orders: 8,
        rating: 4.7,
        reviewCount: 45
      },
      slug: 'house-blend',
      productType: 'product'
    },
    {
      id: '3',
      name: 'Coffee Roasting Workshop',
      description: 'Learn the art of coffee roasting in our hands-on workshop. Perfect for coffee enthusiasts and aspiring roasters.',
      price: 75.00,
      currency: 'USD',
      businessId: '1',
      businessName: 'Artisan Coffee Roasters',
      category: 'Education',
      subcategoryName: 'Workshops',
      images: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400'],
      isAvailable: true,
      isHidden: false,
      variants: [],
      specifications: {},
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date('2024-01-12'),
      stats: {
        views: 156,
        clicks: 12,
        likes: 7,
        orders: 3,
        rating: 4.8,
        reviewCount: 8
      },
      slug: 'coffee-roasting-workshop',
      productType: 'service'
    }
  ];

  const handleProductLike = (productId: string) => {
    console.log('Liked product:', productId);
    // Implement like functionality
  };

  const handleProductView = (productId: string) => {
    console.log('View product details:', productId);
    // Navigate to product details
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Redesigned Business & Product Cards
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Modern, clean card designs inspired by the Swift models and contemporary web design patterns. 
            Features verification badges, smart distance display, and enhanced user interactions.
          </p>
        </div>

        {/* Business Card Example */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Business Card Example
          </h2>
          <div className="flex justify-center">
            <div className="w-full max-w-sm">
              <BusinessCard 
                business={exampleBusiness}
                distanceKm={2.5}
                cityName="Seattle, WA"
              />
            </div>
          </div>
        </section>

        {/* Product Cards Example */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Product Cards Example
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {exampleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                businessName={exampleBusiness.name}
                businessVerified={exampleBusiness.isVerified}
                distanceKm={2.5}
                onLike={handleProductLike}
                onViewDetails={handleProductView}
              />
            ))}
        </div>
        </section>

        {/* Features Section */}
        <section className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Verification Badges</h3>
              <p className="text-gray-600">Trust indicators with verified business badges and quality ratings.</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Distance Display</h3>
              <p className="text-gray-600">Intelligent distance calculation with walking/driving time estimates.</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Interactive Elements</h3>
              <p className="text-gray-600">Like buttons, view details, and smooth hover animations.</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Pricing Display</h3>
              <p className="text-gray-600">Clear pricing with discount indicators and currency formatting.</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Status Indicators</h3>
              <p className="text-gray-600">Real-time availability, stock levels, and business hours.</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Responsive Design</h3>
              <p className="text-gray-600">Optimized for all screen sizes with flexible grid layouts.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
