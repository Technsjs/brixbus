import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getBusinessBySlug, getStoreTheme, getProducts, getServices } from '@/lib/business';
import StoreLayout from '@/components/store/StoreLayout';
import { serializeForClient } from '@/lib/utils';

interface StorePageProps {
  params: Promise<{ slug: string }>;
}

// Generate SEO metadata
export async function generateMetadata({ params }: StorePageProps): Promise<Metadata> {
  const { slug } = await params;
  const business = await getBusinessBySlug(slug);

  if (!business) {
    return {
      title: 'Store Not Found',
      description: 'The store you are looking for does not exist.',
    };
  }

  const storeUrl = `https://briconnix.com/business/${slug}`;
  const imageUrl = business.logoUrl || business.bannerUrl || '/default-store-image.png';

  return {
    title: `${business.name} | ${business.category}`,
    description: business.description || `Shop at ${business.name} - ${business.category} on Briconnix`,
    keywords: [
      business.name,
      business.category,
      ...business.businessTypes,
      'Briconnix',
      'online store',
    ].join(', '),
    openGraph: {
      title: business.name,
      description: business.description || `Shop at ${business.name}`,
      type: 'website',
      url: storeUrl,
      siteName: 'Briconnix',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: business.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: business.name,
      description: business.description || `Shop at ${business.name}`,
      images: [imageUrl],
    },
    alternates: {
      canonical: storeUrl,
    },
  };
}

export default async function StorePage({ params }: StorePageProps) {
  const { slug } = await params;

  // Fetch the business once, then use its id for related queries
  const business = await getBusinessBySlug(slug);
  const businessId = business?.id;

  const [theme, products, services] = await Promise.all([
    businessId ? getStoreTheme(businessId) : Promise.resolve(null),
    businessId ? getProducts(businessId) : Promise.resolve([]),
    businessId ? getServices(businessId) : Promise.resolve([]),
  ]);

  if (!business || !theme) {
    notFound();
  }

  // Serialize data for client components (deep convert all Dates/Timestamps to ISO strings)
  const serializedBusiness = serializeForClient(business);
  const serializedTheme = serializeForClient(theme);
  const serializedProducts = serializeForClient(products);
  const serializedServices = serializeForClient(services);

  // Generate JSON-LD structured data for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    image: business.logoUrl || business.bannerUrl,
    description: business.description,
    address: business.locations[0]?.address ? {
      '@type': 'PostalAddress',
      streetAddress: business.locations[0].address,
      addressLocality: business.locations[0].locationName,
    } : undefined,
    telephone: business.phone,
    email: business.email,
    url: `https://briconnix.com/business/${slug}`,
    priceRange: '$$',
    aggregateRating: business.rating > 0 ? {
      '@type': 'AggregateRating',
      ratingValue: business.rating,
      reviewCount: business.reviewCount,
    } : undefined,
    openingHours: business.businessHours?.isAlwaysOpen 
      ? 'Mo-Su 00:00-23:59' 
      : undefined,
  };

  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Main store layout */}
      <StoreLayout
        business={serializedBusiness}
        theme={serializedTheme}
        products={serializedProducts}
        services={serializedServices}
      />
    </>
  );
}

// Generate static params for verified businesses (ISR)
export async function generateStaticParams() {
  // For now, return empty array to use dynamic rendering
  // You can implement this later to pre-render verified businesses
  return [];
}

// Revalidate every hour (3600 seconds)
export const revalidate = 3600;

