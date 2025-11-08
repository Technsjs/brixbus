// Business data fetching utilities
import { collection, query as firebaseQuery, where, getDocs, limit, Timestamp, doc, getDoc, orderBy } from 'firebase/firestore';
import { db } from './firebase';
import type { Business, Product, Service, StoreTheme } from './types';

// Category Types
export interface CategoryModel {
  id: string;
  name: string;
  iconSymbol: string;
  colorHex: string;
  subcategories: string[];
  description?: string;
}

// Convert Firestore Timestamp to Date
function convertTimestamp(timestamp: any): Date | undefined {
  if (!timestamp) return undefined;
  if (timestamp instanceof Timestamp) {
    return timestamp.toDate();
  }
  if (timestamp.seconds) {
    return new Date(timestamp.seconds * 1000);
  }
  return undefined;
}

// Get business by slug
export async function getBusinessBySlug(slug: string): Promise<Business | null> {
  try {
    const businessesRef = collection(db, 'business');
    const q = firebaseQuery(
      businessesRef,
      where('slug', '==', slug),
      where('isActive', '==', true),
      limit(1)
    );

    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      return null;
    }

    const doc = snapshot.docs[0];
    const data = doc.data();

    // Return business with defaults for missing fields
    return {
      id: doc.id,
      name: data.name || 'Unknown Business',
      slug: data.slug,
      category: data.category || 'General',
      description: data.description || '',
      businessTypes: data.businessTypes || ['Products'],
      rating: data.rating || 0,
      reviewCount: data.reviewCount || 0,
      logoUrl: data.logoUrl,
      bannerUrl: data.bannerUrl,
      phone: data.phone,
      email: data.email,
      isVerified: data.isVerified || false,
      isOpen: data.isOpen !== false,
      isActive: data.isActive !== false,
      visibleOnMap: data.visibleOnMap !== false,
      locations: data.locations || [],
      announcement: data.announcement,
      followersCount: data.followersCount || 0,
      stats: {
        views: data.stats?.views || 0,
        clicks: data.stats?.clicks || 0,
        likes: data.stats?.likes || 0,
        productCount: data.stats?.productCount || 0,
        rating: data.stats?.rating || 0,
        reviewCount: data.stats?.reviewCount || 0,
        totalSales: data.stats?.totalSales || 0,
      },
      contact: data.contact,
      businessHours: data.businessHours,
      showContactInfo: data.showContactInfo !== false,
      showBusinessHours: data.showBusinessHours !== false,
      showProductCount: data.showProductCount !== false,
      showFollowerCount: data.showFollowerCount !== false,
      allowDirectMessages: data.allowDirectMessages !== false,
      ownerId: data.ownerId,
      createdAt: convertTimestamp(data.createdAt),
      updatedAt: convertTimestamp(data.updatedAt),
      verifiedAt: convertTimestamp(data.verifiedAt),
      verificationExpiredAt: convertTimestamp(data.verificationExpiredAt),
      gallery: data.gallery,
      checklist: data.checklist,
    } as Business;
  } catch (error) {
    console.error('Error fetching business:', error);
    return null;
  }
}

