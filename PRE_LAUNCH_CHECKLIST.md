# Pre-Launch Checklist

Complete this checklist before deploying to production.

## Development & Testing

### Code Quality
- [ ] No TypeScript errors: `pnpm tsc --noEmit`
- [ ] No console warnings
- [ ] All imports are correct
- [ ] No unused variables or imports
- [ ] Code follows project conventions

### Build Verification
- [ ] Build succeeds: `pnpm build`
- [ ] Production build is optimized (<300 KB JS)
- [ ] No build warnings
- [ ] All routes generate correctly
- [ ] Sitemap and robots.txt generate

### Functionality Testing
- [ ] Hero section loads with video
- [ ] All navigation links work
- [ ] Services carousel displays all 10 items
- [ ] Services carousel controls work (arrows, pagination)
- [ ] Stats counters animate on scroll
- [ ] Contact form validates correctly
- [ ] Contact form submits successfully
- [ ] Success/error messages appear after form submit
- [ ] All internal links navigate correctly
- [ ] All external links open in new tab

### Mobile Testing
- [ ] Mobile menu opens/closes
- [ ] All sections stack properly on mobile
- [ ] Touch targets are 44px minimum
- [ ] Images scale correctly
- [ ] Text is readable (16px+ minimum)
- [ ] Forms are touch-friendly
- [ ] Carousel works on mobile
- [ ] Videos play on mobile

### Browser Compatibility
- [ ] Works in Chrome (latest 2 versions)
- [ ] Works in Firefox (latest 2 versions)
- [ ] Works in Safari (latest 2 versions)
- [ ] Works in Edge (latest 2 versions)
- [ ] Mobile Chrome works
- [ ] Mobile Safari works
- [ ] No console errors in DevTools

### Performance
- [ ] Lighthouse score: 90+ (Performance)
- [ ] Lighthouse score: 90+ (Accessibility)
- [ ] Lighthouse score: 90+ (SEO)
- [ ] Core Web Vitals: All green
  - [ ] LCP (Largest Contentful Paint): <2.5s
  - [ ] FID (First Input Delay): <100ms
  - [ ] CLS (Cumulative Layout Shift): <0.1
- [ ] No layout shifts during scroll
- [ ] Animations are smooth (60 FPS)

### Accessibility
- [ ] Keyboard navigation works (Tab through site)
- [ ] Skip to content link works
- [ ] Images have alt text
- [ ] Color contrast passes WCAG AA
- [ ] Form labels are associated with inputs
- [ ] No keyboard traps
- [ ] Screen readers can navigate
- [ ] Focus indicators visible

### SEO Verification
- [ ] Meta title is set: "Construction Estimating Services..."
- [ ] Meta description is set
- [ ] Open Graph tags are present
- [ ] Twitter Card tags are present
- [ ] Sitemap accessible: `/sitemap.xml`
- [ ] Robots.txt accessible: `/robots.txt`
- [ ] Schema.org markup is valid
- [ ] Canonical URL is set
- [ ] No broken internal links
- [ ] No broken external links

## Content Verification

### Copy & Content
- [ ] All company name references updated
- [ ] Phone number is correct: (281) 899-0989
- [ ] Email address is correct: Info@digitalestimating.com
- [ ] Address is correct: 2203 Tierwester St. Houston, TX 77004
- [ ] All service descriptions are accurate
- [ ] Statistics are correct (10+, 10,000+, 100%)
- [ ] Testimonials are authentic
- [ ] No placeholder text remains
- [ ] No lorem ipsum text remains
- [ ] All CTAs have correct links

### Images & Media
- [ ] Hero video loads properly
- [ ] Hero video plays on mute
- [ ] All images are optimized
- [ ] No broken image links
- [ ] Images load quickly (<1s)
- [ ] Video has fallback for unsupported browsers

### Forms
- [ ] Contact form has all required fields
- [ ] Form validation works correctly
- [ ] Form error messages are helpful
- [ ] Success message appears after submit
- [ ] Form data is sent to correct email
- [ ] Required field indicators are clear

## Configuration

