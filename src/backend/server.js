require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sgMail = require('@sendgrid/mail');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors()); 
app.use(bodyParser.json()); 


const SENDGRID_KEY = process.env.SENDGRID_API_KEY;

if (!SENDGRID_KEY || !SENDGRID_KEY.startsWith('SG.')) {
  console.error('❌ Invalid or missing SendGrid API key in .env');
  process.exit(1);
}

sgMail.setApiKey(SENDGRID_KEY);
console.log('✅ SendGrid API key loaded successfully');


app.get('/', (req, res) => {
  res.send('✅ Backend is running 🚀');
});


app.get('/manual-test', async (req, res) => {
  const msg = {
    to: 'kamleshthrivin15@gmail.com', 
    from: 'shadowhockey15@gmail.com', 
    subject: 'Manual Test Email',
    text: 'This is a test email from your server.',
    html: '<p>This is a test email from your server.</p>',
  };

  try {
    await sgMail.send(msg);
    console.log('✅ Manual test email sent!');
    res.send('Manual test email sent successfully!');
  } catch (err) {
    console.error('❌ SendGrid manual test error:', err.response?.body || err.message);
    res.status(500).send('Failed to send test email.');
  }
});


app.post('/subscribe', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  const msg = {
    to: email,
    from: 'shadowhockey15@gmail.com', 
    subject: 'Welcome to DEV@Deakin!',
    text: 'Thanks for subscribing to our platform!',
    html: '<h2>Welcome to DEV@Deakin!</h2><p>We’re excited to have you on board.</p>',
  };

  try {
    await sgMail.send(msg);
    console.log(`✅ Subscription email sent to ${email}`);
    res.json({ message: `Subscription successful for ${email}` });
  } catch (err) {
    console.error(' SendGrid error:', err.response?.body || err.message);
    res.status(500).json({ error: 'Failed to send subscription email.' });
  }
});


app.listen(PORT, () => {
  console.log(`🚀 Server running at: http://localhost:${PORT}`);
});
