function Contact() {
  return (
    <div className="container">
      <div className="section-card fade-in-up">
        <div className="card-header">
          <h1 className="card-title">Contact Us</h1>
          <p className="card-subtitle">We're here to help you succeed</p>
        </div>

        <p className="section-copy">
          Have questions about StudentHub? Need technical support or want to learn more about our services? Our dedicated support team is ready to assist you.
        </p>

        <div className="info-grid">
          <div className="info-item">
            <span className="info-icon">📧</span>
            <div className="info-content">
              <strong>Email Support</strong>
              <p>support@studenthub.com</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon">📞</span>
            <div className="info-content">
              <strong>Phone Support</strong>
              <p>+91 98765 43210</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon">📍</span>
            <div className="info-content">
              <strong>Office Address</strong>
              <p>123 Education Street<br />Learning City, India - 400001</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon">🕒</span>
            <div className="info-content">
              <strong>Support Hours</strong>
              <p>Monday - Friday: 9:00 AM - 6:00 PM IST<br />Saturday: 10:00 AM - 4:00 PM IST</p>
            </div>
          </div>
        </div>

        <div className="highlight-box">
          <h4>Quick Response Guarantee</h4>
          <p>
            We strive to respond to all inquiries within 24 hours. For urgent technical issues, our priority support line ensures faster resolution.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Contact;