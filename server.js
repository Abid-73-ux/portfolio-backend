const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Contact Form Route
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ 
      success: false, 
      message: 'All fields are required!' 
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Invalid email format!' 
    });
  }

  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    // Email options - To You
    const mailOptionsToYou = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Your email
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; border-radius: 10px;">
          <h2 style="color: #00E5FF; text-align: center;">New Contact Form Submission</h2>
          <hr style="border: 1px solid #00E5FF;">
          
          <div style="margin: 20px 0;">
            <p><strong style="color: #333;">Name:</strong> ${name}</p>
            <p><strong style="color: #333;">Email:</strong> ${email}</p>
            <p><strong style="color: #333;">Subject:</strong> ${subject}</p>
          </div>
          
          <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p><strong style="color: #333;">Message:</strong></p>
            <p style="line-height: 1.6; color: #555;">${message}</p>
          </div>
          
          <hr style="border: 1px solid #ddd; margin: 20px 0;">
          <p style="text-align: center; color: #999; font-size: 12px;">
            This email was sent from your portfolio contact form
          </p>
        </div>
      `
    };

    // Email options - To Sender (Auto-reply)
    const mailOptionsToSender = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Thank you for contacting Muhammad Abid!',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; border-radius: 10px;">
          <h2 style="color: #00E5FF; text-align: center;">Thank You for Reaching Out!</h2>
          <hr style="border: 1px solid #00E5FF;">
          
          <p style="font-size: 16px; line-height: 1.6; color: #333;">
            Hi <strong>${name}</strong>,
          </p>
          
          <p style="font-size: 14px; line-height: 1.6; color: #555;">
            Thank you for contacting me through my portfolio website! I have received your message and will get back to you as soon as possible.
          </p>
          
          <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p style="margin: 0; color: #333;"><strong>Your message:</strong></p>
            <p style="line-height: 1.6; color: #555; margin-top: 10px;">${message}</p>
          </div>
          
          <p style="font-size: 14px; line-height: 1.6; color: #555;">
            In the meantime, feel free to check out my projects on GitHub or connect with me on LinkedIn.
          </p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://github.com/Abid-73-ux" style="display: inline-block; padding: 10px 20px; background: #00E5FF; color: #fff; text-decoration: none; border-radius: 5px; margin: 0 5px;">GitHub</a>
            <a href="https://linkedin.com/in/muhammad-abid-b59754411" style="display: inline-block; padding: 10px 20px; background: #7C3AED; color: #fff; text-decoration: none; border-radius: 5px; margin: 0 5px;">LinkedIn</a>
          </div>
          
          <hr style="border: 1px solid #ddd; margin: 20px 0;">
          
          <p style="text-align: center; color: #999; font-size: 12px;">
            Best regards,<br>
            <strong>Muhammad Abid</strong><br>
            Full Stack Developer<br>
            muhammadabid5067hg@gmail.com
          </p>
        </div>
      `
    };

    // Send both emails
    await transporter.sendMail(mailOptionsToYou);
    await transporter.sendMail(mailOptionsToSender);

    res.status(200).json({ 
      success: true, 
      message: 'Message sent successfully! We will get back to you soon.' 
    });

  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to send message. Please try again later.' 
    });
  }
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  console.log(`📧 Contact API: http://localhost:${PORT}/api/contact`);
});
