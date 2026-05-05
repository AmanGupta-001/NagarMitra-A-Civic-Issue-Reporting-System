import "./Footer.css";

const SOCIAL_LINKS = [
  {
    icon: "𝕏",
    label: "Twitter / X",
    href: "https://twitter.com/nagarmitra",
  },
  {
    icon: "📘",
    label: "Facebook",
    href: "https://facebook.com/nagarmitra",
  },
  {
    icon: "📸",
    label: "Instagram",
    href: "https://instagram.com/nagarmitra",
  },
  {
    icon: "▶️",
    label: "YouTube",
    href: "https://youtube.com/@nagarmitra",
  },
  {
    icon: "💼",
    label: "LinkedIn",
    href: "https://linkedin.com/company/nagarmitra",
  },
];

const NAV_LINKS = {
  "Quick Links": [
    { label: "Home",            page: "home"      },
    { label: "Report an Issue", page: "report"    },
    { label: "Community Feed",  page: "community" },
    { label: "About Us",        page: "about"     },
    { label: "FAQs",            page: "faqs"      },
  ],
  Services: [
    { label: "Road Maintenance",  page: "report" },
    { label: "Waste Management",  page: "report" },
    { label: "Water Supply",      page: "report" },
    { label: "Street Lighting",   page: "report" },
    { label: "Sewage & Drainage", page: "report" },
  ],
};

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  const handleSocial = (href) => {
    window.open(href, "_blank", "noopener noreferrer");
  };

  return (
    <footer className="site-footer">
      <div className="footer-top">

        {/* ── Brand ── */}
        <div className="footer-brand">
          <div className="footer-logo">
            <div className="footer-logo-icon">🏛️</div>
            <div className="footer-logo-text">
              NagarMitra
              <span>Municipal Corporation Portal</span>
            </div>
          </div>

          <p className="footer-brand-desc">
            Bridging citizens and their government through transparent, 
            accountable civic engagement. Report issues, track resolutions, 
            and help build a better city — together.
          </p>

          {/* Social icons */}
          <div className="footer-socials">
            {SOCIAL_LINKS.map((s) => (
              <button
                key={s.label}
                className="footer-social-link"
                onClick={() => handleSocial(s.href)}
                title={s.label}
                aria-label={s.label}
              >
                {s.icon}
              </button>
            ))}
          </div>
        </div>

        {/* ── Nav columns ── */}
        {Object.entries(NAV_LINKS).map(([heading, links]) => (
          <div className="footer-col" key={heading}>
            <h4>{heading}</h4>
            <ul>
              {links.map((l) => (
                <li key={l.label}>
                  <button onClick={() => onNavigate(l.page)}>
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* ── Contact ── */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          {[
            { icon: "📍", text: "Municipal Corporation Office\nMain Street, City Center" },
            { icon: "📞", text: "1800-123-456\nMon–Sat, 9 AM – 6 PM" },
            { icon: "📧", text: "support@municipalcorp.gov" },
            { icon: "🌐", text: "www.nagarmitra.gov.in" },
          ].map((c, i) => (
            <div className="footer-contact-item" key={i}>
              <span className="footer-contact-icon">{c.icon}</span>
              <span style={{ whiteSpace: "pre-line" }}>{c.text}</span>
            </div>
          ))}
        </div>
      </div>

      <hr className="footer-divider" />

      {/* ── Bottom bar ── */}
      <div className="footer-bottom">
        <p className="footer-copy">
          © {year} <strong>NagarMitra</strong> — Municipal Corporation. All rights reserved.
          Built with ❤️ for better governance.
        </p>
        <div className="footer-badges">
          <span className="footer-badge">🔒 Govt. Verified</span>
          <span className="footer-badge">🇮🇳 Made in India</span>
          <span className="footer-badge">♿ Accessible</span>
        </div>
      </div>
    </footer>
  );
}
