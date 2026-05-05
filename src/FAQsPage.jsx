import { useState } from "react";
import Navbar from "./Navbar";
import "./FAQsPage.css";

const FAQ_DATA = [
  {
    category: "🏛️ General Services",
    items: [
      {
        q: "What services does the Municipal Corporation provide?",
        a: "The Municipal Corporation provides a wide range of civic services including road maintenance, waste management, water supply, street lighting, sewage management, and parks & recreation. You can report issues related to any of these services through this portal.",
      },
      {
        q: "How do I register a complaint or report an issue?",
        a: "Click the 'Report an Issue' button on the home page or select 'Report Issue' from the navigation menu. Fill in the details — category, description, and location — and submit. You will receive a complaint ID to track your report.",
      },
      {
        q: "What are the working hours of the Municipal Corporation office?",
        a: "Our offices are open Monday to Saturday, 9:00 AM to 6:00 PM. However, this online portal is available 24/7 so you can file complaints and track status at any time.",
      },
      {
        q: "Is there a helpline I can call for urgent civic issues?",
        a: "Yes. You can reach our helpline at 1800-123-456 (toll-free) Monday to Saturday between 9 AM and 6 PM. For emergencies such as water pipe bursts or road cave-ins, please call the emergency line at 1800-999-000.",
      },
    ],
  },
  {
    category: "📋 Complaint Tracking",
    items: [
      {
        q: "How can I track the status of my complaint?",
        a: "Once you submit a complaint, you'll receive a unique Complaint ID. You can log in to your account and view the status — Pending, In Progress, or Resolved — in the 'My Reports' section or on the public community feed on the home page.",
      },
      {
        q: "How long does it take to resolve a complaint?",
        a: "Resolution times vary by category. Minor issues like potholes or street light outages are typically addressed within 7 working days. Major infrastructure issues such as sewage line repairs may take up to 30 working days. All timelines are tracked under our SLA policy.",
      },
      {
        q: "What happens after I submit a report?",
        a: "After submission, your report is reviewed by our team, verified, and assigned to the relevant department. You can follow real-time status updates on the portal. The assigned officer may contact you for additional details if required.",
      },
      {
        q: "Can I withdraw or edit my complaint after submitting?",
        a: "You can edit the description or add more details to your complaint within 24 hours of submission by logging into your account. If you wish to withdraw a complaint, please contact support at support@municipalcorp.gov with your Complaint ID.",
      },
    ],
  },
  {
    category: "💳 Payments & Taxes",
    items: [
      {
        q: "How do I pay my property tax online?",
        a: "Navigate to the 'Services' section and select 'Property Tax'. Enter your Property ID, verify the details, and proceed to payment via net banking, UPI, credit/debit card, or challan. A receipt will be emailed to you immediately upon successful payment.",
      },
      {
        q: "What documents are needed to apply for a trade licence?",
        a: "To apply for a trade licence, you need: proof of ownership or lease of premises, identity proof (Aadhaar/PAN), passport-size photographs, NOC from fire department (if applicable), and a filled application form. Upload all documents digitally through the portal.",
      },
      {
        q: "Are there penalties for late payment of municipal taxes?",
        a: "Yes, a penalty of 2% per month is levied on unpaid dues beyond the due date. We recommend setting up auto-reminders via the portal. Penalty waivers are available in special circumstances — please write to finance@municipalcorp.gov.",
      },
    ],
  },
  {
    category: "🔐 Account & Portal",
    items: [
      {
        q: "How do I create an account on this portal?",
        a: "Click 'Register' on the navigation bar. Provide your name, mobile number, email, and address. An OTP will be sent to your mobile for verification. Once verified, your account is active and you can begin filing complaints.",
      },
      {
        q: "I forgot my password. How do I reset it?",
        a: "Click 'Login' and then select 'Forgot Password'. Enter your registered email or mobile number. You'll receive a password reset link via email or an OTP via SMS. Follow the instructions to set a new password.",
      },
      {
        q: "Is my personal data safe on this portal?",
        a: "Yes. We adhere to the Government of India's data protection guidelines. Your personal information is encrypted and never shared with third parties. Complaint data may be visible publicly (anonymised) to promote transparency in governance.",
      },
      {
        q: "Can I use this portal without creating an account?",
        a: "You can view the community feed and public complaint statuses without an account. However, to file a complaint, track your own reports, or receive updates, you must register and log in.",
      },
    ],
  },
  {
    category: "🗑️ Sanitation & Waste",
    items: [
      {
        q: "What is the schedule for garbage collection in my area?",
        a: "Garbage collection schedules vary by ward. You can look up your ward's schedule under the 'Waste Management' section in Services. Domestic waste is collected daily in most urban areas; wet and dry waste must be segregated as per municipal guidelines.",
      },
      {
        q: "How do I report illegal dumping or overflowing dustbins?",
        a: "Use the 'Report an Issue' form and select 'Waste Management' as the category. Describe the problem, pin the location on the map, and optionally attach a photo. Our sanitation team will dispatch personnel within 48 hours.",
      },
    ],
  },
];

