const nodemailer = require('nodemailer');

// Sends an email using SMTP credentials from environment variables.
// Used for password reset and order confirmation emails.
const sendEmail = async ({ to, subject, html, text }) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const info = await transporter.sendMail({
    from: `"${process.env.FROM_NAME || 'Shoe App'}" <${process.env.FROM_EMAIL}>`,
    to,
    subject,
    text,
    html,
  });

  return info;
};

module.exports = sendEmail;
