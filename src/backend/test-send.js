require('dotenv').config();
const sgMail = require('@sendgrid/mail');

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const msg = {
  to: 'kamleshthrivin15@gmail.com', 
  from: 'devdeakin15@gmail.com',    
  subject: 'SendGrid Test',
  text: 'This is a test email',
  html: '<p>This is a test email</p>',
};

sgMail
  .send(msg)
  .then(() => console.log('✅ Test email sent!'))
  .catch(err => console.error('❌ Error sending test email:', err.response.body));
