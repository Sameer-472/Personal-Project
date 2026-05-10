# Deployment Guide

## Quick Start: Deploy to Vercel (Recommended)

The easiest way to deploy this Next.js app is to the Vercel Platform.

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Next.js migration"
git remote add origin https://github.com/YOUR_USERNAME/repository-name.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Vercel auto-detects Next.js configuration
5. Click "Deploy"

**That's it!** Your site is live at a Vercel URL.

### Step 3: Configure Custom Domain

1. In Vercel dashboard, go to Project Settings → Domains
2. Enter your domain name (e.g., `digitalestimating.com`)
3. Follow the DNS configuration instructions
4. Point your domain registrar's nameservers to Vercel's

## Environment Variables (If Needed)

For this project, no environment variables are required by default. However, if you add integrations:

1. In Vercel dashboard: Settings → Environment Variables
2. Add your variables (e.g., `FORMSPREE_ID=...`)
3. Redeploy to apply changes

## Monitoring & Maintenance

### Access Logs
```bash
# View real-time logs in Vercel dashboard
# Settings → Logs
```

### Performance Monitoring
- **Vercel Analytics**: Auto-enabled, shows Core Web Vitals
- **Real-time Monitoring**: View under Analytics tab
- **Error Tracking**: Check Logs for issues

### Making Updates

After deployment, push code changes:

```bash
# Make changes locally
git add .
git commit -m "Update content"
git push origin main
```

Vercel automatically redeploys on push to main branch.

## Alternative Deployment Options

### Self-Hosted (Linux/Mac)

```bash
# Install dependencies
pnpm install

# Build production bundle
pnpm build

# Start production server
pnpm start
```

Server runs on `http://localhost:3000` (requires Node.js 18+)

### Docker Deployment

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN pnpm install
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

### AWS, Heroku, DigitalOcean, etc.

Most platforms support Next.js. Follow their documentation for Node.js deployment.

## Vercel Specific Features

### Automatic HTTPS
- SSL certificate automatically provisioned
- Auto-renews before expiration
- No manual action needed

### CDN & Edge Caching
- Automatic CDN distribution worldwide
- Static pages cached at edge
- 3600-second cache for dynamic content

### Analytics
- Core Web Vitals tracking
- Performance monitoring
- Visitor analytics

### Rollbacks
- Vercel keeps deployment history
- Easy rollback to previous version if needed
- Done from Deployments tab in dashboard

## Troubleshooting Deployment

### Build Fails
1. Check build logs in Vercel dashboard
2. Verify all dependencies are in package.json
3. Ensure no TypeScript errors: `pnpm tsc --noEmit`

### Site Shows Old Content
1. Purge Vercel cache: Settings → Deployments → ... → Purge Cache
2. Wait 60 seconds for cache invalidation
3. Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

### Custom Domain Not Working
1. Verify DNS nameservers updated (takes up to 48 hours)
2. Check domain DNS records in Vercel dashboard
3. Use `nslookup domain.com` to verify DNS propagation

### Form Submissions Not Working
1. Check Formspree form ID in ContactForm.tsx
2. Verify email address in Formspree dashboard
3. Test at [formspree.io/forms](https://formspree.io/forms)

## Performance Tips

### Optimize Images
- Compress before uploading
- Use modern formats (WebP)
- Set appropriate dimensions

### Enable Caching Headers
Already configured in Next.js, but ensure:
- Static files cached long-term
- API responses cached appropriately
- No-cache for dynamic content

### Monitor Core Web Vitals
1. Check Vercel Analytics dashboard
2. Review Google PageSpeed Insights
3. Test with WebPageTest.org

## Security

### HTTPS/SSL
- ✅ Automatic with Vercel
- ✅ Auto-renewal
- ✅ No configuration needed

### DDoS Protection
- ✅ Vercel provides built-in protection
- ✅ Under Vercel's network

### Environment Variables
- Keep secrets (API keys) in Vercel environment variables
- Never commit .env files to git
- Use GitHub secrets for CI/CD

### Headers & Security
Add security headers in `next.config.mjs` if needed:
```javascript
headers: async () => [
  {
    source: '/:path*',
    headers: [
      {
        key: 'X-Content-Type-Options',
        value: 'nosniff'
      },
    ],
  },
],
```

## Scaling

### Free Tier
- ✅ Unlimited deployments
- ✅ Unlimited bandwidth
- ✅ Auto-scaling
- Perfect for most sites

### Paid Plans (if needed)
- Analytics Pro
- Team collaboration
- Advanced features
- See pricing at vercel.com/pricing

## Continuous Deployment (CI/CD)

### Current Setup
- Automatic deployment on push to main
- Automatic preview deployments for pull requests
- Automatic rollback on errors

### Customize in vercel.json
```json
{
  "buildCommand": "pnpm build",
  "outputDirectory": ".next",
  "env": ["DATABASE_URL"]
}
```

## Backup & Disaster Recovery

### Source Code
- Keep GitHub repository backed up
- GitHub includes backup copies
- Regular local clones recommended

### Database/Content
- All content in `/lib/constants.ts` is version-controlled
- Git history provides complete backup
- Can restore from any commit

### Static Files
- `/public/images` files in git
- Backed up in repository
- Versioned with code

## DNS Configuration Example

### GoDaddy Nameservers
1. Log into GoDaddy account
2. Go to Domains → Your Domain
3. Set Nameservers to Vercel's provided nameservers
4. Wait 24 hours for propagation

### CloudFlare DNS
1. Point CloudFlare nameservers at Vercel
2. Or create A record pointing to Vercel IP
3. Disable CloudFlare proxying if using Vercel's SSL

## Post-Deployment Checklist

- [ ] Site loads at custom domain (https://)
- [ ] Forms submit successfully
- [ ] All links working
- [ ] Images loading properly
- [ ] Mobile responsive
- [ ] Google Analytics tracking (if configured)
- [ ] SSL certificate valid
- [ ] No console errors (check DevTools)
- [ ] Sitemap accessible (`/sitemap.xml`)
- [ ] robots.txt accessible (`/robots.txt`)

## Support

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Support**: support@vercel.com
- **GitHub Issues**: For code-related questions

---

**Deployed successfully?** Great! Your site is live. Share the URL and start promoting!
