# 🚀 Deployment Guide

## Quick Start

1. **Install dependencies**

   ```bash
   cd /Users/apple/Documents/swiftproject/briconnix_business/bweb
   npm install
   ```

2. **Test locally**

   ```bash
   npm run dev
   ```

   Open http://localhost:3000/store/{your-business-slug}

3. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## Deployment Options

### Option 1: Vercel (Recommended) ⭐

1. **Install Vercel CLI**

   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**

   ```bash
   vercel login
   ```

3. **Deploy**

   ```bash
   vercel --prod
   ```

4. **Configure Domain**
   - Go to Vercel dashboard
   - Add custom domain: `briconnix.com`
   - Update DNS records

### Option 2: Firebase Hosting

1. **Install Firebase CLI**

   ```bash
   npm install -g firebase-tools
   ```

2. **Login**

   ```bash
   firebase login
   ```

3. **Build**

   ```bash
   npm run build
   ```

4. **Deploy**
   ```bash
   firebase deploy --only hosting
   ```

### Option 3: Netlify

1. **Install Netlify CLI**

   ```bash
   npm install -g netlify-cli
   ```

2. **Build**

   ```bash
   npm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

## ✅ Pre-Deployment Checklist

- [ ] Run `npm install`
- [ ] Test locally with `npm run dev`
- [ ] Build successfully with `npm run build`
- [ ] Check Firebase connection
- [ ] Verify at least one business has a slug
- [ ] Test store URL: `/store/{slug}`
- [ ] Check mobile responsiveness
- [ ] Verify SEO meta tags
- [ ] Test analytics tracking

## 🔍 Testing Store URLs

Before deployment, test with existing businesses:

```bash
# Example URLs to test
http://localhost:3000/store/corner-cafe
http://localhost:3000/store/tech-hub
http://localhost:3000/store/green-grocer
```

## 🌐 DNS Configuration

After deployment, configure your domain:

1. **A Record**

   ```
   Type: A
   Host: @
   Value: [Your hosting IP]
   ```

2. **CNAME Record (for www)**

   ```
   Type: CNAME
   Host: www
   Value: briconnix.com
   ```

3. **For Vercel**
   ```
   Type: CNAME
   Host: @
   Value: cname.vercel-dns.com
   ```

## 📊 Performance Optimization

1. **Enable Caching**

   - Static assets cached for 1 year
   - Store pages revalidated every hour

2. **Image Optimization**

   - Next.js Image component auto-optimizes
   - WebP format for modern browsers

3. **Code Splitting**
   - Automatic with Next.js App Router
   - Each route loads only what it needs

## 🔒 Security

1. **Firestore Rules**

   - Ensure read access is public for stores
   - Write access restricted to authenticated users

2. **HTTPS**
   - All deployments must use HTTPS
   - Vercel/Netlify provide this automatically

## 📈 Monitoring

After deployment:

1. **Check Analytics**

   - Firestore `storeAnalytics` collection
   - Verify page views are being tracked

2. **Monitor Performance**

   - Vercel Analytics dashboard
   - Google PageSpeed Insights

3. **Check Errors**
   - Vercel/Netlify logs
   - Browser console

## 🆘 Troubleshooting

### Store Not Found (404)

- Check if business has `slug` field in Firestore
- Verify business `isActive` is `true`
- Check Firebase connection

### Theme Not Applying

- Check if `storeThemes` collection exists
- Verify `isPublished` is `true`
- Check console for errors

### Images Not Loading

- Verify image URLs are accessible
- Check CORS settings
- Use Next.js Image component

### Analytics Not Working

- Check Firebase connection
- Verify Firestore write permissions
- Check browser console for errors

## 📝 Post-Deployment

1. **Test Production URL**

   ```
   https://briconnix.com/store/{slug}
   ```

2. **Share Store Links**

   - Business owners can share their stores
   - Test social media previews

3. **Monitor Analytics**
   - Track page views
   - Monitor CTA clicks
   - Check conversion rates

## 🎉 Success Metrics

After deployment, monitor:

- ✅ Store pages loading < 2 seconds
- ✅ Mobile Lighthouse score > 90
- ✅ SEO score > 95
- ✅ Zero console errors
- ✅ Analytics tracking working
- ✅ All CTAs functional

---

**Ready to deploy? Run `npm install` and let's go! 🚀**
