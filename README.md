# Portfolio Backend - Contact Form API

Backend server for Muhammad Abid's portfolio contact form using Node.js, Express.js, and Nodemailer.

## 🚀 Features

- ✅ Send emails through contact form
- ✅ Email validation
- ✅ Auto-reply to sender
- ✅ Beautiful HTML email templates
- ✅ CORS enabled
- ✅ Error handling

## 📦 Installation

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

### Step 2: Configure Email

1. Open `.env` file
2. Add your Gmail credentials:

```env
EMAIL_USER=muhammadabid5067hg@gmail.com
EMAIL_PASS=your-app-password-here
```

### Step 3: Get Gmail App Password

**IMPORTANT:** Don't use your regular Gmail password!

1. Go to: https://myaccount.google.com/security
2. Enable **2-Step Verification** (if not enabled)
3. Search for **"App passwords"**
4. Generate new app password for "Mail"
5. Copy the 16-character password
6. Paste it in `.env` file as `EMAIL_PASS`

### Step 4: Start Server

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

Server will run on: http://localhost:3000

## 🧪 Test the API

### Using Browser/Postman

**POST** request to: `http://localhost:3000/api/contact`

**Body (JSON):**
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "subject": "Test Message",
  "message": "This is a test message!"
}
```

### Health Check

**GET** request to: `http://localhost:3000/api/health`

## 🌐 Connecting Frontend

Update your HTML form to send data to backend:

```javascript
const form = document.getElementById('contactForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = {
    name: form.querySelector('[name="name"]').value,
    email: form.querySelector('[name="email"]').value,
    subject: form.querySelector('[name="subject"]').value,
    message: form.querySelector('[name="message"]').value
  };

  try {
    const response = await fetch('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    const result = await response.json();
    
    if (result.success) {
      alert('Message sent successfully!');
      form.reset();
    } else {
      alert(result.message);
    }
  } catch (error) {
    alert('Error sending message. Please try again.');
  }
});
```

## 🚀 Deployment Options

### Option 1: Heroku (Free)
1. Create Heroku account
2. Install Heroku CLI
3. Deploy:
```bash
heroku login
heroku create your-portfolio-backend
git push heroku main
```

### Option 2: Render (Free)
1. Go to render.com
2. Connect your GitHub repo
3. Deploy as Web Service

### Option 3: Railway (Free)
1. Go to railway.app
2. Connect GitHub repo
3. Auto-deploy

## 📝 Environment Variables for Production

When deploying, set these environment variables:

- `EMAIL_USER`: Your Gmail address
- `EMAIL_PASS`: Your Gmail app password
- `PORT`: (Auto-set by hosting provider)

## 🔒 Security Tips

1. ✅ Never commit `.env` file to Git
2. ✅ Use app passwords, not regular passwords
3. ✅ Enable 2FA on your Gmail
4. ✅ Add rate limiting for production
5. ✅ Use HTTPS in production

## 📧 Email Features

- **To You**: Get formatted email with sender details
- **To Sender**: Auto-reply with thank you message
- **HTML Templates**: Beautiful, professional design
- **Links**: Includes your GitHub and LinkedIn

## 🐛 Troubleshooting

### Error: "Invalid login"
- Make sure you're using App Password, not regular password
- Enable 2-Step Verification on Gmail

### Error: "Connection timeout"
- Check your internet connection
- Gmail might be blocked (use VPN)

### Emails not sending
- Check `.env` file configuration
- Verify App Password is correct
- Check server logs for errors

## 📞 Support

If you need help, check:
- Server logs: `npm start`
- Test endpoint: `http://localhost:3000/api/health`
- Verify all dependencies installed: `npm install`

---

**Made with ❤️ by Muhammad Abid**
