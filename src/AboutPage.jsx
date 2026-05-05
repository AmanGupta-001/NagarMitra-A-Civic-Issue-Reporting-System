import { useEffect } from "react";
import Navbar from "./Navbar";
import AOS from "aos";
import "aos/dist/aos.css";
import "./AboutPage.css";

const HOW_TO_USE = [
  {
    tag: "Step 1 · Get Started",
    title: "Create Your Account",
    body: (
      <>
        Click <strong>Register</strong> in the top navigation bar. Enter your
        name, mobile number, email address, and ward/locality. Verify your
        mobile via OTP and you're in — takes under 2 minutes.
      </>
    ),
    emoji: "👤",
  },
  {
    tag: "Step 2 · Report",
    title: "Submit a Civic Issue",
    body: (
      <>
        Hit <strong>Report an Issue</strong> from the home page. Choose the
        category (Pothole, Garbage, Water, Lighting…), write a short
        description, drop a pin on the map to mark the exact location, and
        optionally attach a photo. Submit — you'll instantly receive a unique{" "}
        <strong>Complaint ID</strong>.
      </>
    ),
    emoji: "📝",
  },
  {
    tag: "Step 3 · Track",
    title: "Watch Your Report Move",
    body: (
      <>
        Log in and visit <strong>My Reports</strong> or check the public
        Community Feed on the home page. Each complaint shows one of three
        statuses: <strong>Pending</strong> (filed, awaiting review),{" "}
        <strong>In Progress</strong> (assigned to a department), or{" "}
        <strong>Resolved</strong> (work completed).
      </>
    ),
    emoji: "📍",
  },
  {
    tag: "Step 4 · Engage",
    title: "Stay Informed & Give Feedback",
    body: (
      <>
        Once your issue is marked <strong>Resolved</strong>, you can rate the
        response and leave feedback. Your input directly improves how the
        Municipal Corporation prioritises future work. You can also check the
        live statistics dashboard on the home page to see your ward's overall
        progress.
      </>
    ),
    emoji: "⭐",
  },
  {
    tag: "Need Help?",
    title: "Reach Our Support Team",
    body: (
      <>
        Browse the <strong>FAQs</strong> page for instant answers. Still stuck?
        Call our toll-free helpline <strong>1800-123-456</strong> (Mon–Sat,
        9 AM–6 PM) or email{" "}
        <strong>support@municipalcorp.gov</strong>. Our team responds within
        one working day.
      </>
    ),
    emoji: "🤝",
  },
];

const PILLARS = [
  { emoji: "🔍", title: "Transparency", desc: "Every report is publicly visible and tracked end-to-end so citizens always know what's happening." },
  { emoji: "⚡", title: "Responsiveness", desc: "Issues are assigned within SLA timelines and field teams are notified in real time." },
  { emoji: "🤝", title: "Collaboration", desc: "Citizens and officials work hand-in-hand, sharing information and updates at every step." },
  { emoji: "🔒", title: "Data Security", desc: "Your personal data is encrypted and processed under Government of India privacy guidelines." },
];

const VALUES = [
  { icon: "🏛️", title: "Citizen First", desc: "Every feature is designed around the needs of the citizen — not the bureaucracy. Simplicity, speed, and clarity are our design principles." },
  { icon: "📊", title: "Accountability", desc: "Public dashboards show live complaint statistics so the community can hold the administration accountable without raising a single form." },
  { icon: "🌱", title: "Continuous Improvement", desc: "Feedback from resolved complaints is reviewed monthly to refine SLAs, staffing, and service priorities across all wards." },
];

