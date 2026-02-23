# 2nd Brain Deployment Guide

## Prerequisites

- Git repository (GitHub, GitLab, etc.)
- Vercel account (free tier available)
- Node.js 18+ installed locally

## Deployment Options

### Option 1: Vercel (Recommended)

#### Step 1: Push to GitHub

```bash
cd /path/to/2nd-brain
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/2nd-brain.git
git push -u origin main
```

#### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project settings:
   - **Framework Preset:** Next.js
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
   - **Install Command:** `npm install`
5. Click "Deploy"

Vercel will:
- Install dependencies
- Build the project
- Deploy to edge network
- Provide a URL like `https://2nd-brain.vercel.app`

#### Step 3: Configure Custom Domain (Optional)

1. In Vercel project, go to "Settings" → "Domains"
2. Add your domain (e.g., `brain.yourdomain.com`)
3. Update DNS records as shown by Vercel
4. Wait for SSL certificate (automatic)

### Option 2: Netlify

#### Step 1: Build Locally

```bash
npm run build
```

#### Step 2: Deploy

1. Go to [netlify.com](https://netlify.com) and sign up
2. Drag and drop the `.next` folder OR
3. Connect to Git repository for auto-deploys

### Option 3: Node.js Server

#### Step 1: Build

```bash
npm run build
```

#### Step 2: Run Production Server

```bash
npm start
```

Access at `http://localhost:3000`

#### Step 3: Deploy to VPS

```bash
# Upload to VPS
scp -r . user@your-server:/var/www/2nd-brain

# On VPS
cd /var/www/2nd-brain
npm install --production
npm run build
npm start

# Use PM2 for process management
pm2 start npm --name "2nd-brain" -- start
```

## Post-Deployment Checklist

- [ ] App loads successfully at deployed URL
- [ ] Create a test document
- [ ] Refresh page - document still exists (LocalStorage works)
- [ ] Test all modal close methods (X, outside click, Escape)
- [ ] Test archive/unarchive flow
- [ ] Test keyboard shortcuts (? key)
- [ ] Test rich text editor formatting
- [ ] Test import/export
- [ ] Test on mobile device
- [ ] Check dark mode works

## Environment Variables

No environment variables required! The app uses LocalStorage for data persistence.

## Troubleshooting

### Build Fails on Vercel

**Error:** `Module not found`
**Solution:** Check `package.json` dependencies are correct

**Error:** `TypeScript errors`
**Solution:** Run `npm run build` locally first to fix issues

### Data Not Persisting

**Cause:** LocalStorage may be cleared by:
- Browser settings
- Private browsing mode
- Browser clearing cache

**Solution:** Inform users about LocalStorage limitations. Consider cloud sync in future versions.

### Deployment Too Slow

**Cause:** Large bundle size
**Solution:** Next.js automatically optimizes. Check bundle size:
```bash
npm run build
# Check .next/static/ directory size
```

### 404 Errors

**Cause:** Incorrect base URL or routing
**Solution:**
- Check `next.config.js` (if exists)
- Ensure `basePath` is set correctly
- Verify trailing slashes in URLs

## Monitoring

### Vercel Analytics

1. Go to Vercel project dashboard
2. Check "Analytics" tab for:
   - Page views
   - Unique visitors
   - Web Vitals (LCP, FID, CLS)

### Error Tracking

Vercel automatically logs build errors. Check:
1. "Deployments" tab - Build logs
2. "Logs" tab - Runtime errors

## Performance Tips

### Already Optimized

- **Static Generation** - Next.js pre-renders pages
- **Code Splitting** - Automatic route-based splitting
- **Tree Shaking** - Unused code removed
- **Image Optimization** - Next Image component (not used yet, but available)

### Further Optimization

1. **Add service worker** - For offline support
2. **Implement caching** - For frequently accessed data
3. **Add analytics** - Track user behavior
4. **Use CDN** - Vercel does this automatically

## Backup Strategy

### User Data Backup

Since data is in LocalStorage:

**Manual backup:**
1. Open app in browser
2. Click "Export" button
3. Choose "JSON" format
4. Save backup file

**Regular reminders:**
- Add "Backup now" button
- Email backup to user weekly
- Cloud sync option (future)

### Application Backup

1. Git repository contains source code
2. Vercel provides deployment history
3. Rollback available: Vercel dashboard → "Deployments" → Click previous deployment → "Redeploy"

## Rollback Procedures

### Quick Rollback (Vercel)

1. Go to Vercel project
2. Click "Deployments"
3. Find the previous working deployment
4. Click "..." → "Promote to Production"

### Code Rollback

```bash
git log --oneline  # Find previous commit
git checkout <commit-hash>  # Checkout
git push origin main  # Push to trigger redeploy
```

## Scaling

### Current Capabilities

- **Users:** Unlimited (per-user data in LocalStorage)
- **Documents:** Limited by LocalStorage (~5MB = ~1000 docs)
- **Concurrent Users:** Vercel handles automatically

### When to Upgrade

**Free tier limits (Vercel):**
- 100GB bandwidth/month
- 6,000 minutes execution/month

**Signs you need upgrade:**
- Approaching bandwidth limit
- Slow load times
- Frequent 503 errors

**Upgrade options:**
- Vercel Pro ($20/month)
- Vercel Enterprise (custom)

## Security Considerations

### Already Implemented

- **XSS Protection** - React auto-escapes content
- **CSRF Protection** - Next.js built-in
- **Content Security Policy** - Can add via next.config.js

### Recommended

1. **Add CSP headers:**
```javascript
// next.config.js
const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-eval';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data:;
`;
```

2. **Rate limiting:**
   - Vercel Edge Middleware (not implemented yet)

3. **Input validation:**
   - Already done via TypeScript types
   - Can add Zod for runtime validation

## Maintenance

### Regular Tasks

**Weekly:**
- Check Vercel analytics
- Review error logs
- Test key features

**Monthly:**
- Update dependencies (`npm update`)
- Check for security vulnerabilities (`npm audit`)
- Backup user data documentation

**Quarterly:**
- Performance review
- User feedback analysis
- Feature planning

## Support

### Issues

Report bugs at: [GitHub Issues](https://github.com/your-username/2nd-brain/issues)

### Documentation

See [README.md](README.md) for:
- Feature list
- Tech stack
- Development guide
- Project structure

---

**Last Updated:** February 23, 2026
**Version:** 1.0.0
