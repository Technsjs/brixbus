// Utility functions

// Format currency
export function formatCurrency(amount: number, currency: string = 'NGN'): string {
  const currencySymbols: Record<string, string> = {
    NGN: '₦',
    USD: '$',
    GBP: '£',
    EUR: '€',
  };

  const symbol = currencySymbols[currency] || currency;
  
  return `${symbol}${amount.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

// Format phone number for tel: link
export function formatPhoneLink(phone: string): string {
  return phone.replace(/[^0-9+]/g, '');
}

// Get WhatsApp link
export function getWhatsAppLink(phone: string, message?: string): string {
  const cleanPhone = formatPhoneLink(phone);
  const encodedMessage = message ? encodeURIComponent(message) : '';
  return `https://wa.me/${cleanPhone}${message ? `?text=${encodedMessage}` : ''}`;
}

// Get Google Maps link
export function getGoogleMapsLink(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

// Get coordinates-based Google Maps link
export function getGoogleMapsCoordinatesLink(lat: number, lng: number): string {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

// Truncate text
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

// Get discount percentage
export function getDiscountPercentage(originalPrice: number, currentPrice: number): number {
  if (originalPrice <= currentPrice) return 0;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

// Helper function to parse time strings
function parseTimeString(timeStr: string): number {
  // Handle both 12-hour (9:00 AM) and 24-hour (09:00) formats
  const time12HourMatch = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (time12HourMatch) {
    let hours = parseInt(time12HourMatch[1]);
    const minutes = parseInt(time12HourMatch[2]);
    const meridiem = time12HourMatch[3].toUpperCase();

    if (meridiem === 'PM' && hours !== 12) hours += 12;
    if (meridiem === 'AM' && hours === 12) hours = 0;

    return hours * 60 + minutes;
  }

  // 24-hour format
  const time24HourMatch = timeStr.match(/(\d+):(\d+)/);
  if (time24HourMatch) {
    const hours = parseInt(time24HourMatch[1]);
    const minutes = parseInt(time24HourMatch[2]);
    return hours * 60 + minutes;
  }

  return 0;
}

// Check if business is open now
export function isBusinessOpen(businessHours?: {
  isAlwaysOpen: boolean;
  weekDays: Record<string, { isOpen: boolean; openTime?: string; closeTime?: string }>;
}): boolean {
  if (!businessHours) return false;
  if (businessHours.isAlwaysOpen) return true;

  const now = new Date();
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const dayName = days[now.getDay()];

  const todayHours = businessHours.weekDays[dayName];
  if (!todayHours || !todayHours.isOpen) return false;

  if (!todayHours.openTime || !todayHours.closeTime) return false;

  // Parse time strings (assuming format like "9:00 AM" or "21:00")
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  const openTime = parseTimeString(todayHours.openTime);
  const closeTime = parseTimeString(todayHours.closeTime);

  return currentTime >= openTime && currentTime <= closeTime;
}

// Get today's hours string
export function getTodayHoursString(businessHours?: {
  isAlwaysOpen: boolean;
  weekDays: Record<string, { isOpen: boolean; openTime?: string; closeTime?: string }>;
}): string {
  if (!businessHours) return 'Hours not available';
  if (businessHours.isAlwaysOpen) return 'Open 24/7';

  const now = new Date();
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const dayName = days[now.getDay()];

  const todayHours = businessHours.weekDays[dayName];
  if (!todayHours || !todayHours.isOpen) return 'Closed today';

  if (!todayHours.openTime || !todayHours.closeTime) return 'Hours not set';

  return `${todayHours.openTime} - ${todayHours.closeTime}`;
}

// Generate social media share URLs
export function getShareUrl(platform: string, url: string, text: string): string {
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(text);

  const shareUrls: Record<string, string> = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
  };

  return shareUrls[platform] || '';
}

// Deep serialize objects to convert Dates and Timestamps to ISO strings
export function serializeForClient<T>(obj: T): T {
  if (obj === null || obj === undefined) {
    return obj;
  }

  // Handle Date objects
  if (obj instanceof Date) {
    return obj.toISOString() as any;
  }

  // Handle Firestore Timestamp objects (they have toDate method)
  if (typeof obj === 'object' && 'toDate' in obj && typeof obj.toDate === 'function') {
    return (obj as any).toDate().toISOString() as any;
  }

  // Handle arrays
  if (Array.isArray(obj)) {
    return obj.map(item => serializeForClient(item)) as any;
  }

  // Handle objects
  if (typeof obj === 'object') {
    const serialized: any = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        serialized[key] = serializeForClient((obj as any)[key]);
      }
    }
    return serialized;
  }

  // Return primitives as-is
  return obj;
}

// Business Hours Utilities
export function formatBusinessHours(businessHours?: {
  isAlwaysOpen: boolean;
  weekDays: Record<string, { isOpen: boolean; openTime?: string; closeTime?: string }>;
}): string {
  if (!businessHours) return 'Hours not available';
  if (businessHours.isAlwaysOpen) return 'Open 24/7';

  const now = new Date();
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const dayName = days[now.getDay()];

  const todayHours = businessHours.weekDays[dayName];
  if (!todayHours || !todayHours.isOpen) return 'Closed today';

  if (!todayHours.openTime || !todayHours.closeTime) return 'Hours not set';

  return `${todayHours.openTime} - ${todayHours.closeTime}`;
}

