import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container">
      {/* Hero Section */}
      <section className="hero-section fade-in-up">
        <h1 className="hero-title">Welcome to StudentHub</h1>
        <p className="hero-subtitle">
          Your comprehensive student management platform. Register, login, and manage your academic journey with ease.
        </p>
        <div className="hero-actions">
          <Link to="/register" className="btn btn-primary">
            Get Started
          </Link>
          <Link to="/login" className="btn btn-secondary">
            Sign In
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-grid fade-in-up">
        <div className="feature-card">
          <span className="feature-icon">🎓</span>
          <h3 className="feature-title">Student Registration</h3>
          <p className="feature-description">
            Easy and secure registration process for new students. Create your account in minutes.
          </p>
        </div>

        <div className="feature-card">
          <span className="feature-icon">🔐</span>
          <h3 className="feature-title">Secure Login</h3>
          <p className="feature-description">
            Access your account with our secure authentication system. Your data is protected.
          </p>
        </div>

        <div className="feature-card">
          <span className="feature-icon">📊</span>
          <h3 className="feature-title">Academic Management</h3>
          <p className="feature-description">
            Manage your academic records, grades, and progress all in one place.
          </p>
        </div>

        <div className="feature-card">
          <span className="feature-icon">📱</span>
          <h3 className="feature-title">Mobile Friendly</h3>
          <p className="feature-description">
            Access your student portal from any device. Fully responsive design.
          </p>
        </div>

        <div className="feature-card">
          <span className="feature-icon">🛡️</span>
          <h3 className="feature-title">Data Security</h3>
          <p className="feature-description">
            Your personal information is encrypted and securely stored with industry standards.
          </p>
        </div>

        <div className="feature-card">
          <span className="feature-icon">📞</span>
          <h3 className="feature-title">24/7 Support</h3>
          <p className="feature-description">
            Get help whenever you need it. Our support team is always ready to assist.
          </p>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section-card fade-in-up">
        <h2 className="section-title">Ready to Get Started?</h2>
        <p className="section-copy">
          Join thousands of students who trust StudentHub for their academic management needs.
        </p>
        <div className="hero-actions">
          <Link to="/register" className="btn btn-primary">
            Create Account
          </Link>
          <Link to="/about" className="btn btn-secondary">
            Learn More
          </Link>
        </div>
      </section>
    </div>
  );
}
export default Home;