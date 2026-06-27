# 🚀 Vercel Deployment Guide

## ✅ Files Created:
- `vercel.json` - Vercel configuration
- `api/contact.js` - Serverless function
- `.vercelignore` - Files to ignore

## 📋 Deployment Steps:

### Step 1: Push to GitHub

Code already in GitHub, so we're good! ✅

If you made changes, run:
```bash
cd "d:\Abid portfolio\backend"
git add .
git commit -m "Add Vercel configuration"
git push origin main
```

### Step 2: Deploy to Vercel

1. **Go to:** https://vercel.com
2. Click **"Sign Up"** or **"Login"**
3. Choose **"Continue with GitHub"**
4. Authorize Vercel

### Step 3: Import Project

1. Click **"Add New"** → **"Project"**
2. Find **"portfolio-backend"** repository
3. Click **"Import"**

### Step 4: Configure Project

**Framework Preset:** Other (leave as is)  
**Root Directory:** `./` (leave blank)  
**Build Command:** Leave empty or `npm install`  
**Output Directory:** Leave empty  

### Step 5: Environment Variables

Click **"Environment Variables"** and add:

| Name | Value |
|------|-------|
| `EMAIL_USER` | `muhammadabid5067hg@gmail.com` |
| `EMAIL_PASS` | Your 16-char Gmail App Password |

### Step 6: Deploy!

1. Click **"Deploy"**
2. Wait 1-2 minutes
3. You'll get a URL like: `https://portfolio-backend-xxxx.vercel.app`

### Step 7: Test Your API

Your endpoint will be:
```
https://your-app.vercel.app/api/contact
```

Test with:
```
GET: https://your-app.vercel.app/
```

---

## 🔗 Update Frontend

Open: `js/main.js`

Find the fetch URL and update:
```javascript
const response = await fetch('https://your-app.vercel.app/api/contact', {
```

Replace `your-app` with your actual Vercel domain!

---

## ✨ Advantages of Vercel:

- ✅ **Instant deploys** from GitHub
- ✅ **Automatic HTTPS**
- ✅ **Global CDN**
- ✅ **Zero configuration**
- ✅ **Free forever** for hobby projects
- ✅ **Auto-preview** for branches

---

## 🎯 Free Tier Limits:

- Bandwidth: 100GB/month
- Serverless Function Execution: 100GB-Hrs
- Invocations: Unlimited
- Build time: 6000 minutes/month

**More than enough for portfolio!**

---

## 🔄 Auto-Deploy

Every time you push to GitHub, Vercel will:
1. Detect changes
2. Build automatically
3. Deploy instantly
4. Update your live site

---

## 🐛 Troubleshooting:

### Build Failed?
- Check `package.json` is correct
- Ensure all dependencies are listed

### API not working?
- Verify environment variables
- Check function logs in Vercel dashboard

### Email not sending?
- Verify `EMAIL_PASS` is correct
- Use Gmail App Password, not regular password

---

## 📊 Monitor Your API:

Vercel Dashboard shows:
- **Analytics** - Request count, bandwidth
- **Logs** - Function execution logs
- **Deployments** - History of all deploys

---

## 🎉 You're Done!

Once deployed, your contact form will work perfectly!

**No more CORS issues, no more hosting problems!** ✨

---

**Created by Muhammad Abid**