export function isBusinessCurrentlyOpen(businessHours?: {
  isAlwaysOpen: boolean;
  weekDays: Record<string, { isOpen: boolean; openTime?: string; closeTime?: string }>;
}): boolean {
  if (!businessHours) return false;
  if (businessHours.isAlwaysOpen) return true;

  const now = new Date();
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const dayName = days[now.getDay()];

  const todayHours = businessHours.weekDays[dayName];
  if (!todayHours || !todayHours.isOpen) return false;

  if (!todayHours.openTime || !todayHours.closeTime) return false;

  // Parse time strings (assuming format like "9:00 AM" or "21:00")
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  const openTime = parseTimeString(todayHours.openTime);
  const closeTime = parseTimeString(todayHours.closeTime);

  return currentTime >= openTime && currentTime <= closeTime;
}

// Distance Display Utilities
export interface DistanceDisplayInfo {
  text: string;
  showIcon: boolean;
  color: 'green' | 'orange' | 'red' | 'secondary';
}

export function getDistanceDisplayInfo(
  distanceKm?: number,
  businessVisibleOnMap?: boolean
): DistanceDisplayInfo {
  if (!distanceKm) {
    return {
      text: '',
      showIcon: false,
      color: 'secondary'
    };
  }

  // Respect privacy settings - don't show exact distance if business wants privacy
  const isVisibleOnMap = businessVisibleOnMap ?? true;
  if (!isVisibleOnMap) {
    if (distanceKm <= 10.0) {
      return {
        text: 'Nearby',
        showIcon: true,
        color: 'green'
      };
    } else {
      return {
        text: 'In your area',
        showIcon: true,
        color: 'orange'
      };
    }
  }

  if (distanceKm < 0.5) {
    return {
      text: 'Right here',
      showIcon: true,
      color: 'green'
    };
  } else if (distanceKm <= 1.5) {
    const walkTime = Math.max(1, Math.round((distanceKm / 5.0) * 60));
    return {
      text: `${distanceKm.toFixed(1)}km • ${walkTime} min walk`,
      showIcon: true,
      color: 'green'
    };
  } else if (distanceKm <= 10.0) {
    const driveTime = Math.max(1, Math.round((distanceKm / 25.0) * 60));
    return {
      text: `${Math.round(distanceKm)}km • ${driveTime} min drive`,
      showIcon: true,
      color: 'green'
    };
  } else if (distanceKm <= 30.0) {
    return {
      text: `${Math.round(distanceKm)}km away`,
      showIcon: true,
      color: 'orange'
    };
  } else {
    return {
      text: `${Math.round(distanceKm)}km away`,
      showIcon: true,
      color: 'red'
    };
  }
}

// Rating and Review Utilities
export function formatRating(rating: number, reviewCount: number): string {
  if (reviewCount === 0) return 'No reviews';
  return `${rating.toFixed(1)} (${reviewCount})`;
}

export function getRatingColor(rating: number): string {
  if (rating >= 4.5) return 'text-green-600';
  if (rating >= 4.0) return 'text-yellow-600';
  if (rating >= 3.0) return 'text-orange-600';
  return 'text-red-600';
}

// Product Utilities
export function getProductStatus(product: {
  isAvailable: boolean;
  trackStock: boolean;
  stockQuantity?: number;
}): { status: string; color: string } {
  if (!product.isAvailable) {
    return { status: 'Out of Stock', color: 'bg-red-100 text-red-800' };
  }
  
  if (product.trackStock && product.stockQuantity !== undefined) {
    if (product.stockQuantity <= 0) {
      return { status: 'Out of Stock', color: 'bg-red-100 text-red-800' };
    } else if (product.stockQuantity <= 5) {
      return { status: 'Low Stock', color: 'bg-orange-100 text-orange-800' };
    }
  }
  
  return { status: 'Available', color: 'bg-green-100 text-green-800' };
}

// Color Utilities
export function getTextColorForBackground(bgColor: string): string {
  if (!bgColor) return '#000000';
  try {
    let hex = bgColor.trim();
    if (hex.startsWith('rgb')) {
      // Basic rgb(a) parsing: extract numbers
      const nums = hex.match(/\d+\.?\d*/g);
      if (nums && nums.length >= 3) {
        const r = parseFloat(nums[0]);
        const g = parseFloat(nums[1]);
        const b = parseFloat(nums[2]);
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        return luminance > 0.5 ? '#000000' : '#FFFFFF';
      }
      return '#000000';
    }
    if (hex.startsWith('#')) hex = hex.slice(1);
    // Expand 3-digit hex to 6-digit
    if (hex.length === 3) {
      hex = hex.split('').map((c) => c + c).join('');
    }
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? '#000000' : '#FFFFFF';
  } catch (_e) {
    return '#000000';
  }
}