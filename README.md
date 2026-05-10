# Digital Estimating - Next.js Application

A modern, fully responsive Next.js 16 application for construction estimating services, migrated from WordPress/Elementor. This project showcases best practices in React, TypeScript, and modern web development.

## Project Overview

**Digital Estimating** is a professional construction estimating service website built with:
- **Framework:** Next.js 16 with App Router
- **Styling:** Tailwind CSS + shadcn/ui components
- **Animations:** Framer Motion
- **Forms:** Formspree for external submission handling
- **Deployment:** Vercel (optimized for Next.js)

## Features

### ✨ Core Sections

- **Header & Navigation** - Sticky header with mobile-responsive hamburger menu
- **Hero Section** - Full-screen video background with CTA buttons and smooth scroll animations
- **About Section** - Company introduction with animated statistics counters
- **Services Carousel** - 10 service offerings with Swiper carousel (responsive: 1/2/3 items per view)
- **Benefits Sections** - 4 feature blocks showcasing key benefits with alternating layouts
- **Testimonials** - Client reviews with star ratings
- **Contact Form** - Form validation with Formspree integration for submissions
- **Footer** - Complete footer with links, contact info, and social media

### 🎯 Technical Highlights

- **Performance:** Optimized builds with Turbopack, automatic code splitting, image optimization
- **Accessibility:** Semantic HTML, ARIA labels, screen reader support (sr-only text)
- **SEO:** 
  - Dynamic metadata with Open Graph and Twitter Card tags
  - Schema.org JSON-LD structured data
  - Auto-generated sitemap and robots.txt
  - RSS feed support
- **Responsiveness:** Mobile-first design with Tailwind breakpoints (sm, md, lg)
- **Animations:** Scroll-triggered animations with framer-motion and react-intersection-observer
- **Type Safety:** Full TypeScript support with zero type errors

## Project Structure

```
/app
  /layout.tsx           # Root layout with metadata and schema
  /page.tsx             # Home page composition
  /sitemap.ts           # Dynamic sitemap generation
  /feed.xml/route.ts    # RSS feed endpoint
  /globals.css          # Tailwind configuration and CSS variables

/components
  /Header.tsx           # Navigation header with mobile menu
  /Hero.tsx             # Video background hero section
  /About.tsx            # Company info with stats counters
  /Services.tsx         # Service carousel with Swiper
  /Benefits.tsx         # Benefit feature sections
  /Testimonials.tsx     # Client testimonials
  /ContactForm.tsx      # Contact form with Formspree
  /Footer.tsx           # Footer with links and social

/lib
  /constants.ts         # All content data (easy to update)
  /utils.ts            # Helper utilities

/public
  /robots.txt          # SEO robots file
  # Add images and videos here
```

## Installation & Setup

### Prerequisites
- Node.js 18+ and pnpm (or npm/yarn)
- Modern browser with JavaScript enabled

### Quick Start

1. **Clone and install:**
   ```bash
   git clone <repo-url>
   cd project-directory
   pnpm install
   ```

2. **Run development server:**
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

3. **Build for production:**
   ```bash
   pnpm build
   pnpm start
   ```

## Configuration

### Update Content

All site content is stored in `/lib/constants.ts`:
- `SITE_METADATA` - Title, description, social info
- `CONTACT_INFO` - Phone, email, address
- `SERVICES` - 10 service offerings
- `ABOUT_SECTION` - Company info and stats
- `BENEFITS` - Feature sections
- `TESTIMONIALS` - Client reviews
- `FOOTER_LINKS` - Navigation and company links

Edit constants.ts to update content without touching components.

### Formspree Setup

Contact form uses Formspree for external form handling (no backend needed):

