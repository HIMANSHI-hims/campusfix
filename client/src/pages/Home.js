import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

// ─────────────────────────────────────────────────────────────
// 🎬 HERO VIDEO — Put your video.mp4 in client/public/ folder
// then set this to '/video.mp4'
// Set to null to use the animated particle background instead.
// ─────────────────────────────────────────────────────────────
const HERO_VIDEO = '/video.mp4'; // ← change this path

const HERO_SLIDES = [
  { text: "A well-maintained campus is a reflection of a community that cares.", sub: "Report. Track. Resolve." },
  { text: "Every issue reported is a step towards a better learning environment.", sub: "Your voice matters." },
  { text: "Together, we build the campus we deserve.", sub: "Join the movement." },
  { text: "Don't just notice problems – fix them.", sub: "Be the change on campus." },
];

// ─────────────────────────────────────────────────────────────
// 📸 GALLERY IMAGES — Replace these URLs with your own photos!
//
// Option A: Use a hosted URL
//   url: 'https://your-server.com/images/photo1.jpg'
//
// Option B: Put images in client/public/images/ folder and use:
//   url: '/images/photo1.jpg'
//
// Option C: Put images in client/src/ and import them:
//   import photo1 from '../assets/photo1.jpg'  ← top of file
//   then use:  url: photo1
// ─────────────────────────────────────────────────────────────
const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
    label: 'Academic Block'          // ← change label too
  },
  {
    url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
    label: 'Campus Grounds'
  },
  {
    url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
    label: 'Library & Study Hall'
  },
];

