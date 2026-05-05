import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import "./HomePage1.css";
import img1 from './assets/img1.webp';
import img2 from './assets/img2.webp';
import img3 from './assets/img3.webp';
import img4 from './assets/img4.webp';
import img5 from './assets/img5.jpg';
import img6 from './assets/img6.jpg';

export default function HomePage({ onNavigate, reports }) {
  const [sortedReports, setSortedReports] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: 'ease-out-quart' });
  }, []);

  useEffect(() => {
    const sorted = [...reports].sort((a, b) => b.id - a.id);
    setSortedReports(sorted);
  }, [reports]);

  const getStatusClass = (status) => {
    if (status === "Resolved") return "status-badge status-resolved";
    if (status === "In Progress") return "status-badge status-progress";
    return "status-badge status-pending";
  };

  return (
    <div className="home-container">
      <Navbar onNavigate={onNavigate} />

      {/* ── Hero ── */}
      <header className="hero">
        <div className="hero-content" data-aos="fade-up" data-aos-duration="1000">
          <div className="hero-badge">Live Civic Portal</div>
          <h1>
            Your City, <span>Your Voice</span>
          </h1>
          <p>
            Report potholes, garbage, sewage, and street light issues directly to the Municipal
            Corporation. Every complaint is tracked until it's resolved.
          </p>
          <div className="hero-actions">
            <button className="btn-hero-primary" onClick={() => onNavigate("report")}>
              🚨 Report an Issue
            </button>
            <button className="btn-hero-secondary" onClick={() => onNavigate("about")}>
              Learn More
            </button>
          </div>
        </div>

        <div className="hero-scroll">
          <div className="scroll-dot" />
          Scroll
        </div>
      </header>

      {/* ── Statistics ── */}
      <section className="statistics" data-aos="fade-up">
        <span className="section-label">Live Dashboard</span>
        <h2 className="section-heading">Report <em>Statistics</em></h2>
        <p>Real-time numbers from your community</p>

        <div className="stats-grid">
          <div className="stat-card" data-aos="fade-up" data-aos-delay="0">
            <span className="stat-icon">📋</span>
            <h3>Total Reports</h3>
            <p>{reports.length}</p>
          </div>
          <div className="stat-card" data-aos="fade-up" data-aos-delay="100">
            <span className="stat-icon">⚙️</span>
            <h3>In Progress</h3>
            <p>{reports.filter(r => r.status === "In Progress").length}</p>
          </div>
          <div className="stat-card" data-aos="fade-up" data-aos-delay="200">
            <span className="stat-icon">✅</span>
            <h3>Resolved</h3>
            <p>{reports.filter(r => r.status === "Resolved").length}</p>
          </div>
        </div>
      </section>

      {/* ── Feed ── */}
      <section className="feed" data-aos="fade-up">
        <div className="feed-header">
          <span className="section-label">Community Feed</span>
          <h2 className="section-heading">Recent <em>Reports</em></h2>
          <p style={{ color: 'var(--ink-light)', fontSize: '0.92rem', marginTop: 6 }}>
            The latest civic issues filed by residents in your area.
          </p>
        </div>

        {sortedReports.length === 0 ? (
          <div className="feed-empty">
            <p style={{ fontSize: '2rem', marginBottom: 12 }}>📭</p>
            <p>No reports yet. Be the first to contribute to your community!</p>
            <button
              onClick={() => onNavigate("report")}
              style={{
                marginTop: 16, padding: '11px 28px',
                background: 'linear-gradient(135deg,#f97316,#fbbf24)',
                color: 'white', border: 'none', borderRadius: 10,
                fontFamily: 'inherit', fontSize: '0.95rem', fontWeight: 700,
                cursor: 'pointer', width: 'auto'
              }}
            >
              🚨 Report an Issue
            </button>
          </div>
        ) : (
          <>
            <div className="feed-grid">
              {sortedReports.slice(0, 3).map((report, i) => (
                <div className="report-card" key={report.id} data-aos="fade-up" data-aos-delay={i * 60}>
                  <h3>{report.title}</h3>
                  <p style={{ marginBottom: 12, fontSize: '0.88rem', color: 'var(--ink-light)' }}>{report.description}</p>
                  <p><strong>Category:</strong> {report.category}</p>
                  <p>
                    <strong>Status:</strong>{" "}
                    <span className={getStatusClass(report.status)}>{report.status}</span>
                  </p>
                  <p>
                    <strong>Location:</strong>{" "}
                    {report.location
                      ? `${report.location[0].toFixed(3)}, ${report.location[1].toFixed(3)}`
                      : "Not specified"}
                  </p>
                  {report.action && (
                    <p><strong>Admin Notes:</strong> {report.action}</p>
                  )}
                </div>
              ))}
            </div>

            {/* View All Button */}
            <div style={{ textAlign: 'center', marginTop: 40 }}>
              {sortedReports.length > 3 && (
                <p style={{ color: 'var(--ink-light)', fontSize: '0.88rem', marginBottom: 14 }}>
                  Showing 3 of {sortedReports.length} reports
                </p>
              )}
              <button
                onClick={() => onNavigate("community")}
                style={{
                  padding: '13px 36px',
                  background: 'linear-gradient(135deg,#f97316,#fbbf24)',
                  color: 'white', border: 'none', borderRadius: 12,
                  fontFamily: 'inherit', fontSize: '1rem', fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: '0 8px 24px rgba(249,115,22,0.35)',
                  transition: 'all 0.3s ease',
                  width: 'auto',
                }}
                onMouseOver={e => e.target.style.transform = 'translateY(-2px)'}
                onMouseOut={e  => e.target.style.transform = 'translateY(0)'}
              >
                📡 View Full Community Feed
              </button>
            </div>
          </>
        )}
      </section>


      {/* ── About ── */}
      <section className="about" data-aos="fade-up">
        <div className="about-inner">
          <span className="section-label" style={{ background: 'rgba(251,191,36,0.15)', color: '#fbbf24' }}>
            Who We Are
          </span>
          <h2>Building a <em>Transparent</em> City Together</h2>
          <p>
            The Municipal Corporation is committed to open governance and civic engagement.
            Through this portal, citizens can report issues, track their status, and see
            real-time updates — creating accountability at every step.
          </p>

          <div className="about-pillars">
            <div className="pillar">
              <span className="pillar-icon">🔍</span>
              <h4>Transparent</h4>
              <p>Every report is publicly visible and tracked end-to-end.</p>
            </div>
            <div className="pillar">
              <span className="pillar-icon">⚡</span>
              <h4>Responsive</h4>
              <p>Issues are assigned and actioned within defined SLAs.</p>
            </div>
            <div className="pillar">
              <span className="pillar-icon">🤝</span>
              <h4>Collaborative</h4>
              <p>Citizens and officials work together toward solutions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="services" data-aos="fade-up">
        <div className="services-inner">
          <div className="services-header">
            <span className="section-label">What We Handle</span>
            <h2 className="section-heading">Our <em>Services</em></h2>
          </div>
          <div className="service-grid">
            {[
              { img: img1, label: "🚧 Road Maintenance" },
              { img: img2, label: "🗑️ Waste Management" },
              { img: img3, label: "💧 Water Supply" },
              { img: img4, label: "🌳 Parks & Recreation" },
              { img: img5, label: "💡 Street Lighting" },
              { img: img6, label: "🚰 Sewage Management" },
            ].map(({ img, label }, i) => (
              <div className="service-card" key={i} data-aos="fade-up" data-aos-delay={i * 60}>
                <img src={img} alt={label} />
                <p>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="how-it-works" data-aos="fade-up">
        <div className="how-it-works-inner">
          <div className="hiw-header">
            <span className="section-label">The Process</span>
            <h2 className="section-heading">How It <em>Works</em></h2>
          </div>
          <div className="steps">
            <div className="step" data-aos="fade-up" data-aos-delay="0">
              <div className="step-num">1</div>
              <h3>Report</h3>
              <p>Select the issue type, drop a pin on the map, and add photos or details.</p>
            </div>
            <div className="step" data-aos="fade-up" data-aos-delay="150">
              <div className="step-num">2</div>
              <h3>Review</h3>
              <p>Our team verifies the issue and assigns it to the relevant department.</p>
            </div>
            <div className="step" data-aos="fade-up" data-aos-delay="300">
              <div className="step-num">3</div>
              <h3>Resolve</h3>
              <p>Field workers take action and post updates until the issue is closed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="contact" data-aos="fade-up">
        <div className="contact-inner">
          <div className="contact-header">
            <span className="section-label">Get In Touch</span>
            <h2 className="section-heading">Contact <em>Us</em></h2>
          </div>
          <div className="contact-grid">
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <h4>Address</h4>
              <p>Municipal Corporation Office<br />Main Street, City Center</p>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <h4>Helpline</h4>
              <p>1800-123-456<br />Mon–Sat, 9 AM–6 PM</p>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <h4>Email</h4>
              <p>support@municipalcorp.gov</p>
            </div>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
