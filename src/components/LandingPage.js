import React, { useState, useEffect } from 'react';
import './LandingPage.css';

// FeatureCard Component remains the same, it's a good component.
const FeatureCard = ({ icon, title, text }) => (
  <div className="feature-card">
    <div className="feature-icon">{icon}</div>
    <h3 className="feature-title">{title}</h3>
    <p className="feature-text">{text}</p>
  </div>
);

function LandingPage({ onNavigate }) {
  const [theme, setTheme] = useState('dark'); // Default to dark mode, 'cause it's cooler.

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };

  // Effect to apply the theme to the body
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="landing-page">
      <nav className="navbar">
        <div className="nav-content">
          <span className="nav-logo">Capitalist</span>
          <div className="nav-actions">
            <button className="theme-toggle-btn" onClick={toggleTheme}>
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <button
              className="btn btn-nav"
              onClick={() => onNavigate('investor-request')}
            >
              Join Network
            </button>
          </div>
        </div>
      </nav>

      <header className="hero-section">
        <h1 className="hero-title">Where Startups Meet Capital</h1>
        <p className="hero-subtitle">
          Capitalist is a private, curated network connecting the most promising
          founders with the world's smartest investors.
        </p>
        <div className="hero-actions">
          <button
            className="btn btn-primary"
            onClick={() => onNavigate('login', 'Investor')}
          >
            Login as Investor
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => onNavigate('login', 'Founder')}
          >
            Login as Founder
          </button>
        </div>
      </header>

      <section id="funded" className="social-proof-section">
        <h2 className="section-title">Projects Funded via Capitalist</h2>
        <p className="section-subtitle">
          Trusted by founders and loved by investors across industries.
        </p>
        <div className="logo-grid">
          {/* Replace these divs with actual <img> tags for logos */}
          <div className="logo-placeholder">
            <span>LOGO</span>
          </div>
          <div className="logo-placeholder">
            <span>LOGO</span>
          </div>
          <div className="logo-placeholder">
            <span>LOGO</span>
          </div>
          <div className="logo-placeholder">
            <span>LOGO</span>
          </div>
        </div>
      </section>

      <section id="features" className="features-section">
        <h2 className="section-title">The Capitalist Advantage</h2>
        <p className="section-subtitle">
          A powerful suite of tools designed for serious founders and
          intelligent investors.
        </p>
        <div className="features-grid">
          <FeatureCard
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            }
            title="Curated Investment Opportunities"
            text="Access a high-quality, vetted pipeline of startups ready for their next stage of growth."
          />
          <FeatureCard
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            }
            title="Verified Founder Submissions"
            text="Every startup is reviewed for authenticity and potential, saving you valuable time."
          />
          <FeatureCard
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            }
            title="Fast & Transparent Matchmaking"
            text="Our platform facilitates direct and meaningful connections between founders and investors."
          />
          <FeatureCard
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            }
            title="Expert Admin Approval System"
            text="A robust, multi-stage approval process ensures only the most promising ventures get listed."
          />
        </div>
      </section>

      <section className="mission-section">
        <div className="mission-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M15.5 12a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M12 20.25c-4.237.03-8.25-2.133-8.25-6.375 0-2.95 2.25-5.783 5.25-6.375m11.25 5.125c0 4.242-4.013 6.405-8.25 6.375m0-11.25s.825-.15 2.25-.15c1.425 0 2.25.15 2.25.15m-8.25 5.125c0 2.95 2.25 5.783 5.25 6.375"
            />
          </svg>
        </div>
        <h2 className="section-title">Build the Future. We'll Back You.</h2>
        <p className="mission-text">
          Every great company starts with a bold idea. Capitalist exists to find
          those game-changing founders and connect them with the capital to turn
          vision into reality.
        </p>
        <blockquote className="quote">
          "The best way to predict the future is to create it."
          <span>- Peter Drucker</span>
        </blockquote>
      </section>

      <section id="join" className="cta-section">
        <h2 className="section-title">Ready to Pitch or Invest?</h2>
        <p className="section-subtitle">
          Join our exclusive network and get access to unparalleled
          opportunities.
        </p>
        <button
          className="btn btn-cta"
          onClick={() => onNavigate('investor-request')}
        >
          Join the Waitlist Now
        </button>
      </section>

      <footer className="site-footer">
        <div className="footer-content">
          <div className="footer-main">
            <h3 className="footer-title">Capitalist</h3>
            <p>Where Startups Meet Capital.</p>
          </div>
          <div className="footer-links">
            <div>
              <h4>Navigation</h4>
              <ul>
                <li>
                  <a href="#features">Features</a>
                </li>
                <li>
                  <a href="#funded">Funded Projects</a>
                </li>
                <li>
                  <a href="#join">Join Now</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Legal</h4>
              <ul>
                <li>
                  <a href="#terms">Terms of Service</a>
                </li>
                <li>
                  <a href="#privacy">Privacy Policy</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Connect</h4>
              <div className="social-icons">
                <a href="#linkedin" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
                <a href="#twitter" aria-label="Twitter">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.616 1.922 2.397 3.337 4.509 3.375-1.883 1.474-4.248 2.354-6.821 2.354-1.8 0-3.35-.422-4.473-1.154 2.524 1.638 5.498 2.588 8.617 2.588 10.239 0 15.541-8.176 15.28-15.592l.002-.002z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Capitalist. All rights reserved.</p>
          <button
            className="btn btn-link"
            onClick={() => onNavigate('login', 'Admin')}
          >
            Admin Panel
          </button>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
