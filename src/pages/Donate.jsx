import React, { useState } from "react";
import "./Donate.css";

export default function Donate() {
  const [confirmation, setConfirmation] = useState("");

  // You can replace demo@upi with your actual UPI ID if you want
  const qrUrl =
    "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=demo@upi&pn=AgriConnect";

  const handleDonate = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const amount = e.target.amount.value;
    const purpose = e.target.purpose.value;
    setConfirmation(`Thank you ${name} for donating ₹${amount} for ${purpose}!`);
    e.target.reset();
  };

  return (
    <div className="donate-page page-container">
      <h2>Support a Farmer</h2>

      <div className="donate-content">
        {/* Left side – form */}
        <form className="donate-form" onSubmit={handleDonate}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input
            type="number"
            name="amount"
            placeholder="Amount (₹)"
            min="1"
            required
          />
          <select name="purpose" required>
            <option value="">Select Purpose</option>
            <option value="seeds">Seeds</option>
            <option value="fertilizer">Fertilizer</option>
            <option value="education">Education</option>
          </select>
          <button type="submit">Donate</button>
        </form>

        {/* Right side – QR code */}
        <div className="qr-section">
          <h3>Scan to Donate</h3>
          <img
            src={qrUrl}
            alt="Donate QR Code"
            className="donate-qr"
          />
          <p className="qr-note">
            Use any UPI app (Google Pay, PhonePe, Paytm) to scan this QR code.
          </p>
        </div>
      </div>

      {confirmation && (
        <div className="donation-confirm">{confirmation}</div>
      )}
    </div>
  );
}
