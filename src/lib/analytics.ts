// Analytics tracking utilities
import { collection, addDoc, doc, updateDoc, increment, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

// Track page view
export async function trackPageView(businessId: string, slug: string) {
  try {
    // Add to analytics collection
    await addDoc(collection(db, 'storeAnalytics'), {
      businessId,
      slug,
      eventType: 'page_view',
      timestamp: serverTimestamp(),
      userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : '',
      referrer: typeof window !== 'undefined' ? document.referrer : '',
    });

    // Update business stats
    const businessRef = doc(db, 'businesses', businessId);
    await updateDoc(businessRef, {
      'stats.views': increment(1),
    });
  } catch (error) {
    console.error('Error tracking page view:', error);
  }
}

// Track CTA click
export async function trackCTAClick(
  businessId: string,
  ctaType: string,
  ctaLabel?: string
) {
  try {
    await addDoc(collection(db, 'storeAnalytics'), {
      businessId,
      eventType: 'cta_click',
      ctaType,
      ctaLabel,
      timestamp: serverTimestamp(),
    });

    // Update business stats
    const businessRef = doc(db, 'businesses', businessId);
    await updateDoc(businessRef, {
      'stats.clicks': increment(1),
    });
  } catch (error) {
    console.error('Error tracking CTA click:', error);
  }
}

// Track product click
export async function trackProductClick(
  businessId: string,
  productId: string,
  productName: string
) {
  try {
    await addDoc(collection(db, 'storeAnalytics'), {
      businessId,
      productId,
      productName,
      eventType: 'product_click',
      timestamp: serverTimestamp(),
    });

    // Update product stats
    const productRef = doc(db, 'products', productId);
    await updateDoc(productRef, {
      'stats.clicks': increment(1),
    });
  } catch (error) {
    console.error('Error tracking product click:', error);
  }
}

// Track service click
export async function trackServiceClick(
  businessId: string,
  serviceId: string,
  serviceName: string
) {
  try {
    await addDoc(collection(db, 'storeAnalytics'), {
      businessId,
      serviceId,
      serviceName,
      eventType: 'service_click',
      timestamp: serverTimestamp(),
    });

    // Update service stats
    const serviceRef = doc(db, 'services', serviceId);
    await updateDoc(serviceRef, {
      'stats.clicks': increment(1),
    });
  } catch (error) {
    console.error('Error tracking service click:', error);
  }
}