### Formspree Setup
- [ ] Formspree account created
- [ ] Form ID obtained from Formspree
- [ ] Form ID updated in ContactForm.tsx
- [ ] Email notifications enabled in Formspree
- [ ] Test form submission sent and received
- [ ] Email forwarding configured

### Analytics
- [ ] Google Analytics ID obtained (if using)
- [ ] Google Analytics code added to layout.tsx
- [ ] Analytics script loads without errors
- [ ] Tracking fires on page load
- [ ] Goals/events configured (if needed)

### Domain & DNS
- [ ] Domain purchased
- [ ] Domain registered
- [ ] Domain management access obtained
- [ ] Domain renewal is configured

## Deployment Configuration

### Vercel Setup
- [ ] GitHub repository created
- [ ] Repository is public or accessible to Vercel
- [ ] Vercel account created
- [ ] Project imported into Vercel
- [ ] Build succeeds in Vercel preview
- [ ] Preview deployment is accessible
- [ ] Environment variables configured (if needed)
- [ ] Custom domain added in Vercel
- [ ] SSL certificate generated
- [ ] HTTPS redirect enabled

### Environment & Security
- [ ] No API keys in code
- [ ] No sensitive data in constants.ts
- [ ] .env.local is in .gitignore
- [ ] All secrets in Vercel environment variables
- [ ] Security headers configured
- [ ] CORS properly configured
- [ ] Input validation enabled (forms)
- [ ] Rate limiting configured (if needed)

## Final Checks

### Before Going Live
- [ ] Read MIGRATION_GUIDE.md
- [ ] Read DEPLOYMENT.md
- [ ] All documentation reviewed
- [ ] Team members informed of launch
- [ ] Marketing/communications ready
- [ ] Backup of old site taken
- [ ] Domain name ready
- [ ] All stakeholders approved

### Day of Launch
- [ ] Final test of production build
- [ ] DNS nameservers ready to update
- [ ] Monitoring dashboard prepared
- [ ] Error tracking configured
- [ ] Analytics dashboard ready
- [ ] Team on standby for issues

### Go Live
- [ ] Update DNS nameservers to Vercel
- [ ] Monitor for DNS propagation (24 hours)
- [ ] Verify site loads at custom domain
- [ ] Verify HTTPS/SSL working
- [ ] Test contact form one final time
- [ ] Verify Google can access site
- [ ] Monitor Vercel analytics
- [ ] Check for any error logs

### Post-Launch (First 24 Hours)
- [ ] Monitor error logs for issues
- [ ] Check form submissions are received
- [ ] Monitor performance metrics
- [ ] Respond to any user feedback
- [ ] Fix any critical issues immediately
- [ ] Keep team informed

### Post-Launch (First Week)
- [ ] Google indexing in search console
- [ ] Monitor bounce rate
- [ ] Monitor form submission rate
- [ ] Monitor load times
- [ ] Check mobile performance
- [ ] Review analytics data
- [ ] Make any minor adjustments
- [ ] Plan next improvements

## Sign-Off

### Development Team
- [ ] Code review completed
- [ ] All tests passing
- [ ] Performance verified
- [ ] Ready for production

### QA Team
- [ ] All features tested
- [ ] All browsers tested
- [ ] Mobile testing complete
- [ ] Ready for production

### Business/Content Team
- [ ] All content accurate
- [ ] All information correct
- [ ] Contact forms working
- [ ] Ready for production

### Stakeholders
- [ ] Approved for launch
- [ ] DNS update authorized
- [ ] Timeline confirmed
- [ ] Budget confirmed

## Launch Summary

**Project:** Digital Estimating - WordPress to Next.js Migration  
**Framework:** Next.js 16.2.4  
**Deployment:** Vercel  
**Domain:** digitalestimating.com  

**Completion Date:** ____________  
**Launch Date:** ____________  
**Verified By:** ____________  

---

**All items checked? ✅ Ready to launch!**

For questions, see:
- README.md - Project overview
- MIGRATION_GUIDE.md - WordPress migration details
- DEPLOYMENT.md - Hosting instructions
