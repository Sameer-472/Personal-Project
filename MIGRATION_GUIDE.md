# WordPress to Next.js Migration Guide

## Overview

This document covers what changed from the WordPress/Elementor site to the new Next.js application, and how to manage the transition.

## Key Changes

### Before (WordPress/Elementor)
- Page builder UI with visual editing
- Dynamic PHP backend processing
- Database dependency
- Heavy CSS from Elementor (60+ KB)
- Slower page load times
- Limited version control

### After (Next.js)
- Code-based component architecture
- Static site generation with client-side hydration
- Content stored in constants (easy to version control)
- Optimized CSS via Tailwind (20 KB)
- Fast page loads with Core Web Vitals optimization
- Full git version control and CI/CD ready
- Deployment to Vercel (CDN, auto-scaling, zero maintenance)

## Content Migration

### All Content Preserved

The following has been extracted and migrated:

✅ **Company Information**
- Site title and description
- Contact phone, email, address
- Social media links
- Schema.org business information

✅ **Navigation**
- Menu structure
- All internal links
- Mobile responsive menu

✅ **Service Offerings**
- 10 service cards with descriptions
- Service page links
- Icon graphics

✅ **Statistics**
- Years of experience (10+)
- Projects completed (10,000+)
- Client satisfaction (100%)

✅ **Features & Benefits**
- 4 benefit sections
- Feature lists
- Call-to-action buttons

✅ **Testimonials**
- 3 client testimonials
- Client names and roles
- 5-star ratings

✅ **Contact Information**
- Phone number (clickable tel: links)
- Email (clickable mailto: links)
- Full address with postal code

✅ **Forms**
- Contact form with validation
- Formspree integration (external service)
- Email notification setup

## Next Steps: Before Going Live

### 1. Setup Formspree (Contact Form)

The contact form is currently configured to use a placeholder Formspree ID. You need to set up a real form:

