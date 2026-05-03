const express = require('express');
const nodemailer = require('nodemailer');
const { body, validationResult } = require('express-validator');

const router = express.Router();

const validate = [
  body('name').trim().isLength({ min: 2, max: 100 }).escape(),
  body('email').isEmail().normalizeEmail(),
  body('message').trim().isLength({ min: 10, max: 2000 }).escape(),
  body('phone').optional().trim().isLength({ max: 30 }).escape(),
  body('subject').optional().trim().isLength({ max: 100 }).escape(),
];

router.post('/', validate, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  const { name, email, phone, subject, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Optima Clays Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO || 'eureliemureke@gmail.com',
      replyTo: email,
      subject: `[Optima Clays] ${subject || 'New Inquiry'} — ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#333">
          <div style="background:#1E7AC2;padding:24px 32px;border-radius:8px 8px 0 0">
            <h2 style="color:#fff;margin:0;font-size:20px">New Contact Form Submission</h2>
          </div>
          <div style="background:#f9f9f9;padding:32px;border:1px solid #e0e0e0;border-top:none">
            <table style="width:100%;border-collapse:collapse;margin-bottom:24px">
              <tr><td style="padding:10px 8px;font-weight:600;width:100px;color:#555">Name</td><td style="padding:10px 8px">${name}</td></tr>
              <tr style="background:#fff"><td style="padding:10px 8px;font-weight:600;color:#555">Email</td><td style="padding:10px 8px"><a href="mailto:${email}" style="color:#1E7AC2">${email}</a></td></tr>
              <tr><td style="padding:10px 8px;font-weight:600;color:#555">Phone</td><td style="padding:10px 8px">${phone || '—'}</td></tr>
              <tr style="background:#fff"><td style="padding:10px 8px;font-weight:600;color:#555">Subject</td><td style="padding:10px 8px">${subject || '—'}</td></tr>
            </table>
            <div style="background:#fff;padding:20px;border-left:4px solid #1E7AC2;border-radius:0 4px 4px 0">
              <p style="margin:0;line-height:1.7;white-space:pre-wrap">${message}</p>
            </div>
          </div>
        </div>
      `,
    });

    res.json({ success: true, message: 'Message sent successfully.' });
  } catch (err) {
    console.error('Mail error:', err.message);
    res.status(500).json({ error: 'Failed to send message. Please try again.' });
  }
});

module.exports = router;