export default function AboutPage({ onNavigate }) {
  useEffect(() => {
    AOS.init({ duration: 850, once: true, easing: "ease-out-quart" });
  }, []);

  return (
    <div className="about-page">
      <Navbar onNavigate={onNavigate} />

      {/* ── Hero ── */}
      <section className="about-hero">
        <div className="about-hero-inner" data-aos="fade-up">
          <div className="about-badge">🏛️ About NagarMitra</div>
          <h1>
            Building a <span>Transparent</span> City Together
          </h1>
          <p>
            NagarMitra is the official civic engagement portal of the Municipal
            Corporation — designed to bridge the gap between citizens and their
            government through technology, accountability, and open governance.
          </p>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="about-mission">
        <div className="about-mission-inner">
          <div className="mission-text" data-aos="fade-right">
            <span className="section-label">Our Mission</span>
            <h2 className="section-heading">
              Empowering <em>Citizens</em>,<br />Improving <em>Cities</em>
            </h2>
            <p>
              Founded on the belief that local government works best when it
              listens, NagarMitra provides every resident with a direct,
              trackable channel to report civic issues and see them resolved.
            </p>
            <p>
              We handle everything from pothole complaints and garbage
              collection to water supply disruptions and broken street lights —
              routing each report to the right department automatically and
              keeping citizens updated at every stage.
            </p>
            <p>
              Our goal is simple: <strong>no complaint should fall through the cracks.</strong>
            </p>
          </div>

          <div className="mission-visual" data-aos="fade-left" data-aos-delay="100">
            {[
              { num: "12K+", label: "Issues Reported" },
              { num: "87%", label: "Resolution Rate" },
              { num: "6", label: "Service Categories" },
              { num: "48h", label: "Avg. Response Time" },
            ].map((s) => (
              <div className="mission-stat" key={s.label}>
                <span className="mission-stat-num">{s.num}</span>
                <span className="mission-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Core Pillars ── */}
      <section className="about-pillars-section">
        <div className="pillars-inner">
          <div className="pillars-header" data-aos="fade-up">
            <span className="section-label">What Drives Us</span>
            <h2 className="section-heading">Our Core <em>Pillars</em></h2>
          </div>
          <div className="pillars-grid">
            {PILLARS.map((p, i) => (
              <div
                className="pillar-card"
                key={p.title}
                data-aos="fade-up"
                data-aos-delay={i * 80}
              >
                <span className="pillar-emoji">{p.emoji}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How to Use ── */}
      <section className="how-to-use">
        <div className="how-to-use-inner">
          <div className="htu-header" data-aos="fade-up">
            <span className="section-label">Getting Started</span>
            <h2 className="section-heading">
              How to Use <em>NagarMitra</em>
            </h2>
            <p>
              From registration to resolution — here's exactly how the portal
              works, step by step.
            </p>
          </div>

          <div className="htu-steps">
            {HOW_TO_USE.map((step, i) => (
              <div
                className="htu-step"
                key={i}
                data-aos="fade-up"
                data-aos-delay={i * 80}
              >
                <div className="htu-num">{step.emoji}</div>
                <div className="htu-content">
                  <span className="htu-tag">{step.tag}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="about-values">
        <div className="about-values-inner">
          <div className="values-header" data-aos="fade-up">
            <span className="section-label">Why It Matters</span>
            <h2 className="section-heading">
              What We <em>Stand For</em>
            </h2>
          </div>
          <div className="values-grid">
            {VALUES.map((v, i) => (
              <div
                className="value-card"
                key={v.title}
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <span className="value-icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta">
        <div className="about-cta-inner" data-aos="fade-up">
          <h2>
            Ready to make your <em>city better?</em>
          </h2>
          <p>
            Join thousands of citizens who are already using NagarMitra to
            report issues, track resolutions, and hold their local government
            accountable.
          </p>
          <div className="about-cta-btns">
            <button
              className="btn-cta-primary"
              onClick={() => onNavigate("register")}
            >
              🚀 Get Started — It's Free
            </button>
            <button
              className="btn-cta-secondary"
              onClick={() => onNavigate("faqs")}
            >
              ❓ Browse FAQs
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="about-footer">
        <p>
          © 2025 <span>NagarMitra</span> — Municipal Corporation | All Rights
          Reserved
        </p>
      </footer>
    </div>
  );
}
