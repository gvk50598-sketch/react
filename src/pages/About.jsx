function About() {
  return (
    <div className="container">
      <div className="section-card fade-in-up">
        <div className="card-header">
          <h1 className="card-title">About StudentHub</h1>
          <p className="card-subtitle">Your trusted student management platform</p>
        </div>

        <p className="section-copy">
          StudentHub is a comprehensive student management system designed to streamline the educational experience for students, educators, and administrators.
          Our platform provides a secure and user-friendly interface for managing student information, academic records, and communication.
        </p>

        <div className="section-card">
          <h2 className="section-title">Our Mission</h2>
          <p className="section-copy">
            To empower educational institutions with modern technology that simplifies student management while ensuring data security and accessibility.
            We believe in creating tools that enhance the learning experience and support academic success.
          </p>
        </div>

        <div className="section-card">
          <h2 className="section-title">Key Features</h2>
          <ul className="info-list">
            <li>Secure user registration and authentication</li>
            <li>Comprehensive student profile management</li>
            <li>Academic record tracking and reporting</li>
            <li>Mobile-responsive design for all devices</li>
            <li>Real-time notifications and updates</li>
            <li>24/7 technical support and assistance</li>
          </ul>
        </div>

        <div className="section-card">
          <h2 className="section-title">Why Choose StudentHub?</h2>
          <p className="section-copy">
            With years of experience in educational technology, StudentHub combines cutting-edge security measures with intuitive design to create a platform that both students and administrators love to use.
            Our commitment to excellence ensures that your educational data is always safe, accessible, and up-to-date.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;