export default function FAQsPage({ onNavigate }) {
  const [openIndex, setOpenIndex] = useState(null);
  const [search, setSearch] = useState("");

  const toggle = (key) => setOpenIndex(openIndex === key ? null : key);

  // Filter FAQs based on search
  const filtered = FAQ_DATA.map((cat) => ({
    ...cat,
    items: cat.items.filter(
      (item) =>
        item.q.toLowerCase().includes(search.toLowerCase()) ||
        item.a.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((cat) => cat.items.length > 0);

  const totalResults = filtered.reduce((sum, cat) => sum + cat.items.length, 0);

  return (
    <div className="faqs-page">
      <Navbar onNavigate={onNavigate} />

      {/* ── Hero ── */}
      <section className="faqs-hero">
        <div className="faqs-hero-inner">
          <div className="faqs-badge">❓ Help Centre</div>
          <h1>
            Frequently Asked <span>Questions</span>
          </h1>
          <p>
            Find answers to common queries about civic services, complaints,
            payments, and your account on the NagarMitra portal.
          </p>
        </div>
      </section>

      {/* ── Search ── */}
      <div className="faqs-search-wrap">
        <div className="faqs-search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search questions…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* ── Accordion Body ── */}
      <div className="faqs-body">
        {filtered.length === 0 ? (
          <div className="faqs-no-results">
            <span>🤷</span>
            No results found for "<strong>{search}</strong>"
          </div>
        ) : (
          filtered.map((cat) =>
            cat.items.map((item, i) => {
              const key = `${cat.category}-${i}`;
              const isOpen = openIndex === key;
              return (
                <div key={key}>
                  {i === 0 && (
                    <div className="faqs-category-label">{cat.category}</div>
                  )}
                  <div className={`faq-item ${isOpen ? "open" : ""}`}>
                    <button
                      className="faq-question"
                      onClick={() => toggle(key)}
                      aria-expanded={isOpen}
                    >
                      {item.q}
                      <span className="faq-icon">+</span>
                    </button>
                    <div className="faq-answer">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })
          )
        )}
      </div>

      {/* ── CTA ── */}
      <section className="faqs-cta">
        <div className="faqs-cta-inner">
          <h2>
            Still have <em>questions?</em>
          </h2>
          <p>
            Our support team is available Monday–Saturday, 9 AM to 6 PM. Reach
            out and we'll be happy to help.
          </p>
          <button
            className="faqs-cta-btn"
            onClick={() => onNavigate("home")}
          >
            📞 Contact Us
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="faqs-footer">
        <p>
          © 2025 <span>NagarMitra</span> — Municipal Corporation | All Rights
          Reserved
        </p>
      </footer>
    </div>
  );
}
