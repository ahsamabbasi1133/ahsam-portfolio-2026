import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Resend } from 'resend';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const rateLimitMap = new Map();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

const resend = new Resend(process.env.RESEND_API_KEY);

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const rateLimit = (req, res, next) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 60_000;
  const maxRequests = 5;

  const entries = rateLimitMap.get(ip) || [];
  const recentEntries = entries.filter((timestamp) => now - timestamp < windowMs);

  if (recentEntries.length >= maxRequests) {
    return res.status(429).json({ success: false, message: 'Too many requests. Please try again in a minute.' });
  }

  recentEntries.push(now);
  rateLimitMap.set(ip, recentEntries);
  next();
};

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/contact', rateLimit, async (req, res) => {
  const { name, email, subject, message } = req.body || {};
  const safeName = typeof name === 'string' ? name.trim() : '';
  const safeEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  const safeSubject = typeof subject === 'string' ? subject.trim() : '';
  const safeMessage = typeof message === 'string' ? message.trim() : '';

  if (!safeName || !safeEmail || !safeSubject || !safeMessage) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  if (safeName.length > 80 || safeSubject.length > 120 || safeMessage.length > 2000) {
    return res.status(400).json({ success: false, message: 'One or more fields exceed the allowed length.' });
  }

  if (!isValidEmail(safeEmail)) {
    return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
  }

  const mailTo = process.env.MAIL_TO;

  if (!process.env.RESEND_API_KEY || !mailTo) {
    return res.status(500).json({
      success: false,
      message: 'Email service is not configured yet.',
    });
  }

  try {
    const { error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: mailTo,
      replyTo: safeEmail,
      subject: `Portfolio Contact: ${safeSubject}`,
      html: `
        <h3>New message from your portfolio</h3>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <hr />
        <p>${safeMessage.replace(/\n/g, '<br />')}</p>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(500).json({ success: false, message: 'Failed to send email.' });
    }

    res.json({ success: true, message: 'Message sent successfully.' });
  } catch (error) {
    console.error('Email send failed:', error);
    res.status(500).json({ success: false, message: 'Failed to send email. Please try again later.' });
  }
});

app.listen(port, () => {
  console.log(`Contact server running on http://localhost:${port}`);
});