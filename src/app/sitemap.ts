import { MetadataRoute } from 'next';
import { getVerifiedBusinesses } from '@/lib/business';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const businesses = await getVerifiedBusinesses();

    const storePages = businesses
      .filter(business => business.slug)
      .map((business) => ({
        url: `https://briconnix.com/business/${business.slug}`,
        lastModified: business.updatedAt || business.createdAt || new Date(),
        changeFrequency: 'daily' as const,
        priority: 0.8,
      }));

    return [
      {
        url: 'https://briconnix.com',
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1,
      },
      ...storePages,
    ];
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return [
      {
        url: 'https://briconnix.com',
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1,
      },
    ];
  }
}

