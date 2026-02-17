# ✅ Vercel Deployment Checklist

Use this checklist to ensure error-free deployment to Vercel.

## 📦 Before You Start

- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm or yarn installed (`npm --version`)
- [ ] Git installed and configured
- [ ] GitHub/GitLab account ready
- [ ] Vercel account created (free tier is fine)

## 🔧 Local Testing (Required)

### 1. Install Dependencies
```bash
npm install
```
**Expected:** Should complete without errors
**If errors:** Delete `node_modules` and `package-lock.json`, then retry

### 2. Build the Project
```bash
npm run build
```
**Expected:** Build completes, creates `dist/` folder
**Check:** 
- [ ] `dist/index.html` exists
- [ ] `dist/assets/` contains JS/CSS files
- [ ] No TypeScript errors
- [ ] No missing dependencies

### 3. Preview Production Build
```bash
npm run preview
```
**Expected:** App runs on http://localhost:4173
**Test:**
- [ ] Home page loads
- [ ] Citizen Portal works
- [ ] Municipal Dashboard loads
- [ ] No console errors
- [ ] Images load correctly
- [ ] Map displays (Madurai)

### 4. Type Check
```bash
npm run type-check
```
**Expected:** No TypeScript errors
**If errors:** Fix all type issues before deploying

## 📤 Push to GitHub

### 1. Initialize Git (if not done)
```bash
git init
git add .
git commit -m "Initial commit - Ready for Vercel"
```

### 2. Create GitHub Repository
- Go to https://github.com/new
- Create repository (public or private)
- **Don't** initialize with README (we have one)

### 3. Push Code
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```
**Verify:** Code appears on GitHub

## 🚀 Deploy to Vercel

### Method 1: Dashboard (Recommended for First Time)

#### Step 1: Import Project
- [ ] Go to https://vercel.com/new
- [ ] Click "Import Git Repository"
- [ ] Select your GitHub repo
- [ ] Authorize Vercel if needed

#### Step 2: Configure
- [ ] **Project Name:** `smart-waste-madurai` (or your choice)
- [ ] **Framework:** Vite (should auto-detect)
- [ ] **Root Directory:** `./` (default)
- [ ] **Build Command:** `npm run build` (auto-filled)
- [ ] **Output Directory:** `dist` (auto-filled)
- [ ] **Install Command:** `npm install` (auto-filled)

#### Step 3: Environment Variables (Optional)
- [ ] Skip for now (credentials in code)
- [ ] Can add later if needed

#### Step 4: Deploy!
- [ ] Click "Deploy"
- [ ] Wait 2-3 minutes
- [ ] Check build logs for errors

### Method 2: Vercel CLI (For Advanced Users)

```bash
# Install CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# After testing, go to production
vercel --prod
```

## ✅ Post-Deployment Verification

### 1. Basic Functionality
Visit your Vercel URL (e.g., `https://your-app.vercel.app`)

**Home Page:**
- [ ] Page loads without errors
- [ ] Green theme visible (emerald colors)
- [ ] Both buttons work (Citizen/Dashboard)
- [ ] Animations smooth

**Citizen Portal:**
- [ ] Image upload works
- [ ] Location detected (or defaults to Madurai)
- [ ] Form submits successfully
- [ ] Gets complaint ID
- [ ] Redirects to tracking page

**Track Report:**
- [ ] Can search by complaint ID
- [ ] Report details display
- [ ] Map shows location
- [ ] Timeline appears
- [ ] AI analysis button works
- [ ] Progress bar visible

**Municipal Dashboard:**
- [ ] Overview loads with stats
- [ ] Charts display (if data available)
- [ ] All tabs accessible
- [ ] Map View shows Madurai
- [ ] Task Management lists reports
- [ ] Verification section works

### 2. Mobile Responsiveness
Test on mobile device or DevTools:
- [ ] Mobile (320px - 640px)
- [ ] Tablet (768px - 1024px)
- [ ] Desktop (1024px+)

### 3. Browser Compatibility
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile browsers

### 4. API Connectivity
Open browser console, check Network tab:
- [ ] API calls to Supabase succeed
- [ ] No CORS errors
- [ ] No 404 errors
- [ ] Response times reasonable (< 2s)

