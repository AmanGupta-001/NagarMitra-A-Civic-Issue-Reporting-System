import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { toast } from "react-hot-toast";
import L from "leaflet";
import Navbar from "./Navbar";
import "./ReportIssue.css";

// Fix leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

function LocationPicker({ setLocation }) {
  useMapEvents({
    click(e) {
      setLocation([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
}

const CATEGORIES = [
  { value: "Potholes",       emoji: "🚧", label: "Potholes" },
  { value: "Street Lights",  emoji: "💡", label: "Street Lights" },
  { value: "Garbage",        emoji: "🗑️", label: "Garbage" },
  { value: "Sewage",         emoji: "🚰", label: "Sewage" },
  { value: "Water Supply",   emoji: "💧", label: "Water Supply" },
  { value: "Parks",          emoji: "🌳", label: "Parks" },
];

const SLA = [
  { emoji: "🚧", label: "Potholes",      days: "7 days" },
  { emoji: "💡", label: "Street Lights", days: "5 days" },
  { emoji: "🗑️", label: "Garbage",       days: "2 days" },
  { emoji: "🚰", label: "Sewage",        days: "10 days" },
  { emoji: "💧", label: "Water Supply",  days: "3 days" },
  { emoji: "🌳", label: "Parks",         days: "14 days" },
];

const TIPS = [
  `Use a clear, specific title like "Large pothole on MG Road near Metro Gate 3".`,
  "Mention nearby landmarks in the description to help field teams locate the issue faster.",
  "Click precisely on the map to drop your pin — zoom in for better accuracy.",
  "You'll get a Complaint ID once submitted. Use it to track status on the home feed.",
];

export default function ReportIssuePage({ onSubmit, onNavigate }) {
  const [title,       setTitle]       = useState("");
  const [description, setDescription] = useState("");
  const [category,    setCategory]    = useState("Potholes");
  const [location,    setLocation]    = useState(null);
  const [submitted,   setSubmitted]   = useState(false);
  const [complaintId, setComplaintId] = useState(null);
  const [errors,      setErrors]      = useState({});

  const validate = () => {
    const e = {};
    if (!title.trim())       e.title       = "Please enter an issue title.";
    if (!description.trim()) e.description = "Please describe the issue.";
    if (!location)           e.location    = "Please click the map to pin the location.";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      toast.error("Please fill in all required fields before submitting.", {
        style: {
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 600,
          fontSize: "0.88rem",
          borderRadius: "12px",
          background: "#1a1a2e",
          color: "#fff",
          border: "1px solid rgba(239,68,68,0.4)",
          padding: "14px 18px",
        },
        iconTheme: { primary: "#ef4444", secondary: "#fff" },
      });
      return;
    }
    const id = `NM-${Date.now().toString().slice(-6)}`;
    const newReport = { id: Date.now(), title, description, category, status: "Pending", action: "", location };
    onSubmit(newReport);
    setComplaintId(id);
    setSubmitted(true);
  };

  // ── Success Screen ──
  if (submitted) {
    return (
      <div className="rp-page">
        <Navbar onNavigate={onNavigate} />
        <div className="rp-success">
          <div className="rp-success-icon">✅</div>
          <h2>Report <span>Submitted!</span></h2>
          <p>
            Your complaint has been filed successfully. Our team will review
            and assign it to the relevant department shortly.
          </p>
          <div className="rp-success-id">
            Your Complaint ID: <strong>{complaintId}</strong>
          </div>
          <button className="rp-success-btn" onClick={() => onNavigate("home")}>
            🏠 Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rp-page">
      <Navbar onNavigate={onNavigate} />

      {/* ── Hero ── */}
      <section className="rp-hero">
        <div className="rp-hero-inner">
          <div className="rp-hero-text">
            <div className="rp-badge">🚨 Civic Complaint Portal</div>
            <h1>Report a <span>Civic Issue</span></h1>
            <p>
              Fill in the details below and pin the location on the map.
              Your report will be assigned to the right department and
              tracked until it's resolved.
            </p>
          </div>

          {/* Step indicator */}
          <div className="rp-steps">
            {[
              { emoji: "📝", label: "Fill Details",  active: true },
              { emoji: "📍", label: "Pin Location",  active: !!location },
              { emoji: "✅", label: "Submit",         active: false },
            ].map((s, i, arr) => (
              <>
                <div className={`rp-step ${s.active ? "active" : ""}`} key={s.label}>
                  <div className="rp-step-circle">{s.emoji}</div>
                  <span className="rp-step-label">{s.label}</span>
                </div>
                {i < arr.length - 1 && <div className="rp-step-line" key={`line-${i}`} />}
              </>
            ))}
          </div>
        </div>
      </section>

      {/* ── Body ── */}
      <div className="rp-body">

        {/* ── LEFT: Form ── */}
        <div className="rp-form-card">
          <div className="rp-form-card-header">
            <div className="rp-form-card-header-icon">📋</div>
            <div>
              <h2>Issue Details</h2>
              <p>All fields marked <span style={{ color: "#ef4444" }}>*</span> are required</p>
            </div>
          </div>

          <div className="rp-form-body">

            {/* Title */}
            <div className="rp-field">
              <label className="rp-label">Issue Title <span>*</span></label>
              <input
                className="rp-input"
                type="text"
                placeholder="e.g. Large pothole near MG Road Metro Gate"
                value={title}
                onChange={(e) => { setTitle(e.target.value); setErrors((p) => ({ ...p, title: "" })); }}
              />
              {errors.title && <p style={{ color: "#ef4444", fontSize: "0.8rem", marginTop: 4 }}>⚠ {errors.title}</p>}
            </div>

            {/* Category */}
            <div className="rp-field">
              <label className="rp-label">Category <span>*</span></label>
              <div className="rp-category-grid">
                {CATEGORIES.map((cat) => (
                  <div
                    key={cat.value}
                    className={`rp-cat-card ${category === cat.value ? "selected" : ""}`}
                    onClick={() => setCategory(cat.value)}
                  >
                    <span className="rp-cat-emoji">{cat.emoji}</span>
                    {cat.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="rp-field">
              <label className="rp-label">Description <span>*</span></label>
              <textarea
                className="rp-textarea"
                placeholder="Describe the issue in detail — severity, nearby landmarks, how long it's been present..."
                value={description}
                onChange={(e) => { setDescription(e.target.value); setErrors((p) => ({ ...p, description: "" })); }}
              />
              {errors.description && <p style={{ color: "#ef4444", fontSize: "0.8rem", marginTop: 4 }}>⚠ {errors.description}</p>}
            </div>

            <div className="rp-divider" />

            {/* Map */}
            <div className="rp-field">
              <label className="rp-label">📍 Pin Location <span>*</span></label>
              <div className="rp-map-wrap">
                <MapContainer
                  center={[28.6139, 77.209]}
                  zoom={12}
                  style={{ height: "280px", width: "100%" }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
                  />
                  <LocationPicker setLocation={(loc) => { setLocation(loc); setErrors((p) => ({ ...p, location: "" })); }} />
                  {location && <Marker position={location} />}
                </MapContainer>
              </div>
              {location ? (
                <div className="rp-location-pill">
                  📌 Pinned: {location[0].toFixed(4)}, {location[1].toFixed(4)}
                </div>
              ) : (
                <div className="rp-map-hint">
                  <span>ℹ️</span> Click anywhere on the map to drop a location pin
                </div>
              )}
              {errors.location && <p style={{ color: "#ef4444", fontSize: "0.8rem", marginTop: 6 }}>⚠ {errors.location}</p>}
            </div>

            <div className="rp-divider" />

            {/* Submit */}
            <button className="rp-submit" onClick={handleSubmit}>
              🚀 Submit Report
            </button>
          </div>
        </div>

        {/* ── RIGHT: Sidebar ── */}
        <div className="rp-sidebar">

          {/* Tips */}
          <div className="rp-info-card">
            <div className="rp-info-card-header">
              <span>💡</span>
              <h3>Tips for a Good Report</h3>
            </div>
            <div className="rp-info-card-body">
              <ul className="rp-tips">
                {TIPS.map((tip, i) => (
                  <li key={i}>
                    <span className="rp-tip-dot">{i + 1}</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* SLA */}
          <div className="rp-info-card">
            <div className="rp-info-card-header">
              <span>⏱️</span>
              <h3>Resolution Timelines</h3>
            </div>
            <div className="rp-info-card-body">
              <div className="rp-sla-list">
                {SLA.map((row, i) => (
                  <>
                    <div className="rp-sla-row" key={row.label}>
                      <span className="rp-sla-label">{row.emoji} {row.label}</span>
                      <span className="rp-sla-days">{row.days}</span>
                    </div>
                    {i < SLA.length - 1 && <div className="rp-sla-divider" key={`d-${i}`} />}
                  </>
                ))}
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="rp-info-card">
            <div className="rp-info-card-header">
              <span>📞</span>
              <h3>Need Help?</h3>
            </div>
            <div className="rp-info-card-body">
              {[
                { icon: "📞", label: "Helpline", val: "1800-123-456" },
                { icon: "📧", label: "Email",    val: "support@municipalcorp.gov" },
                { icon: "🕐", label: "Hours",    val: "Mon–Sat, 9 AM – 6 PM" },
              ].map((c) => (
                <div className="rp-contact-row" key={c.label}>
                  <div className="rp-contact-icon-wrap">{c.icon}</div>
                  <div>
                    <div className="rp-contact-label">{c.label}</div>
                    <div className="rp-contact-val">{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer style={{
        background: "#1a1a2e",
        color: "rgba(255,255,255,0.55)",
        textAlign: "center",
        padding: "28px 20px",
        fontSize: "0.85rem"
      }}>
        © 2025 <span style={{ color: "#fbbf24" }}>NagarMitra</span> — Municipal Corporation | All Rights Reserved
      </footer>
    </div>
  );
}