// Get business by document ID
export async function getBusinessById(businessId: string): Promise<Business | null> {
  try {
    const ref = doc(db, 'business', businessId);
    const snapshot = await getDoc(ref);

    if (!snapshot.exists()) {
      return null;
    }

    const data = snapshot.data();

    return {
      id: snapshot.id,
      name: data.name || 'Unknown Business',
      slug: data.slug,
      category: data.category || 'General',
      description: data.description || '',
      businessTypes: data.businessTypes || ['Products'],
      rating: data.rating || 0,
      reviewCount: data.reviewCount || 0,
      logoUrl: data.logoUrl,
      bannerUrl: data.bannerUrl,
      phone: data.phone,
      email: data.email,
      isVerified: data.isVerified || false,
      isOpen: data.isOpen !== false,
      isActive: data.isActive !== false,
      visibleOnMap: data.visibleOnMap !== false,
      locations: data.locations || [],
      announcement: data.announcement,
      followersCount: data.followersCount || 0,
      stats: {
        views: data.stats?.views || 0,
        clicks: data.stats?.clicks || 0,
        likes: data.stats?.likes || 0,
        productCount: data.stats?.productCount || 0,
        rating: data.stats?.rating || 0,
        reviewCount: data.stats?.reviewCount || 0,
        totalSales: data.stats?.totalSales || 0,
      },
      contact: data.contact,
      businessHours: data.businessHours,
      showContactInfo: data.showContactInfo !== false,
      showBusinessHours: data.showBusinessHours !== false,
      showProductCount: data.showProductCount !== false,
      showFollowerCount: data.showFollowerCount !== false,
      allowDirectMessages: data.allowDirectMessages !== false,
      ownerId: data.ownerId,
      createdAt: convertTimestamp(data.createdAt),
      updatedAt: convertTimestamp(data.updatedAt),
      verifiedAt: convertTimestamp(data.verifiedAt),
      verificationExpiredAt: convertTimestamp(data.verificationExpiredAt),
      gallery: data.gallery,
      checklist: data.checklist,
    } as Business;
  } catch (error) {
    console.error('Error fetching business by id:', error);
    return null;
  }
}

// Get store theme by business ID
export async function getStoreTheme(businessId: string): Promise<StoreTheme | null> {
  try {
    const themeRef = collection(db, 'storeThemes');
    const q = firebaseQuery(
      themeRef,
      where('businessId', '==', businessId),
      where('isActive', '==', true),
      where('isPublished', '==', true),
      limit(1)
    );

    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      return getDefaultTheme(businessId);
    }

    const doc = snapshot.docs[0];
    const data = doc.data();

    return {
      id: doc.id,
      ...data,
      createdAt: convertTimestamp(data.createdAt),
      updatedAt: convertTimestamp(data.updatedAt),
    } as StoreTheme;
  } catch (error) {
    console.error('Error fetching store theme:', error);
    return getDefaultTheme(businessId);
  }
}

// Get default theme
function getDefaultTheme(businessId: string): StoreTheme {
  // Coffee-style palette matching the reference preview
  return {
    id: businessId,
    businessId,
    primaryColor: '#8B5E34', // warm coffee brown
    secondaryColor: '#D4A373',
    backgroundColor: '#F8F8F8',
    textColor: '#0F172A', // slate-900 like
    accentColor: '#9A5B2F',
    fontFamily: 'Playfair Display',
    headerStyle: 'full',
    layoutStyle: 'grid',
    showHeroBanner: true,
    ctaButtonAction: 'view_products',
    ctaButtonStyle: 'filled',
    showNavigation: true,
    navigationItems: [],
    showAboutSection: true,
    showProductsSection: true,
    showServicesSection: true,
    showContactSection: true,
    showReviewsSection: true,
    showLocationSection: true,
    showGallerySection: true,
    showSocialLinks: true,
    isActive: true,
    isPublished: true,
  };
}

// Get products for a business
export async function getProducts(businessId: string): Promise<Product[]> {
  try {
    const productsRef = collection(db, 'products');
    const q = firebaseQuery(
      productsRef,
      where('businessId', '==', businessId),
      where('isAvailable', '==', true),
      where('isHidden', '==', false)
    );

    const snapshot = await getDocs(q);
    
    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: convertTimestamp(data.createdAt) || new Date(),
        updatedAt: convertTimestamp(data.updatedAt),
      } as Product;
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

// Get product by slug
export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const productsRef = collection(db, 'products');
    const q = firebaseQuery(
      productsRef,
      where('slug', '==', slug),
      where('isAvailable', '==', true),
      where('isHidden', '==', false),
      limit(1)
    );

    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      return null;
    }

    const doc = snapshot.docs[0];
    const data = doc.data();
    
    return {
      id: doc.id,
      ...data,
      createdAt: convertTimestamp(data.createdAt) || new Date(),
      updatedAt: convertTimestamp(data.updatedAt),
    } as Product;
  } catch (error) {
    console.error('Error fetching product by slug:', error);
    return null;
  }
}

