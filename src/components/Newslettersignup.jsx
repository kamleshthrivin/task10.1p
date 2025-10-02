import { useState } from "react";
import "./Newslettersignup.css";

const NewsletterForm = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error("❌ Error:", err);
      setStatus("error");
    }
  };

  return (
    <div className="newsletter-wrapper">
      <form className="newsletter-form" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Subscribe</button>
      </form>

      {status === "success" && <p className="success-message">✅ Thank you!</p>}
      {status === "error" && <p className="error-message">❌ Subscription failed.</p>}
    </div>
  );
};

export default NewsletterForm;