### 5. Performance Check
Run Lighthouse in Chrome DevTools:
- [ ] Performance > 80
- [ ] Accessibility > 90
- [ ] Best Practices > 90
- [ ] SEO > 80

## 🐛 Common Issues & Fixes

### Issue: Build Fails on Vercel

**Check build logs for:**

❌ **"Module not found"**
```bash
# Fix: Ensure dependency in package.json
npm install <missing-package>
git add package.json package-lock.json
git commit -m "Add missing dependency"
git push
```

❌ **"TypeScript errors"**
```bash
# Fix: Run type check locally
npm run type-check
# Fix errors, then push
```

❌ **"Out of memory"**
- Build is too large
- Check `dist/` size (should be < 50MB)
- Optimize images
- Remove unused dependencies

### Issue: Blank Page After Deploy

❌ **Check console for errors**
```javascript
// Common fixes:
1. index.html → main.tsx path correct? ✓
2. All imports use correct case? ✓
3. Assets loading from /assets/? ✓
```

❌ **Fix:** Usually path issues
```typescript
// In vite.config.ts, ensure:
base: './', // Or '/' for absolute
```

### Issue: API Calls Fail

❌ **CORS errors**
- Check Supabase function CORS headers
- Verify `cors()` middleware in server/index.tsx

❌ **404 errors**
- Verify Supabase function deployed
- Check function name: `make-server-d6036b4e`
- Test endpoint directly: 
  ```
  https://kadgelivlqitrpihwizo.supabase.co/functions/v1/make-server-d6036b4e/analytics/stats
  ```

❌ **Authentication errors**
- Verify anon key in `utils/supabase/info.tsx`
- Check Supabase project is active

### Issue: Map Doesn't Show

❌ **Blank map area**
- Check browser console for Leaflet errors
- Verify CSS imported: `@import 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';`
- Check internet connection (map tiles from CDN)

❌ **Marker issues**
- Verify coordinates are valid
- Madurai: `[9.9252, 78.1198]`

### Issue: Slow Loading

❌ **Large bundle size**
```bash
# Check build size
npm run build
du -sh dist/

# Should be < 5MB total
# If larger, optimize:
1. Compress images
2. Remove unused dependencies
3. Code splitting
```

## 🎯 Performance Optimization

### Already Optimized
- ✅ Vite build optimization
- ✅ Code splitting
- ✅ Tree shaking
- ✅ Minification
- ✅ Tailwind CSS purging

### If Slow, Check:
- [ ] Reduce image sizes (< 500KB each)
- [ ] Lazy load images
- [ ] Use WebP format
- [ ] Enable Vercel compression (auto)

## 🔐 Security Check

- [ ] No API keys in public code (except public anon key)
- [ ] HTTPS enabled (Vercel auto)
- [ ] Security headers configured (in vercel.json)
- [ ] XSS protection enabled
- [ ] Content Security Policy set

## 🎉 Deployment Success!

### Your app is live when:
- ✅ Build completed successfully
- ✅ All pages load
- ✅ Forms submit correctly
- ✅ API calls work
- ✅ Mobile responsive
- ✅ No console errors
- ✅ Performance acceptable

### Share Your Success
```
🌿 Smart Waste Governance Platform is LIVE! 🌿

🔗 URL: https://your-app.vercel.app
🏙️ City: Madurai, Tamil Nadu
🤖 AI-Powered: Waste classification & verification
📱 Mobile-First: Works on all devices
🚀 Real-Time: Live tracking & updates

Try it out! Report waste, track progress, make Madurai cleaner!
```

## 📞 Need Help?

**Resources:**
- 📖 Vercel Docs: https://vercel.com/docs
- 💬 Vercel Community: https://github.com/vercel/vercel/discussions
- 🐛 Report Issues: Your GitHub repo
- 📧 Email Support: support@vercel.com

**Quick Fixes:**
1. Check build logs in Vercel dashboard
2. Test locally first (`npm run build && npm run preview`)
3. Verify Supabase functions deployed
4. Clear browser cache
5. Try incognito mode

---

**✨ Congratulations on deploying your Smart Waste Governance Platform! ✨**

🌿 **Every deployment brings Madurai one step closer to a cleaner future!** 🌿