1. Visit [formspree.io](https://formspree.io)
2. Create an account and form
3. Replace `xdokpvye` in `/components/ContactForm.tsx` with your form ID:
   ```tsx
   const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
   ```

### Add Images

1. Place images in `/public/images/`
2. Reference in constants or components:
   ```tsx
   <img src="/images/logo.png" alt="Description" />
   ```
3. For optimization, use Next.js Image component:
   ```tsx
   import Image from 'next/image'
   <Image src="/images/logo.png" alt="Logo" width={100} height={100} />
   ```

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Import project to [vercel.com](https://vercel.com)
3. Vercel auto-configures Next.js
4. Set environment variables in Settings
5. Deploy with one click

### Environment Variables

No required environment variables for basic setup. Formspree works client-side.

## Performance Optimizations

- ✅ Automatic code splitting per route
- ✅ Image optimization with Next.js Image component
- ✅ CSS purging (only used styles shipped)
- ✅ Video lazy loading
- ✅ Intersection observer for animations (only trigger when visible)
- ✅ Turbopack for fast builds
- ✅ Static export-ready (if needed in future)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## SEO & Analytics

### Built-in SEO

- ✅ Sitemap: `/sitemap.xml`
- ✅ Robots: `/robots.txt`
- ✅ RSS Feed: `/feed.xml`
- ✅ Schema.org markup (LocalBusiness)
- ✅ Open Graph tags
- ✅ Twitter Card meta tags
- ✅ Mobile-friendly design
- ✅ Semantic HTML structure

### Add Google Analytics

Update layout.tsx to include your Google Analytics ID:
```tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID"
  strategy="afterInteractive"
/>
```

## Styling System

### Color Scheme
- **Primary:** Blue (#1e3a8a) - Professional and trustworthy
- **Secondary:** Gray (#6b7280) - Supporting text
- **Accent:** White on dark backgrounds

### Typography
- **Font:** Geist (clean, modern, optimized)
- **Headings:** Bold weights (700/800)
- **Body:** Regular weight (400)

### Tailwind Classes Used
- Flexbox for layouts
- Grid for multi-column sections
- Responsive prefixes (sm:, md:, lg:)
- Semantic utilities (items-center, justify-between, etc.)

## Dependencies

### Core
- `next` - Framework
- `react` - UI library
- `typescript` - Type safety

### Styling
- `tailwindcss` - Utility CSS
- `@tailwindcss/forms` - Form styling

### Components & UI
- `lucide-react` - Icons
- `@radix-ui/*` - Accessible components

### Animations
- `framer-motion` - Smooth animations
- `react-intersection-observer` - Scroll detection

### Carousel
- `swiper` - Responsive carousel

## Common Tasks

### Add a New Section

1. Create component in `/components/NewSection.tsx`
2. Add content to `/lib/constants.ts`
3. Import and use in `/app/page.tsx`

Example:
```tsx
// components/NewSection.tsx
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function NewSection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      className="py-16 bg-white"
    >
      {/* Content */}
    </motion.section>
  )
}
```

### Modify Colors

Update colors in components or create CSS variables in `/app/globals.css`:
```css
:root {
  --color-primary: #your-color;
}
```

### Update Navigation

Edit `NAV_ITEMS` in `/lib/constants.ts`:
```ts
export const NAV_ITEMS = [
  { label: 'Your Link', href: '#your-link' },
]
```

## Troubleshooting

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .next
pnpm build
```

### TypeScript Errors

```bash
# Check for type errors
pnpm tsc --noEmit
```

### Development Server Issues

```bash
# Restart dev server
pnpm dev --reset
```

## Future Enhancements

- [ ] Add blog functionality with MDX
- [ ] Implement client portal for estimate tracking
- [ ] Add payment integration (Stripe)
- [ ] Multi-language support (i18n)
- [ ] Dark mode toggle
- [ ] Advanced analytics dashboard
- [ ] Email newsletter signup
- [ ] Live chat integration

## Support & Questions

For issues or questions:
1. Check documentation above
2. Review component comments
3. Check Next.js docs: [nextjs.org](https://nextjs.org)
4. Review Tailwind docs: [tailwindcss.com](https://tailwindcss.com)

## License

© 2024 Digital Estimating. All rights reserved.

---

**Last Updated:** May 2026  
**Next.js Version:** 16.2.4  
**Node Requirement:** 18+
