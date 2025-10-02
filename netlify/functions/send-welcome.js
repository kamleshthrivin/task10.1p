const sgMail = require("@sendgrid/mail");

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

exports.handler = async (event) => {
  // ✅ Handle CORS preflight
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
      body: "",
    };
  }

  try {
    const { email } = JSON.parse(event.body || "{}");
    console.log("📩 Received request for email:", email);

    if (!email) {
      return {
        statusCode: 400,
        headers: { "Access-Control-Allow-Origin": "*" },
        body: JSON.stringify({ error: "Email is required" }),
      };
    }

    const msg = {
      to: email,
      from: "devdeakin15@gmail.com", // ⚠️ Must be VERIFIED in SendGrid
      subject: "Welcome to DEV@Deakin!",
      text: "Thanks for signing up",
      html: "<strong>Thanks for signing up to DEV@Deakin!</strong>",
    };

    // ✅ Send email with SendGrid
    await sgMail.send(msg);
    console.log("✅ Email sent successfully to", email);

    return {
      statusCode: 200,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ message: `Welcome email sent to ${email}` }),
    };
  } catch (err) {
    console.error("❌ send-welcome error:", err);

    return {
      statusCode: 500,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({
        error: err.message || "Email send failed. Check logs & API key.",
      }),
    };
  }
};