// Get services for a business
export async function getServices(businessId: string): Promise<Service[]> {
  try {
    const servicesRef = collection(db, 'services');
    const q = firebaseQuery(
      servicesRef,
      where('businessId', '==', businessId),
      where('isAvailable', '==', true),
      where('isHidden', '==', false)
    );

    const snapshot = await getDocs(q);
    
    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: convertTimestamp(data.createdAt) || new Date(),
        updatedAt: convertTimestamp(data.updatedAt),
      } as Service;
    });
  } catch (error) {
    console.error('Error fetching services:', error);
    return [];
  }
}

// Get all verified businesses for static generation
export async function getVerifiedBusinesses(): Promise<Business[]> {
  try {
    const businessesRef = collection(db, 'business');
    const q = firebaseQuery(
      businessesRef,
      where('isActive', '==', true),
      where('isVerified', '==', true)
    );

    const snapshot = await getDocs(q);
    
    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: convertTimestamp(data.createdAt),
        updatedAt: convertTimestamp(data.updatedAt),
        verifiedAt: convertTimestamp(data.verifiedAt),
        verificationExpiredAt: convertTimestamp(data.verificationExpiredAt),
      } as Business;
    });
  } catch (error) {
    console.error('Error fetching verified businesses:', error);
    return [];
  }
}

// Business Branch Types
export interface BusinessBranch {
  id: string;
  businessId: string;
  businessName: string;
  businessCategory: string;
  businessTypes: string[];
  ownerId: string;
  latitude: number;
  longitude: number;
  address: string;
  locationName: string;
  city?: string;
  state?: string;
  country?: string;
  isPrimary: boolean;
  geohash?: string;
  imageUrl?: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}

export interface BusinessWithBranch extends Business {
  branch?: BusinessBranch;
  distanceKm?: number;
}

// Get business branches organized by city
export async function getBusinessBranches(limitCount: number = 24): Promise<BusinessWithBranch[]> {
  try {
    const branchesRef = collection(db, 'businessBranches');
    const q = firebaseQuery(
      branchesRef,
      where('isActive', '==', true),
      limit(limitCount)
    );

    const snapshot = await getDocs(q);
    
    const branches = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        businessId: data.businessId,
        businessName: data.businessName,
        businessCategory: data.businessCategory,
        businessTypes: data.businessTypes || [],
        ownerId: data.ownerId,
        latitude: data.latitude,
        longitude: data.longitude,
        address: data.address,
        locationName: data.locationName,
        city: data.city,
        state: data.state,
        country: data.country,
        isPrimary: data.isPrimary,
        geohash: data.geohash,
        imageUrl: data.imageUrl,
        isActive: data.isActive,
        createdAt: convertTimestamp(data.createdAt),
        updatedAt: convertTimestamp(data.updatedAt),
        deletedAt: convertTimestamp(data.deletedAt),
      } as BusinessBranch;
    });

    // Get unique business IDs
    const businessIds = [...new Set(branches.map(branch => branch.businessId))];
    
    // Fetch business details for each branch
    const businessesWithBranches: BusinessWithBranch[] = [];
    
    for (const businessId of businessIds) {
      const business = await getBusinessById(businessId);
      if (business) {
        const branch = branches.find(b => b.businessId === businessId);
        businessesWithBranches.push({
          ...business,
          branch,
        });
      }
    }

    // Sort by city, then by business name
    return businessesWithBranches.sort((a, b) => {
      const cityA = a.branch?.city || a.branch?.locationName || '';
      const cityB = b.branch?.city || b.branch?.locationName || '';
      
      if (cityA !== cityB) {
        return cityA.localeCompare(cityB);
      }
      
      return a.name.localeCompare(b.name);
    });
    
  } catch (error) {
    console.error('Error fetching business branches:', error);
    return [];
  }
}

