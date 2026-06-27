# 🚀 Quick Deploy Guide (5 Minutes)

## Step 1: GitHub Upload (2 minutes)

```bash
cd "d:\Abid portfolio\backend"
git init
git add .
git commit -m "Portfolio backend"
git branch -M main
git remote add origin https://github.com/Abid-73-ux/portfolio-backend.git
git push -u origin main
```

**Note:** First create repo on GitHub: https://github.com/new

---

## Step 2: Render Deploy (3 minutes)

1. Go to: **https://render.com**
2. Click: **New + → Web Service**
3. Connect: **GitHub repository** (portfolio-backend)
4. Settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free

5. **Environment Variables:**
   ```
   EMAIL_USER = muhammadabid5067hg@gmail.com
   EMAIL_PASS = your-16-char-app-password
   PORT = 3000
   ```

6. Click: **Create Web Service**
7. Wait 2-3 minutes
8. Copy your URL: `https://xxxxx.onrender.com`

---

## Step 3: Update Frontend

Open: `js/main.js`

Find (line ~344):
```javascript
'http://localhost:3000/api/contact'
```

Replace with:
```javascript
'https://YOUR-RENDER-URL.onrender.com/api/contact'
```

---

## ✅ Done! Test it:

1. Open portfolio
2. Fill contact form
3. Submit
4. Check your email!

---

**Your Backend URL Format:**
```
https://portfolio-backend-xxxx.onrender.com
```

**Health Check:**
```
https://your-url.onrender.com/api/health
```

---

## 💡 Quick Tips:

- ⏱️ First request = 30-60 seconds (cold start)
- 🔄 Auto-deploys on git push
- 📧 Check spam folder for emails
- 📊 View logs in Render dashboard

**That's it! Backend is live 24/7!** 🎉
