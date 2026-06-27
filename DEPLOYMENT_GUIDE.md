# Deploy Backend to Render.com

## 📋 Prerequisites

- GitHub account
- Render.com account (free)
- Gmail App Password (already configured in .env)

---

## 🚀 Step-by-Step Deployment

### Step 1: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `portfolio-backend`
3. Set to **Private** (to keep .env safe)
4. Don't initialize with README (we already have files)
5. Click "Create repository"

### Step 2: Push Code to GitHub

Open terminal/CMD in backend folder and run:

```bash
cd "d:\Abid portfolio\backend"
git init
git add .
git commit -m "Initial commit - Portfolio backend"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio-backend.git
git push -u origin main
```

**Replace `YOUR-USERNAME`** with your GitHub username!

### Step 3: Deploy on Render

1. **Sign up/Login**: https://render.com
2. Click **"New +"** button
3. Select **"Web Service"**
4. Click **"Connect GitHub"** (if first time, authorize Render)
5. Find and select your `portfolio-backend` repository
6. Click **"Connect"**

### Step 4: Configure Settings

**Fill these fields:**

| Field | Value |
|-------|-------|
| **Name** | `portfolio-backend` (or any name) |
| **Region** | Frankfurt (EU Central) or Singapore |
| **Branch** | `main` |
| **Root Directory** | Leave blank |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Instance Type** | `Free` |

### Step 5: Add Environment Variables

Scroll down to **"Environment Variables"** section and add:

| Key | Value |
|-----|-------|
| `EMAIL_USER` | `muhammadabid5067hg@gmail.com` |
| `EMAIL_PASS` | Your Gmail App Password (16 characters) |
| `PORT` | `3000` |

Click **"Add"** for each variable.

### Step 6: Deploy!

1. Click **"Create Web Service"** button
2. Wait 2-3 minutes for deployment
3. You'll see build logs
4. When done, you'll get a URL like: `https://portfolio-backend-xxxx.onrender.com`

### Step 7: Test Your Backend

Your backend URL: `https://your-app-name.onrender.com`

Test it:
```
GET: https://your-app-name.onrender.com/api/health
```

Should return: `{"status":"Server is running!"}`

---

## 🔗 Connect Frontend to Deployed Backend

### Update main.js

Open: `d:\Abid portfolio\js\main.js`

Find this line (around line 344):
```javascript
const response = await fetch('http://localhost:3000/api/contact', {
```

Replace with your Render URL:
```javascript
const response = await fetch('https://your-app-name.onrender.com/api/contact', {
```

**Important:** Replace `your-app-name` with your actual Render app URL!

---

## ✅ Test Complete Setup

1. Open your portfolio: `index.html`
2. Fill contact form
3. Click "Send Message"
4. You should get success message!
5. Check your email - you'll receive the message!

---

## 🐛 Troubleshooting

### Error: "Application failed to respond"
- Check Environment Variables are correct
- Check Gmail App Password is valid
- View logs in Render dashboard

### Error: "Build failed"
- Check `package.json` is in root of repository
- Check Node version compatibility

### Emails not sending
- Verify `EMAIL_USER` and `EMAIL_PASS` in Render
- Check if Gmail allows "Less secure apps" or use App Password
- Enable 2-Step Verification in Gmail

### First request slow (Cold start)
- Free Render instances sleep after 15 minutes
- First request takes 30-60 seconds to wake up
- Upgrade to paid plan for always-on service

---

## 🎯 Important Notes

### Free Tier Limitations:
- ✅ 750 hours/month free
- ✅ Auto-deploys on Git push
- ⚠️ Sleeps after 15 minutes inactivity
- ⚠️ Cold start: 30-60 seconds

### Keep Active (Optional):
Use a service like UptimeRobot to ping your backend every 14 minutes to keep it awake:
- URL to ping: `https://your-app-name.onrender.com/api/health`

---

## 🔄 Update Your Backend

To update code after deployment:

```bash
cd "d:\Abid portfolio\backend"
# Make your changes
git add .
git commit -m "Update description"
git push origin main
```

Render will auto-deploy new changes!

---

## 📊 Monitor Your Backend

In Render Dashboard:
- View **Logs** for debugging
- Check **Metrics** for usage
- See **Events** for deployment history

---

## 🎉 Congratulations!

Your backend is now live 24/7!

Contact form will work from anywhere in the world!

---

**Need Help?**
- Render Docs: https://render.com/docs
- Check server logs in Render dashboard
- Verify environment variables are set

**Made with ❤️ by Muhammad Abid**
