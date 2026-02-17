# ⚡ Quick Deploy Guide - Smart Waste Governance

**Ultra-fast deployment guide. No fluff, just commands.**

## 🚀 60-Second Deploy

```bash
# 1. Install & Build (30 seconds)
npm install && npm run build

# 2. Test locally (optional, 15 seconds)
npm run preview
# Visit http://localhost:4173, verify it works, then Ctrl+C

# 3. Push to GitHub (10 seconds)
git add . && git commit -m "Deploy to Vercel" && git push

# 4. Deploy to Vercel (5 seconds to start)
# Go to vercel.com → Import GitHub repo → Deploy
```

**Done!** ✅ Your app will be live in ~3 minutes at: `https://your-app.vercel.app`

---

## 📋 Command Reference

### Local Development
```bash
npm install          # Install dependencies
npm run dev         # Start dev server (localhost:5173)
npm run build       # Build for production
npm run preview     # Preview production build
npm run type-check  # Check TypeScript errors
```

### Git Operations
```bash
git add .                               # Stage changes
git commit -m "Your message"            # Commit
git push                                # Push to GitHub
git push -u origin main                 # First push
```

### Vercel CLI
```bash
npm i -g vercel                         # Install CLI
vercel login                            # Login
vercel                                  # Deploy preview
vercel --prod                           # Deploy production
vercel ls                               # List deployments
vercel logs                             # View logs
```

---

## 🎯 Deploy Methods

### Method 1: Vercel Dashboard (Easiest)
```
1. Push code to GitHub
2. Go to vercel.com/new
3. Import your repo
4. Click Deploy
5. Done!
```

### Method 2: Vercel CLI (Fastest)
```bash
vercel login
vercel --prod
```

### Method 3: GitHub Auto-Deploy (Best for teams)
```
1. Connect Vercel to GitHub once
2. Every push = auto deploy
3. PRs get preview URLs
```

---

## ✅ Pre-Deploy Check (30 seconds)

```bash
# Run these before deploying:
npm run build       # Must succeed
npm run type-check  # Must have no errors

# If both pass → You're good to deploy! 🚀
```

---

## 🐛 Fix Common Errors

**Build fails?**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Type errors?**
```bash
npm run type-check  # See errors
# Fix them in code
npm run build       # Try again
```

**Blank page?**
```bash
# Check browser console
# Usually: import path issues
# Fix: Verify all import paths
```

**API errors?**
```bash
# Verify Supabase function deployed:
supabase functions deploy make-server-d6036b4e

# Test endpoint:
curl https://kadgelivlqitrpihwizo.supabase.co/functions/v1/make-server-d6036b4e/analytics/stats
```

---

## 🔄 Update Existing Deployment

```bash
# Make changes
# Then:
git add .
git commit -m "Update: description"
git push

# Vercel auto-deploys (if connected to GitHub)
# Or run: vercel --prod
```

---

## 📊 Check Deployment Status

**Vercel Dashboard:**
```
vercel.com/dashboard
→ View build logs
→ Check deployment status
→ See live URL
```

**CLI:**
```bash
vercel ls              # List deployments
vercel inspect [url]   # Deployment details
vercel logs [url]      # View logs
```

---

## 🌐 Custom Domain (Optional)

```bash
# In Vercel Dashboard:
Project Settings → Domains → Add Domain

# Or CLI:
vercel domains add yourdomain.com
```

---

## 🎨 Environment Variables

**Add via Dashboard:**
```
Settings → Environment Variables → Add
```

**Or CLI:**
```bash
vercel env add VARIABLE_NAME
```

---

## 📱 Test Deployment

```bash
# Your Vercel URL:
https://[your-project].vercel.app

# Test checklist:
✓ Home page loads
✓ Citizen portal works
✓ Dashboard opens
✓ Map shows Madurai
✓ Forms submit
✓ Mobile responsive
```

---

## 🆘 Emergency Rollback

**Something broke? Rollback instantly:**

**Dashboard:**
```
Deployments → Find working version → Promote to Production
```

**CLI:**
```bash
vercel rollback
```

---

## 💡 Pro Tips

1. **Always test locally first:**
   ```bash
   npm run build && npm run preview
   ```

2. **Use preview deployments:**
   ```bash
   vercel  # Deploy to preview URL first
   # Test it, then:
   vercel --prod  # Promote to production
   ```

3. **Monitor build time:**
   - Should be < 2 minutes
   - If longer, optimize bundle size

4. **Check build logs:**
   - Vercel Dashboard → Deployments → View Logs
   - Fix warnings for better performance

5. **Enable analytics:**
   - Project Settings → Analytics → Enable
   - Track real usage

---

## 🎯 Deployment Workflow

```
Code Changes
    ↓
npm run build (test)
    ↓
git push
    ↓
Vercel auto-builds
    ↓
Live in 2-3 minutes ✨
```

---

## 📞 Get Help

**Errors during deployment?**

1. Check Vercel build logs
2. Test locally: `npm run build`
3. Verify Supabase is working
4. Check browser console
5. Review `/DEPLOYMENT.md` for details

**Still stuck?**
- Vercel Docs: https://vercel.com/docs
- GitHub Issues: Open issue in repo
- Vercel Support: support@vercel.com

---

## ✨ That's It!

**You now have three deployment options:**

1. **Push to GitHub** → Vercel auto-deploys ⚡
2. **Use Vercel CLI** → `vercel --prod` 🚀  
3. **Manual import** → vercel.com/new 🎯

**Choose what works best for you!**

---

🌿 **Happy Deploying! Make Madurai Cleaner!** 🌿

**Questions?** Check `/DEPLOYMENT.md` for detailed guide.
**Issues?** See `/DEPLOY_CHECKLIST.md` for troubleshooting.
