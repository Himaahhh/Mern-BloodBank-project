import './home.css';
import { useNavigate } from 'react-router-dom';


const Home = () => {
    const navigate = useNavigate();
    const go = () => {
        navigate('/add');
    };

  return (
    <div>
      <header className="site-header">
        <div className="container">
          <h1>Blood Donation Portal</h1>
          <p className="tagline">Every drop counts. Be the reason someone lives.</p>
          <button className="register-btn" onClick={go}><b>Register Now</b></button>
        </div>
      </header>

      <main className="container">
        <section className="intro-section">
          <h2>Welcome to the Blood Donation Initiative</h2>
          <p>
            At the heart of our mission lies a simple yet powerful belief: one blood donation can save up to three lives.
            This platform is dedicated to connecting donors with those in urgent need, creating a reliable and
            accessible network of life-saving heroes. Whether you're a first-time donor or a regular contributor,
            your support plays a vital role in saving lives and strengthening our healthcare system.
          </p>
          <p>
            We aim to build awareness about the importance of voluntary blood donation and ensure that no life is lost due to the unavailability of blood.
          </p>
        </section>

        <section className="features-section">
          <h2>Explore Our Services</h2>
          <div className="features-grid">
            <div className="feature-box">
              <h3>🩸 About Blood Donation</h3>
              <p>Learn how blood donation works, who can donate, and the health benefits of becoming a donor.</p>
            </div>

            <div className="feature-box">
              <h3>📋 Registered Donors List</h3>
              <p>Browse through our database of verified donors and their blood groups.</p>
            </div>

            <div className="feature-box">
              <h3>📅 Events & Drives</h3>
              <p>Stay updated with upcoming blood donation camps and community outreach events near you.</p>
            </div>

            <div className="feature-box">
              <h3>📝 Become a Donor</h3>
              <p>Join our growing community of voluntary blood donors and make a life-saving difference.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>© 2025 Blood Donation Initiative | Empowering life through your kindness.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
