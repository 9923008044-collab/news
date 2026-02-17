# 🚀 Vercel Deployment Guide

Complete step-by-step guide to deploy the Smart Waste Governance Platform on Vercel.

## ✅ Pre-Deployment Checklist

- [x] All dependencies listed in `package.json`
- [x] Build configuration in `vite.config.ts`
- [x] TypeScript configuration in `tsconfig.json`
- [x] Vercel configuration in `vercel.json`
- [x] HTML entry point in `index.html`
- [x] React entry point in `main.tsx`
- [x] Gitignore configured
- [x] Environment variables set
- [x] Supabase backend deployed

## 📋 Step-by-Step Deployment

### Step 1: Prepare Your Repository

**Option A: Using GitHub**

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit - Smart Waste Governance Platform"

# Create a new repository on GitHub and push
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

**Option B: Using GitLab/Bitbucket**
Similar process - create repo and push code.

### Step 2: Deploy Supabase Backend (If Not Already Done)

```bash
# Navigate to Supabase functions
cd supabase/functions

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref kadgelivlqitrpihwizo

# Deploy the edge function
supabase functions deploy make-server-d6036b4e

# Set up storage bucket (auto-created by the function)
# Verify in Supabase Dashboard > Storage
```

### Step 3: Deploy to Vercel

#### Method 1: Vercel Dashboard (Easiest)

1. **Go to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with GitHub/GitLab/Bitbucket

2. **Import Project**
   - Click "Add New Project"
   - Select "Import Git Repository"
   - Choose your repository

3. **Configure Project**
   - **Project Name**: `smart-waste-governance-madurai`
   - **Framework Preset**: Vite (auto-detected)
   - **Root Directory**: `./` (leave as is)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

4. **Environment Variables** (Optional)
   - Click "Environment Variables"
   - Add if needed (currently all credentials are in code)
   - For production, consider moving to env vars:
     ```
     VITE_SUPABASE_PROJECT_ID=kadgelivlqitrpihwizo
     VITE_SUPABASE_ANON_KEY=your_anon_key
     ```

5. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes for build and deployment
   - You'll get a live URL: `https://your-project.vercel.app`

#### Method 2: Vercel CLI (Advanced)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to preview
vercel

# After testing, deploy to production
vercel --prod
```

**CLI Prompts:**
```
? Set up and deploy "~/smart-waste-governance"? [Y/n] Y
? Which scope do you want to deploy to? Your Account
? Link to existing project? [y/N] N
? What's your project's name? smart-waste-governance-madurai
? In which directory is your code located? ./
? Want to override the settings? [y/N] N
```

#### Method 3: Vercel for Git (Automatic)

Once you connect Vercel to your GitHub:
- Every push to `main` → Production deployment
- Every PR → Preview deployment
- Automatic HTTPS, CDN, and optimizations

## 🔍 Post-Deployment Verification

### 1. Test Citizen Portal
- Visit your deployed URL
- Click "Citizen Portal"
- Try uploading an image
- Check GPS location detection
- Verify AI classification works
- Test report tracking

### 2. Test Municipal Dashboard
- Click "Municipal Dashboard"
- Verify Overview statistics load
- Test Task Management features
- Check Map View (Madurai location)
- Verify Analytics charts render
- Test Verification flow

### 3. Check API Connectivity
Open browser console and verify:
```javascript
// Should see successful API calls to:
https://kadgelivlqitrpihwizo.supabase.co/functions/v1/make-server-d6036b4e/...
```

### 4. Mobile Responsiveness
Test on different devices:
- Mobile (< 640px)
- Tablet (768px - 1024px)
- Desktop (> 1024px)

## ⚙️ Vercel Configuration Details

### Build Settings
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install",
  "devCommand": "npm run dev"
}
```

### Framework Detection
Vercel auto-detects Vite/React based on:
- `package.json` with vite dependency
- `vite.config.ts` presence
- `index.html` at root

### Optimizations Applied
- ✅ Automatic code splitting
- ✅ Tree shaking
- ✅ Minification
- ✅ Image optimization
- ✅ Edge caching
- ✅ Brotli compression
- ✅ HTTP/2 support

## 🌐 Custom Domain (Optional)

1. **Buy Domain** (GoDaddy, Namecheap, etc.)

2. **Add to Vercel**
   - Go to Project Settings > Domains
   - Add your domain: `smartwaste-madurai.com`

3. **Configure DNS**
   - Add CNAME record pointing to: `cname.vercel-dns.com`
   - Or A record to Vercel IP

4. **SSL Certificate**
   - Automatically provisioned by Vercel
   - HTTPS enabled within minutes

## 🔧 Troubleshooting

### Build Fails

**Error: "Module not found"**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Error: "TypeScript errors"**
```bash
# Check TypeScript config
npm run type-check

# Fix errors in code, then rebuild
npm run build
```

### Deployment Succeeds but App Doesn't Work

**Blank page:**
1. Check browser console for errors
2. Verify `index.html` loads `main.tsx`
3. Check if assets are loading (Network tab)

**API calls fail:**
1. Verify Supabase functions are deployed
2. Check CORS headers in Supabase
3. Verify API URLs in `utils/supabase/info.tsx`

**Map doesn't load:**
1. Check Leaflet CSS is imported in `globals.css`
2. Verify internet connection (Leaflet uses CDN tiles)

### Performance Issues

**Slow load time:**
```bash
# Analyze bundle size
npm run build
# Check dist/ folder size

# Optimize images
# Use WebP format where possible
# Compress before upload
```

## 📊 Monitoring & Analytics

### Vercel Analytics
- Enable in Project Settings > Analytics
- Track page views, load times, Web Vitals

### Vercel Speed Insights
- Monitors Core Web Vitals
- Real User Monitoring (RUM)
- Performance scores

### Error Tracking
Consider integrating:
- Sentry for error tracking
- LogRocket for session replay
- Datadog for APM

## 🔄 Continuous Deployment

### Automatic Deployments
Every git push triggers:
1. Build process
2. Tests (if configured)
3. Preview deployment (branches)
4. Production deployment (main branch)

### Rollback
If deployment fails:
1. Go to Deployments tab
2. Find previous working deployment
3. Click "Promote to Production"

## 🚀 Performance Optimizations

### Already Implemented
- ✅ Code splitting (Vite automatic)
- ✅ Lazy loading components
- ✅ Optimized images
- ✅ Minified CSS/JS
- ✅ Tree shaking

### Future Improvements
- [ ] Service Worker for offline support
- [ ] Progressive Web App (PWA)
- [ ] Image lazy loading
- [ ] Route-based code splitting

## 📝 Environment Variables (Production)

For better security, move credentials to environment variables:

**In Vercel Dashboard:**
1. Project Settings > Environment Variables
2. Add:
   ```
   VITE_SUPABASE_PROJECT_ID=kadgelivlqitrpihwizo
   VITE_SUPABASE_ANON_KEY=your_anon_key_here
   ```

**Update `utils/supabase/info.tsx`:**
```typescript
export const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID || "kadgelivlqitrpihwizo";
export const publicAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "fallback_key";
```

## ✅ Deployment Complete!

Your Smart Waste Governance Platform is now live! 🎉

**Next Steps:**
1. Share the URL with stakeholders
2. Monitor analytics and errors
3. Gather user feedback
4. Iterate and improve

**Need Help?**
- Vercel Docs: https://vercel.com/docs
- Supabase Docs: https://supabase.com/docs
- GitHub Issues: Open an issue in your repo

---

**🌿 Happy Deploying! Making Madurai Cleaner! 🌿**
