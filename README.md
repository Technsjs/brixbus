# 🏪 Briconnix Store Websites

Beautiful, customizable store websites for businesses to showcase their products and services.

## 🚀 Features

- ✅ **Dynamic Store Pages** - Each business gets `/store/{slug}`
- ✅ **Full Theme Customization** - Colors, fonts, layouts
- ✅ **Product/Service Listings** - Beautiful display grids
- ✅ **Multiple CTA Options** - WhatsApp, Call, Directions, etc.
- ✅ **SEO Optimized** - Meta tags, Open Graph, structured data
- ✅ **Mobile Responsive** - Perfect on all devices
- ✅ **Fast Loading** - Server-side rendering
- ✅ **Analytics Tracking** - Track views, clicks, conversions
- ✅ **Social Sharing** - Easy to share on social media

## 🛠 Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Firebase** - Database and analytics
- **Framer Motion** - Animations

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🔧 Environment Setup

This project is pre-configured with Firebase. Make sure your Firestore has the following collections:

- `businesses` - Business profiles with slug field
- `storeThemes` - Store customization themes
- `products` - Business products
- `services` - Business services
- `storeAnalytics` - Analytics tracking

## 📁 Project Structure

```
bweb/
├── app/
│   ├── store/[slug]/       # Dynamic store pages
│   │   ├── page.tsx        # Main store page
│   │   ├── loading.tsx     # Loading state
│   │   └── not-found.tsx   # 404 page
│   ├── sitemap.ts          # SEO sitemap
│   └── robots.ts           # Robots.txt
├── components/
│   └── store/              # Store components
│       ├── StoreLayout.tsx
│       ├── StoreHeader.tsx
│       ├── HeroSection.tsx
│       ├── ProductGrid.tsx
│       ├── ServicesList.tsx
│       ├── AboutSection.tsx
│       ├── ContactSection.tsx
│       └── StoreFooter.tsx
├── lib/
│   ├── firebase.ts         # Firebase config
│   ├── business.ts         # Data fetching
│   ├── analytics.ts        # Analytics tracking
│   ├── types.ts            # TypeScript types
│   └── utils.ts            # Helper functions
└── public/                 # Static assets
```

## 🎨 Store URL Format

- **Default**: `https://briconnix.com/store/{slug}`
- **Custom Domain**: `https://customdomain.com` (for premium businesses)

## 📊 How It Works

1. **Customer visits** `briconnix.com/store/my-coffee-shop`
2. **Next.js fetches** business data, products, theme from Firebase
3. **Server-side renders** the customized store page
4. **Customer interacts** - views products, clicks WhatsApp, etc.
5. **Analytics tracked** - page views, clicks, conversions

## 🔍 SEO Features

- Server-side rendering for fast loading
- Dynamic meta tags (Open Graph, Twitter Cards)
- JSON-LD structured data for rich snippets
- Automatic sitemap generation
- Mobile-responsive design

## 📱 Mobile First

All pages are designed mobile-first and work perfectly on:

- 📱 Mobile phones
- 📲 Tablets
- 💻 Desktops
- 🖥️ Large screens

## 🎯 Key Pages

### Store Page (`/store/[slug]`)

- Dynamic routing based on business slug
- Fetches business data, products, services
- Applies custom theme
- Tracks analytics

## 🔗 Integration with Swift App

Business owners customize their store in the Briconnix Swift app:

1. Navigate to "My Store" section
2. Choose theme and colors
3. Customize layout and sections
4. Preview changes
5. Publish and share

## 📈 Analytics

Tracks:

- Page views
- Unique visitors
- Product clicks
- CTA clicks (WhatsApp, Call, etc.)
- Conversion events

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Manual Deployment

```bash
# Build
npm run build

# Start
npm start
```

## 🔒 Security

- Read-only access for visitors
- All writes go through Swift app
- Firebase security rules enforced
- No sensitive data exposed

## 📝 License

© 2025 Briconnix. All rights reserved.

## 🆘 Support

For issues or questions, contact the Briconnix team.

---

**Made with ❤️ for businesses on Briconnix**
