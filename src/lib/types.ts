// TypeScript Types matching Swift models

export interface LocationInfo {
  id: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  locationName?: string;
  isPrimary: boolean;
}

export interface BusinessStats {
  views: number;
  clicks: number;
  likes: number;
  productCount: number;
  rating: number;
  reviewCount: number;
  totalSales: number;
}

export interface SocialAccounts {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  youtube?: string;
  tiktok?: string;
  website?: string;
}

export interface ContactInfo {
  phone?: string;
  email?: string;
  whatsapp?: string;
  socialAccounts?: SocialAccounts;
}

export interface DayHours {
  isOpen: boolean;
  openTime?: string;
  closeTime?: string;
}

export interface BusinessHours {
  weekDays: Record<string, DayHours>;
  isAlwaysOpen: boolean;
}

export interface Business {
  id: string;
  name: string;
  category: string;
  description?: string;
  businessTypes: string[];
  rating: number;
  reviewCount: number;
  logoUrl?: string;
  bannerUrl?: string;
  phone?: string;
  email?: string;
  isVerified: boolean;
  verifiedAt?: Date;
  verificationExpiredAt?: Date;
  isOpen: boolean;
  distanceKm?: number;
  visibleOnMap?: boolean;
  locations: LocationInfo[];
  announcement?: string;
  followersCount: number;
  stats: BusinessStats;
  contact?: ContactInfo;
  businessHours?: BusinessHours;
  showContactInfo: boolean;
  showBusinessHours: boolean;
  showProductCount: boolean;
  showFollowerCount: boolean;
  allowDirectMessages: boolean;
  ownerId?: string;
  slug?: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  gallery?: string[];
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  priceAdjustment?: number;
  stockQuantity?: number;
  isAvailable: boolean;
}

export interface ProductStats {
  views: number;
  clicks: number;
  likes: number;
  orders: number;
  rating: number;
  reviewCount: number;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  originalPrice?: number;
  currency: string;
  businessId: string;
  businessName?: string;
  ownerId?: string;
  category: string;
  subcategoryName?: string;
  images: string[];
  isAvailable: boolean;
  isHidden: boolean;
  stockQuantity?: number;
  trackStock: boolean;
  variants: ProductVariant[];
  specifications: Record<string, string>;
  createdAt: Date;
  updatedAt?: Date;
  stats: ProductStats;
  slug?: string;
  productType: 'product' | 'service';
  reventoryProductId?: string;
}

export interface ServiceStats {
  views: number;
  clicks: number;
  likes: number;
  bookings: number;
  rating: number;
  reviewCount: number;
}

export interface Service {
  id: string;
  name: string;
  description?: string;
  price: number;
  originalPrice?: number;
  currency: string;
  businessId: string;
  businessName?: string;
  ownerId?: string;
  category: string;
  subcategoryName?: string;
  images: string[];
  isAvailable: boolean;
  isHidden: boolean;
  duration?: string;
  createdAt: Date;
  updatedAt?: Date;
  stats: ServiceStats;
  slug?: string;
}

export type LayoutStyle = 'grid' | 'list' | 'masonry' | 'carousel' | 'magazine';
export type HeaderStyle = 'minimal' | 'full' | 'centered' | 'split' | 'overlay';
export type CTAAction = 'view_products' | 'contact_us' | 'book_now' | 'call_now' | 'whatsapp' | 'get_directions' | 'follow_us' | 'custom';
export type ButtonStyle = 'filled' | 'outlined' | 'minimal' | 'rounded' | 'pill';

export interface NavigationItem {
  id: string;
  label: string;
  link: string;
  isExternal: boolean;
}

export interface StoreTheme {
  id: string;
  businessId: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  fontFamily: string;
  headingFontFamily?: string;
  layoutStyle: LayoutStyle;
  headerStyle: HeaderStyle;
  showHeroBanner: boolean;
  heroImageUrl?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  ctaButtonText?: string;
  ctaButtonAction: CTAAction;
  ctaButtonStyle: ButtonStyle;
  showNavigation: boolean;
  navigationItems: NavigationItem[];
  showAboutSection: boolean;
  showProductsSection: boolean;
  showServicesSection: boolean;
  showContactSection: boolean;
  showReviewsSection: boolean;
  showLocationSection: boolean;
  showGallerySection: boolean;
  showSocialLinks: boolean;
  customDomain?: string;
  metaTitle?: string;
  metaDescription?: string;
  faviconUrl?: string;
  customCSS?: string;
  analyticsId?: string;
  isActive: boolean;
  isPublished: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