// Get businesses by city
export async function getBusinessesByCity(): Promise<Record<string, BusinessWithBranch[]>> {
  try {
    const businesses = await getBusinessBranches();
    const businessesByCity: Record<string, BusinessWithBranch[]> = {};
    
    businesses.forEach(business => {
      const city = business.branch?.city || business.branch?.locationName || 'Other';
      
      if (!businessesByCity[city]) {
        businessesByCity[city] = [];
      }
      
      businessesByCity[city].push(business);
    });
    
    return businessesByCity;
  } catch (error) {
    console.error('Error organizing businesses by city:', error);
    return {};
  }
}

// Get categories from Firebase
export async function getCategories(): Promise<CategoryModel[]> {
  try {
    console.log('🔍 CategoryService: Starting to fetch categories from Firestore...');
    
    const categoriesRef = collection(db, 'categories');
    const q = firebaseQuery(categoriesRef, orderBy('name'));
    const snapshot = await getDocs(q);
    
    console.log(`📊 CategoryService: Retrieved ${snapshot.docs.length} documents from Firestore`);
    
    const categories: CategoryModel[] = [];
    
    for (const doc of snapshot.docs) {
      const data = doc.data();
      console.log(`📄 CategoryService: Processing document ${doc.id}`);
      
      // Safely extract required fields
      const name = data.name as string;
      const icon = data.iconSymbol || data.icon as string;
      console.log(`📋 CategoryService: Category ${name} has icon: ${icon}`);
      
      if (!name || !icon) {
        console.log(`❌ CategoryService: Missing required fields in document ${doc.id}`);
        continue;
      }
      
      // Handle color safely
      let colorHex: string;
      if (typeof data.color === 'number') {
        colorHex = `#${data.color.toString(16).padStart(6, '0').toUpperCase()}`;
      } else if (typeof data.color === 'string') {
        colorHex = data.color.startsWith('#') ? data.color : `#${data.color}`;
      } else {
        console.log(`❌ CategoryService: Invalid color format in document ${doc.id}`);
        continue;
      }
      
      const subcategories = (data.subcategories as string[]) || [];
      const description = data.description as string;
      
      const category: CategoryModel = {
        id: doc.id,
        name,
        iconSymbol: icon,
        colorHex,
        subcategories,
        description,
      };
      
      categories.push(category);
      console.log(`✅ CategoryService: Successfully parsed category: ${name}`);
    }
    
    // If no categories found, return defaults
    if (categories.length === 0) {
      console.log('⚠️ CategoryService: No categories found in Firestore, providing defaults');
      return getDefaultCategories();
    }
    
    console.log(`🎉 CategoryService: Successfully loaded ${categories.length} categories`);
    return categories;
    
  } catch (error) {
    console.error('❌ CategoryService: Error fetching categories:', error);
    return getDefaultCategories();
  }
}

// Default categories fallback
function getDefaultCategories(): CategoryModel[] {
  return [
    {
      id: 'default-1',
      name: 'Electronics',
      iconSymbol: '📱',
      colorHex: '#FF8C00',
      subcategories: ['Smartphones', 'Laptops', 'Tablets', 'Accessories'],
      description: 'Electronic devices and accessories'
    },
    {
      id: 'default-2',
      name: 'Fashion',
      iconSymbol: '👗',
      colorHex: '#FF6B35',
      subcategories: ['Clothing', 'Shoes', 'Accessories', 'Jewelry'],
      description: 'Clothing and fashion items'
    },
    {
      id: 'default-3',
      name: 'Food',
      iconSymbol: '🍕',
      colorHex: '#FF7F50',
      subcategories: ['Restaurants', 'Groceries', 'Beverages', 'Snacks'],
      description: 'Food and beverages'
    },
    {
      id: 'default-4',
      name: 'Services',
      iconSymbol: '🔧',
      colorHex: '#FF9500',
      subcategories: ['Repair', 'Cleaning', 'Consulting', 'Maintenance'],
      description: 'Professional services'
    },
    {
      id: 'default-5',
      name: 'Health',
      iconSymbol: '🏥',
      colorHex: '#FFA500',
      subcategories: ['Medical', 'Fitness', 'Beauty', 'Wellness'],
      description: 'Health and wellness products'
    },
  ];
}