const stats = [
  { value: '1,200+', label: 'Issues Resolved' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '< 48h', label: 'Avg Response Time' },
  { value: '3', label: 'Campuses Covered' },
];

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [fade, setFade] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef();

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setQuoteIdx(i => (i + 1) % quotes.length);
        setFade(true);
      }, 500);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCTA = () => {
    if (user) {
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } else {
      navigate('/auth');
    }
  };

  return (
    <div className="home">
      {/* Navbar */}
      <nav className={`home-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="home-nav-logo">⚡ Campus<b>Fix</b></div>
        <div className="home-nav-links">
          <a href="#about">About</a>
          <a href="#gallery">Campus</a>
          <a href="#features">Features</a>
          <button className="btn btn-primary" onClick={handleCTA}>
            {user ? 'Go to Dashboard' : 'Get Started →'}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="home-hero" ref={heroRef}>
        <div className="hero-bg">
          {/* Video background — shows if HERO_VIDEO is set */}
          {HERO_VIDEO && (
            <video
              className="hero-video-bg"
              src={HERO_VIDEO}
              autoPlay
              loop
              muted
              playsInline
            />
          )}
          <div className="hero-grid" />
          <div className="hero-orb orb1" />
          <div className="hero-orb orb2" />
          <div className="hero-orb orb3" />
          <div className="hero-particles">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="particle" style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${6 + Math.random() * 6}s`
              }} />
            ))}
          </div>
        </div>

        <div className="hero-content">
          <div className="hero-badge fade-in-up">
            <span className="hero-badge-dot" />
            Campus Civic Issue Tracker
          </div>

          <div className={`hero-quote-wrap ${fade ? 'visible' : 'hidden'}`}>
            <h1 className="hero-title">{quotes[quoteIdx].text}</h1>
            <p className="hero-sub">{quotes[quoteIdx].sub}</p>
          </div>

          <div className="hero-actions fade-in-up" style={{ animationDelay: '0.4s' }}>
            <button className="btn btn-primary hero-cta" onClick={handleCTA}>
              {user ? '→ Open Dashboard' : '→ Get Started Free'}
            </button>
            <a href="#about" className="btn btn-outline">Learn More</a>
          </div>

          <div className="hero-dots">
            {quotes.map((_, i) => (
              <button
                key={i}
                className={`hero-dot ${i === quoteIdx ? 'active' : ''}`}
                onClick={() => { setQuoteIdx(i); setFade(true); }}
              />
            ))}
          </div>
        </div>

        <div className="hero-scroll-hint">
          <div className="scroll-arrow" />
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar">
        {stats.map((s, i) => (
          <div key={i} className="stat-item">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* Gallery */}
      <section className="home-gallery" id="gallery">
        <div className="section-header">
          <span className="section-tag">Our Campus</span>
          <h2>The Space We're Improving</h2>
          <p>Dedicated to keeping every corner of campus in perfect condition</p>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((img, i) => (
            <div key={i} className="gallery-card" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="gallery-img-wrap">
                <img src={img.url} alt={img.label} loading="lazy" />
                <div className="gallery-overlay">
                  <span>{img.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="home-about" id="about">
        <div className="about-inner">
          <div className="about-text">
            <span className="section-tag">About CampusFix</span>
            <h2>Empowering Every Student & Staff Member</h2>
            <p>
              CampusFix is a real-time civic issue tracking platform built for college communities.
              Whether it's a broken light, an unclean classroom, a clogged drain, or a faulty network
              connection — you can report it, track it, and see it resolved.
            </p>
            <p>
              Our transparent system connects students and staff directly with campus administration,
              ensuring faster response times and a better campus experience for everyone.
            </p>
            <div className="about-features-list">
              {['Real-time issue tracking', 'Unique tracking ID for every report', 'Role-based access control', 'Priority-based urgency system'].map((f, i) => (
                <div key={i} className="about-feature-item">
                  <span className="af-check">✓</span> {f}
                </div>
              ))}
            </div>
          </div>
          <div className="about-visual">
            <div className="av-card av1">
              <div className="av-icon">📋</div>
              <div>
                <div className="av-title">Report an Issue</div>
                <div className="av-desc">Submit with location, category & urgency</div>
              </div>
            </div>
            <div className="av-card av2">
              <div className="av-icon">🔍</div>
              <div>
                <div className="av-title">Track Progress</div>
                <div className="av-desc">Use your unique ID to monitor status</div>
              </div>
            </div>
            <div className="av-card av3">
              <div className="av-icon">✅</div>
              <div>
                <div className="av-title">Issue Resolved</div>
                <div className="av-desc">Admin marks complete, you get notified</div>
              </div>
            </div>
            <div className="av-connector" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="home-features" id="features">
        <div className="section-header">
          <span className="section-tag">Features</span>
          <h2>Everything You Need</h2>
        </div>
        <div className="features-grid">
          {[
            { icon: '⚡', title: 'Instant Reporting', desc: 'Submit issues in seconds with categorized forms for electrical, plumbing, cleanliness, IT and more.' },
            { icon: '🎯', title: 'Priority Tracking', desc: 'Issues are tagged Low, Medium, High or Critical so the admin team can act accordingly.' },
            { icon: '🔒', title: 'Role-Based Access', desc: 'Students, Staff and Admins each have dedicated portals with appropriate permissions.' },
            { icon: '📊', title: 'Admin Dashboard', desc: 'Comprehensive issue management with filters, status updates, and resolution tracking.' },
            { icon: '💬', title: 'Feedback System', desc: 'Share your experience and help us continuously improve the campus maintenance process.' },
            { icon: '📍', title: 'Location Tagging', desc: 'Pinpoint exactly where an issue occurred so maintenance teams can find it fast.' },
          ].map((f, i) => (
            <div key={i} className="feature-card" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="home-cta-banner">
        <div className="cta-glow" />
        <h2>Ready to Make Your Campus Better?</h2>
        <p>Join hundreds of students and staff already using CampusFix</p>
        <button className="btn btn-primary" style={{ fontSize: '1rem', padding: '14px 32px' }} onClick={handleCTA}>
          {user ? 'Go to Dashboard →' : 'Create Free Account →'}
        </button>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-logo">⚡ Campus<b>Fix</b></div>
        <p>© 2024 CampusFix. Built for better campuses.</p>
      </footer>
    </div>
  );
}
