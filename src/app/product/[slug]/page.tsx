import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getProductBySlug, getBusinessById, getStoreTheme } from '@/lib/business';
import { serializeForClient } from '@/lib/utils';
import ProductPageLayout from '@/components/product/ProductPageLayout';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  
  try {
    const product = await getProductBySlug(slug);
    
    if (!product) {
      return {
        title: 'Product Not Found | Briconnix',
        description: 'The requested product could not be found.',
      };
    }

    const business = await getBusinessById(product.businessId);
    const theme = business ? await getStoreTheme(business.id) : null;

    return {
      title: `${product.name} | ${business?.name || 'Briconnix'}`,
      description: product.description || `View ${product.name} from ${business?.name || 'our store'}.`,
      keywords: `${product.name}, ${product.category}, ${business?.name}, products, briconnix`,
      openGraph: {
        title: `${product.name} | ${business?.name || 'Briconnix'}`,
        description: product.description || `View ${product.name} from ${business?.name || 'our store'}.`,
        images: product.images.length > 0 ? [product.images[0]] : [],
        url: `https://briconnix.com/product/${slug}`,
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: `${product.name} | ${business?.name || 'Briconnix'}`,
        description: product.description || `View ${product.name} from ${business?.name || 'our store'}.`,
        images: product.images.length > 0 ? [product.images[0]] : [],
      },
    };
  } catch (error) {
    console.error('Error generating metadata for product page:', error);
    return {
      title: 'Product | Briconnix',
      description: 'View product details on Briconnix.',
    };
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  try {
    // Fetch product data
    const product = await getProductBySlug(slug);
    
    if (!product) {
      notFound();
    }

    // Fetch business and theme data
    const [business, theme] = await Promise.all([
      getBusinessById(product.businessId),
      getStoreTheme(product.businessId)
    ]);

    if (!business || !theme) {
      notFound();
    }

    // Serialize data for client components
    const serializedProduct = serializeForClient(product);
    const serializedBusiness = serializeForClient(business);
    const serializedTheme = serializeForClient(theme);

    // Generate JSON-LD structured data for SEO
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: product.images,
      brand: {
        '@type': 'Brand',
        name: business.name,
      },
      offers: {
        '@type': 'Offer',
        price: product.price,
        priceCurrency: product.currency,
        availability: product.isAvailable ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        seller: {
          '@type': 'Organization',
          name: business.name,
        },
      },
      aggregateRating: product.stats.reviewCount > 0 ? {
        '@type': 'AggregateRating',
        ratingValue: product.stats.rating,
        reviewCount: product.stats.reviewCount,
      } : undefined,
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ProductPageLayout
          product={serializedProduct}
          business={serializedBusiness}
          theme={serializedTheme}
        />
      </>
    );
  } catch (error) {
    console.error('Error loading product page:', error);
    notFound();
  }
}