// Direct search businesses from Firebase with query conditions
export async function searchBusinesses(query: string, limitCount: number = 24): Promise<BusinessWithBranch[]> {
  try {
    const searchTerm = query.toLowerCase().trim();
    
    if (!searchTerm) {
      return await getBusinessBranches(limitCount);
    }

    console.log(`🔍 SearchService: Searching for "${searchTerm}"`);
    
    // Search businesses directly by name
    const businessesRef = collection(db, 'businesses');
    const nameQuery = firebaseQuery(
      businessesRef,
      where('isActive', '==', true),
      orderBy('name'),
      limit(limitCount)
    );
    
    const nameSnapshot = await getDocs(nameQuery);
    const businessResults: Business[] = [];
    
    nameSnapshot.docs.forEach((doc) => {
      const data = doc.data();
      const businessName = (data.name || '').toLowerCase();
      const businessCategory = (data.category || '').toLowerCase();
      const businessTypes = (data.businessTypes || []).map((type: string) => type.toLowerCase()).join(' ');
      
      // Check if search term matches name, category, or business types
      if (
        businessName.includes(searchTerm) ||
        businessCategory.includes(searchTerm) ||
        businessTypes.includes(searchTerm)
      ) {
        businessResults.push({
          id: doc.id,
          name: data.name,
          category: data.category,
          description: data.description,
          logoUrl: data.logoUrl,
          bannerUrl: data.bannerUrl,
          businessTypes: data.businessTypes || [],
          rating: data.rating || 0,
          ratingCount: data.ratingCount || 0,
          isVerified: data.isVerified || false,
          isOpen: data.isOpen || false,
          slug: data.slug,
          ownerId: data.ownerId,
          createdAt: convertTimestamp(data.createdAt),
          updatedAt: convertTimestamp(data.updatedAt),
          deletedAt: convertTimestamp(data.deletedAt),
        });
      }
    });

    console.log(`📊 SearchService: Found ${businessResults.length} businesses matching "${searchTerm}"`);
    
    // Now get branches for these businesses
    const businessesWithBranches: BusinessWithBranch[] = [];
    
    for (const business of businessResults) {
      try {
        // Get the primary branch for this business
        const branchesRef = collection(db, 'businessBranches');
        const branchQuery = firebaseQuery(
          branchesRef,
          where('businessId', '==', business.id),
          where('isActive', '==', true),
          where('isPrimary', '==', true),
          limit(1)
        );
        
        const branchSnapshot = await getDocs(branchQuery);
        
        if (!branchSnapshot.empty) {
          const branchDoc = branchSnapshot.docs[0];
          const branchData = branchDoc.data();
          
          // Also check if branch city matches search term
          const branchCity = (branchData.city || branchData.locationName || '').toLowerCase();
          const cityMatches = branchCity.includes(searchTerm);
          
          // Include if business matched or city matches
          if (businessResults.some(b => b.id === business.id) || cityMatches) {
            businessesWithBranches.push({
              ...business,
              branch: {
                id: branchDoc.id,
                businessId: branchData.businessId,
                businessName: branchData.businessName,
                businessCategory: branchData.businessCategory,
                businessTypes: branchData.businessTypes || [],
                ownerId: branchData.ownerId,
                latitude: branchData.latitude,
                longitude: branchData.longitude,
                address: branchData.address,
                locationName: branchData.locationName,
                city: branchData.city,
                state: branchData.state,
                country: branchData.country,
                isPrimary: branchData.isPrimary,
                geohash: branchData.geohash,
                imageUrl: branchData.imageUrl,
                isActive: branchData.isActive,
                createdAt: convertTimestamp(branchData.createdAt),
                updatedAt: convertTimestamp(branchData.updatedAt),
                deletedAt: convertTimestamp(branchData.deletedAt),
              }
            });
          }
        }
      } catch (error) {
        console.error(`Error fetching branch for business ${business.id}:`, error);
      }
    }
    
    // Also search by city directly in branches
    const branchesRef = collection(db, 'businessBranches');
    const cityQuery = firebaseQuery(
      branchesRef,
      where('isActive', '==', true),
      where('isPrimary', '==', true),
      limit(limitCount)
    );
    
    const citySnapshot = await getDocs(cityQuery);
    
    for (const branchDoc of citySnapshot.docs) {
      const branchData = branchDoc.data();
      const branchCity = (branchData.city || branchData.locationName || '').toLowerCase();
      
      if (branchCity.includes(searchTerm)) {
        // Check if we already have this business
        const existingBusiness = businessesWithBranches.find(b => b.id === branchData.businessId);
        
        if (!existingBusiness) {
          try {
            const business = await getBusinessById(branchData.businessId);
            if (business) {
              businessesWithBranches.push({
                ...business,
                branch: {
                  id: branchDoc.id,
                  businessId: branchData.businessId,
                  businessName: branchData.businessName,
                  businessCategory: branchData.businessCategory,
                  businessTypes: branchData.businessTypes || [],
                  ownerId: branchData.ownerId,
                  latitude: branchData.latitude,
                  longitude: branchData.longitude,
                  address: branchData.address,
                  locationName: branchData.locationName,
                  city: branchData.city,
                  state: branchData.state,
                  country: branchData.country,
                  isPrimary: branchData.isPrimary,
                  geohash: branchData.geohash,
                  imageUrl: branchData.imageUrl,
                  isActive: branchData.isActive,
                  createdAt: convertTimestamp(branchData.createdAt),
                  updatedAt: convertTimestamp(branchData.updatedAt),
                  deletedAt: convertTimestamp(branchData.deletedAt),
                }
              });
            }
          } catch (error) {
            console.error(`Error fetching business ${branchData.businessId}:`, error);
          }
        }
      }
    }
    
    console.log(`🎯 SearchService: Returning ${businessesWithBranches.length} total results`);
    return businessesWithBranches.slice(0, limitCount);
    
  } catch (error) {
    console.error('❌ SearchService: Error searching businesses:', error);
    return [];
  }
}