1. Go to [formspree.io](https://formspree.io) and sign up
2. Create a new form and get your form ID (looks like: `f/xAbCdEfGh`)
3. In `/components/ContactForm.tsx`, line 46, replace the placeholder:
   ```typescript
   // BEFORE:
   const response = await fetch('https://formspree.io/f/xdokpvye', {

   // AFTER:
   const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
   ```
4. Test by submitting the form and checking Formspree dashboard for submissions

### 2. Add Custom Domain

When deploying to Vercel:

1. Buy domain from registrar (GoDaddy, Namecheap, etc.)
2. In Vercel Dashboard:
   - Go to Project Settings > Domains
   - Add your domain (e.g., digitalestimating.com)
   - Vercel provides DNS nameserver instructions
3. Update domain registrar nameservers to point to Vercel

### 3. Add Images and Media

1. Download all images from WordPress site
2. Optimize images (use [tinypng.com](https://tinypng.com))
3. Place in `/public/images/` directory
4. Update references in `/lib/constants.ts`

For example, if adding project images:
```typescript
// /lib/constants.ts
export const PROJECTS = [
  {
    title: 'Project Name',
    image: '/images/project-1.jpg', // Add image reference
  },
]
```

### 4. Setup Google Analytics

To track visitor behavior:

1. Get your Google Analytics ID from Google Analytics 4 (GA4)
2. Install Google Analytics script in `/app/layout.tsx`:
   ```typescript
   import Script from 'next/script'

   // Add inside <head>:
   <Script
     src="https://www.googletagmanager.com/gtag/js?id=G_YOUR_ID"
     strategy="afterInteractive"
   />
   <Script id="google-analytics" strategy="afterInteractive">
     {`window.dataLayer = window.dataLayer || []; ...`}
   </Script>
   ```

### 5. Setup Email Notifications

For receiving contact form submissions via email:

1. **Option A: Formspree Email Forwarding (Recommended)**
   - In Formspree dashboard, add your email as forwarding address
   - Receive submissions directly to your inbox
   - No additional setup needed

2. **Option B: Custom Email Service**
   - Use SendGrid, Mailgun, or AWS SES
   - Update contact form API calls
   - More flexible but requires backend setup

### 6. SSL Certificate

When deploying to Vercel:
- ✅ SSL is automatic (free, provided by Vercel)
- ✅ HTTPS enabled by default
- No action needed from you

### 7. Backup Old Site

Before going live:

1. Keep WordPress site online for 1-2 weeks
2. Setup 301 redirects from WordPress to new site
3. Monitor error logs in Vercel dashboard
4. Once traffic stable, decommission old site

## DNS Changes (Day of Launch)

### Recommended Timeline

**Week Before:**
- Setup Vercel project
- Configure domain in Vercel
- Test all features (forms, links, etc.)
- Get DNS nameserver info from Vercel

**Day Of:**
1. Log into domain registrar (GoDaddy, etc.)
2. Update nameservers to Vercel's nameservers
3. Wait 24 hours for DNS propagation
4. Verify new site is live: `nslookup digitalestimating.com`

### Monitoring After DNS Change

Check these things:

```bash
# Check DNS propagation
nslookup digitalestimating.com

# Test SSL
curl -I https://digitalestimating.com

# Check site is serving
curl https://digitalestimating.com | head -20
```

## Customization Guide

### Change Colors

Edit `/app/globals.css`:
```css
:root {
  --background: #ffffff;
  --foreground: #000000;
}
```

Update Tailwind classes in components:
```tsx
// OLD: className="bg-blue-900"
// NEW: className="bg-your-color"
```

### Change Content

Edit `/lib/constants.ts`:
```typescript
export const SITE_METADATA = {
  title: 'Your New Title',
  description: 'Your new description',
}

export const SERVICES = [
  { title: 'Service 1', ... },
]
```

### Add New Sections

1. Create component in `/components/NewSection.tsx`
2. Import in `/app/page.tsx`
3. Add to page layout

Example:
```typescript
// /app/page.tsx
import NewSection from '@/components/NewSection'

export default function Home() {
  return (
    <main>
      {/* ... other sections ... */}
      <NewSection />
    </main>
  )
}
```

### Modify Navigation Menu

Edit `NAV_ITEMS` in `/lib/constants.ts`:
```typescript
export const NAV_ITEMS = [
  { label: 'New Link', href: '#new-link' },
]
```

## Performance Optimization

The site is already optimized, but you can improve further:

### Image Optimization
- Use Next.js Image component for automatic optimization
- Resize images to appropriate dimensions before upload
- Use modern formats (WebP, AVIF)

### Caching Strategy
- Static pages cached at edge (Vercel CDN)
- 3600 seconds for API responses
- Configure in `revalidateTag` calls

### Monitoring Performance
- Vercel Analytics (built-in, no setup)
- Google PageSpeed Insights
- WebPageTest.org for detailed analysis

## Troubleshooting

### Form Submissions Not Working
1. Check Formspree form ID in ContactForm.tsx
2. Verify Formspree account is active
3. Test form at [formspree.io/forms](https://formspree.io/forms)

### Slow Page Load
1. Check image sizes (use DevTools)
2. Review Core Web Vitals in Google Search Console
3. Profile with Chrome DevTools Performance tab

### SEO Not Improving
1. Verify sitemap: `digitalestimating.com/sitemap.xml`
2. Submit to Google Search Console
3. Check robots.txt: `digitalestimating.com/robots.txt`
4. Wait 2-4 weeks for indexing

### Videos Not Playing
1. Check video URL in HERO_SECTION constants
2. Verify video format (MP4 is most compatible)
3. Test with different browsers

## Deployment Checklist

Before going live, verify:

- [ ] Formspree form ID updated
- [ ] All images uploaded to `/public/images/`
- [ ] Content in `/lib/constants.ts` is correct
- [ ] Contact email address is correct
- [ ] Phone number is clickable (tel: link)
- [ ] Google Analytics setup (if using)
- [ ] Domain pointing to Vercel nameservers
- [ ] SSL certificate working (https://)
- [ ] Contact form tested and working
- [ ] Mobile responsiveness verified
- [ ] All links working (internal and external)
- [ ] Sitemap generates correctly
- [ ] robots.txt configured properly
- [ ] Social media links correct

## Post-Launch Monitoring

After going live, monitor:

1. **Performance**: Vercel Analytics dashboard
2. **Errors**: Vercel Logs and error tracking
3. **Form Submissions**: Formspree dashboard
4. **Search Traffic**: Google Search Console
5. **User Behavior**: Google Analytics 4

## Support Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Vercel Platform**: https://vercel.com/docs
- **Formspree**: https://formspree.io/help
- **shadcn/ui**: https://ui.shadcn.com

## Questions?

Review the main README.md for additional information about:
- Project structure
- Component architecture
- Styling system
- Development workflow
