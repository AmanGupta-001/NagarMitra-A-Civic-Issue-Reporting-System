import { useState } from "react";
import Navbar from "./Navbar";
import "./ProfilePage.css";

const CATEGORY_ICONS = {
  "Potholes":      "🚧",
  "Street Lights": "💡",
  "Garbage":       "🗑️",
  "Sewage":        "🚰",
  "Water Supply":  "💧",
  "Parks":         "🌳",
};

function statusKey(s) {
  if (s === "Resolved")    return "resolved";
  if (s === "In Progress") return "progress";
  return "pending";
}

function timeAgo(id) {
  const ms   = Date.now() - id;
  const mins = Math.floor(ms / 60000);
  if (mins < 1)  return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24)  return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

const STATUS_TABS = ["All", "Pending", "In Progress", "Resolved"];

export default function ProfilePage({ currentUser, reports, onNavigate, onLogout }) {
  const [activeTab, setActiveTab] = useState("All");

  // Filter to only this user's reports
  const myReports = reports.filter((r) => r.submittedBy === currentUser.username);

  // Further filter by tab
  const displayed = activeTab === "All"
    ? myReports
    : myReports.filter((r) => r.status === activeTab);

  const total    = myReports.length;
  const pending  = myReports.filter((r) => r.status === "Pending").length;
  const progress = myReports.filter((r) => r.status === "In Progress").length;
  const resolved = myReports.filter((r) => r.status === "Resolved").length;

  // Initials for avatar
  const initials = currentUser.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="profile-page">
      <Navbar onNavigate={onNavigate} currentUser={currentUser} onLogout={onLogout} />

      {/* ── Hero ── */}
      <section className="profile-hero">
        <div className="profile-hero-inner">
          <div className="profile-avatar-wrap">
            <div className="profile-avatar">{initials}</div>
            <div className="profile-online-dot" />
          </div>
          <div className="profile-hero-text">
            <div className="profile-hero-badge">👤 Citizen Profile</div>
            <h1 className="profile-hero-name">{currentUser.name}</h1>
            <p className="profile-hero-email">@{currentUser.username} · {currentUser.email}</p>
          </div>
        </div>
      </section>

      {/* ── Body ── */}
      <div className="profile-body">

        {/* ── LEFT: Info Card ── */}
        <div>
          <div className="profile-info-card">
            <div className="profile-info-header">
              <span>📋</span>
              <h3>Account Details</h3>
            </div>
            <div className="profile-info-body">
              {[
                { icon: "👤", label: "Full Name",  val: currentUser.name     },
                { icon: "🔑", label: "Username",   val: currentUser.username  },
                { icon: "📧", label: "Email",      val: currentUser.email     },
                { icon: "📍", label: "Ward / Area", val: currentUser.ward || "Not specified" },
                { icon: "📅", label: "Member Since", val: currentUser.joined  },
              ].map((row) => (
                <div className="profile-info-row" key={row.label}>
                  <div className="profile-info-icon">{row.icon}</div>
                  <div>
                    <div className="profile-info-label">{row.label}</div>
                    <div className="profile-info-val">{row.val}</div>
                  </div>
                </div>
              ))}

              {/* Stat pills */}
              <div className="profile-stat-pills">
                {[
                  { cls: "total",    num: total,    label: "Total"    },
                  { cls: "pending",  num: pending,  label: "Pending"  },
                  { cls: "progress", num: progress, label: "Progress" },
                  { cls: "resolved", num: resolved, label: "Resolved" },
                ].map((s) => (
                  <div className={`profile-stat-pill ${s.cls}`} key={s.cls}>
                    <span className="profile-stat-pill-num">{s.num}</span>
                    <span className="profile-stat-pill-label">{s.label}</span>
                  </div>
                ))}
              </div>

              <button
                className="profile-logout-btn"
                onClick={onLogout}
              >
                🚪 Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Reports ── */}
        <div className="profile-reports-section">
          <div className="profile-section-header">
            <h2 className="profile-section-title">
              My <em>Reports</em>
            </h2>
            <div className="profile-filter-tabs">
              {STATUS_TABS.map((tab) => (
                <button
                  key={tab}
                  className={`profile-filter-tab ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === "Pending"     && "🔴 "}
                  {tab === "In Progress" && "🟡 "}
                  {tab === "Resolved"    && "🟢 "}
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {displayed.length === 0 ? (
            <div className="profile-empty">
              <span className="profile-empty-icon">
                {myReports.length === 0 ? "📭" : "🔍"}
              </span>
              <h3>
                {myReports.length === 0
                  ? "No reports yet"
                  : `No ${activeTab.toLowerCase()} reports`}
              </h3>
              <p>
                {myReports.length === 0
                  ? "You haven't filed any civic complaints yet."
                  : "Try switching to a different status tab."}
              </p>
              {myReports.length === 0 && (
                <button
                  className="profile-empty-btn"
                  onClick={() => onNavigate("report")}
                >
                  🚨 Report an Issue
                </button>
              )}
            </div>
          ) : (
            <div className="profile-report-list">
              {displayed
                .slice()
                .sort((a, b) => b.id - a.id)
                .map((report) => {
                  const sk   = statusKey(report.status);
                  const icon = CATEGORY_ICONS[report.category] || "📋";
                  return (
                    <div className="profile-report-card" key={report.id}>
                      <div className="profile-report-card-top">
                        <div>
                          <p className="profile-report-title">{report.title}</p>
                          <div className="profile-report-meta">
                            <span className="profile-cat-tag">{icon} {report.category}</span>
                            <span className="profile-time">🕐 {timeAgo(report.id)}</span>
                            <span className="profile-time">
                              📍{" "}
                              {report.location
                                ? `${report.location[0].toFixed(3)}, ${report.location[1].toFixed(3)}`
                                : "No location"}
                            </span>
                          </div>
                        </div>
                        <span className={`profile-status ${sk}`}>
                          {report.status === "Resolved"    && "✅ "}
                          {report.status === "In Progress" && "⚙️ "}
                          {report.status === "Pending"     && "🔴 "}
                          {report.status}
                        </span>
                      </div>
                      <div className="profile-report-body">
                        <p className="profile-report-desc">{report.description}</p>
                        {report.action && (
                          <div className="profile-admin-note">
                            🛠️ <span><strong>Admin update:</strong> {report.action}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>

      <footer className="profile-footer">
        <p>© 2025 <span>NagarMitra</span> — Municipal Corporation | All Rights Reserved</p>
      </footer>
    </div>
  );
}