// Get businesses by geolocation (within radius)
export async function getBusinessesByLocation(
  latitude: number, 
  longitude: number, 
  radiusKm: number = 25,
  limitCount: number = 50
): Promise<BusinessWithBranch[]> {
  try {
    console.log(`🌍 LocationService: Searching businesses within ${radiusKm}km of (${latitude}, ${longitude})`);
    
    // For now, get all active branches and calculate distance client-side
    // TODO: Implement geohash-based filtering for better performance
    const branchesRef = collection(db, 'businessBranches');
    const q = firebaseQuery(
      branchesRef,
      where('isActive', '==', true),
      limit(limitCount * 2) // Get more to account for filtering
    );
    
    const snapshot = await getDocs(q);
    const nearbyBusinesses: BusinessWithBranch[] = [];
    
    for (const branchDoc of snapshot.docs) {
      const branchData = branchDoc.data();
      
      // Calculate distance
      const distance = calculateDistance(
        latitude, longitude,
        branchData.latitude, branchData.longitude
      );
      
      // Only include if within radius
      if (distance <= radiusKm) {
        try {
          const business = await getBusinessById(branchData.businessId);
          if (business) {
            nearbyBusinesses.push({
              ...business,
              branch: {
                id: branchDoc.id,
                businessId: branchData.businessId,
                businessName: branchData.businessName,
                businessCategory: branchData.businessCategory,
                businessTypes: branchData.businessTypes || [],
                ownerId: branchData.ownerId,
                latitude: branchData.latitude,
                longitude: branchData.longitude,
                address: branchData.address,
                locationName: branchData.locationName,
                city: branchData.city,
                state: branchData.state,
                country: branchData.country,
                isPrimary: branchData.isPrimary,
                geohash: branchData.geohash,
                imageUrl: branchData.imageUrl,
                isActive: branchData.isActive,
                createdAt: convertTimestamp(branchData.createdAt),
                updatedAt: convertTimestamp(branchData.updatedAt),
                deletedAt: convertTimestamp(branchData.deletedAt),
              }
            });
          }
        } catch (error) {
          console.error(`Error fetching business ${branchData.businessId}:`, error);
        }
      }
    }
    
    // Sort by distance
    nearbyBusinesses.sort((a, b) => {
      const distanceA = calculateDistance(
        latitude, longitude,
        a.branch?.latitude || 0, a.branch?.longitude || 0
      );
      const distanceB = calculateDistance(
        latitude, longitude,
        b.branch?.latitude || 0, b.branch?.longitude || 0
      );
      return distanceA - distanceB;
    });
    
    console.log(`📍 LocationService: Found ${nearbyBusinesses.length} businesses within ${radiusKm}km`);
    return nearbyBusinesses.slice(0, limitCount);
    
  } catch (error) {
    console.error('❌ LocationService: Error fetching nearby businesses:', error);
    return [];
  }
}

