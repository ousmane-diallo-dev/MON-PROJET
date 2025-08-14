const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: process.env.EMAIL_SECURE === 'true',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const envoyerEmail = async ({ to, sujet, texte, html }) => {
  const mailOptions = {
    from: `"ElectroPro" <${process.env.EMAIL_USER}>`,
    to,
    subject: sujet,
    text: texte,
    html: html || null
  };
  await transporter.sendMail(mailOptions);
};

module.exports = envoyerEmail;
