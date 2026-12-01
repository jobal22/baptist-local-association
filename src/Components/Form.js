import React, { useState } from 'react'
import "./Form.css"

function Form() {
    const [email, setEmail] = useState("")
    const [showPopup, setShowPopup] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (email.trim() !== "") {
            setShowPopup(true);
            setEmail("");
        }
    };

  return (
    <div className='newsletter-container'>
        <h2>Subscribe to the Western Word Newsletter</h2>
      <p>Sign up for our newsletter to receive updates and resources.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">
          Subscribe
        </button>
      </form>

      {showPopup && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div
            className="popup-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="popup-close"
              onClick={() => setShowPopup(false)}
              aria-label="Close popup"
            >
              &times;
            </button>

            <div className="popup-icon">✓</div>

            <h2 id="popup-title">Thank You for Signing Up!</h2>

            <p>
              Thank you for joining our newsletter.
              We're glad to have you with us!
            </p>

            <button
              className="popup-button"
              onClick={() => setShowPopup(false)}
            >
              Continue
            </button>

          </div>
        </div>
      )}
      
    </div>
  )
}

export default Form