// Calculate distance between two points using Haversine formula
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// Get businesses by specific city name  
export async function getBusinessesByCityName(city: string, limitCount: number = 24): Promise<BusinessWithBranch[]> {
  try {
    console.log(`🏙️ CityService: Searching businesses in ${city}`);
    
    const branchesRef = collection(db, 'businessBranches');
    const q = firebaseQuery(
      branchesRef,
      where('isActive', '==', true),
      where('city', '==', city),
      limit(limitCount)
    );
    
    const snapshot = await getDocs(q);
    const cityBusinesses: BusinessWithBranch[] = [];
    
    for (const branchDoc of snapshot.docs) {
      const branchData = branchDoc.data();
      
      try {
        const business = await getBusinessById(branchData.businessId);
        if (business) {
          cityBusinesses.push({
            ...business,
            branch: {
              id: branchDoc.id,
              businessId: branchData.businessId,
              businessName: branchData.businessName,
              businessCategory: branchData.businessCategory,
              businessTypes: branchData.businessTypes || [],
              ownerId: branchData.ownerId,
              latitude: branchData.latitude,
              longitude: branchData.longitude,
              address: branchData.address,
              locationName: branchData.locationName,
              city: branchData.city,
              state: branchData.state,
              country: branchData.country,
              isPrimary: branchData.isPrimary,
              geohash: branchData.geohash,
              imageUrl: branchData.imageUrl,
              isActive: branchData.isActive,
              createdAt: convertTimestamp(branchData.createdAt),
              updatedAt: convertTimestamp(branchData.updatedAt),
              deletedAt: convertTimestamp(branchData.deletedAt),
            }
          });
        }
      } catch (error) {
        console.error(`Error fetching business ${branchData.businessId}:`, error);
      }
    }
    
    console.log(`🏙️ CityService: Found ${cityBusinesses.length} businesses in ${city}`);
    return cityBusinesses;
    
  } catch (error) {
    console.error(`❌ CityService: Error fetching businesses for city ${city}:`, error);
    return [];
  }
}

