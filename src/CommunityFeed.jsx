import { useState, useMemo } from "react";
import Navbar from "./Navbar";
import "./CommunityFeed.css";

const CATEGORY_ICONS = {
  "Potholes":      "🚧",
  "Street Lights": "💡",
  "Garbage":       "🗑️",
  "Sewage":        "🚰",
  "Water Supply":  "💧",
  "Parks":         "🌳",
};

function timeAgo(id) {
  const ms = Date.now() - id;
  const mins = Math.floor(ms / 60000);
  if (mins < 1)  return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24)  return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function statusKey(s) {
  if (s === "Resolved")   return "resolved";
  if (s === "In Progress") return "progress";
  return "pending";
}

const CATEGORIES = ["All", "Potholes", "Street Lights", "Garbage", "Sewage", "Water Supply", "Parks"];
const STATUS_FILTERS = ["All", "Pending", "In Progress", "Resolved"];

export default function CommunityFeed({ reports, onNavigate }) {
  const [search,     setSearch]     = useState("");
  const [catFilter,  setCatFilter]  = useState("All");
  const [statFilter, setStatFilter] = useState("All");
  const [sort,       setSort]       = useState("newest");
  const [votes,      setVotes]      = useState({});        // { reportId: true }
  const [voteCounts, setVoteCounts] = useState({});        // { reportId: n }

  const toggleVote = (id) => {
    setVotes((v)  => ({ ...v, [id]: !v[id] }));
    setVoteCounts((c) => ({
      ...c,
      [id]: (c[id] || 0) + (votes[id] ? -1 : 1),
    }));
  };

  // ── Derived stats ──
  const total    = reports.length;
  const resolved = reports.filter((r) => r.status === "Resolved").length;
  const progress = reports.filter((r) => r.status === "In Progress").length;
  const pending  = reports.filter((r) => r.status === "Pending").length;

  // Category breakdown (top 4)
  const catBreakdown = useMemo(() => {
    const counts = {};
    reports.forEach((r) => { counts[r.category] = (counts[r.category] || 0) + 1; });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [reports]);

  // Recent activity (last 4 updates)
  const recentActivity = useMemo(() => {
    return [...reports]
      .sort((a, b) => b.id - a.id)
      .slice(0, 4);
  }, [reports]);

  // ── Filtered + sorted list ──
  const displayed = useMemo(() => {
    let list = [...reports];
    if (catFilter  !== "All") list = list.filter((r) => r.category === catFilter);
    if (statFilter !== "All") list = list.filter((r) => r.status   === statFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q)
      );
    }
    if (sort === "newest") list.sort((a, b) => b.id - a.id);
    if (sort === "oldest") list.sort((a, b) => a.id - b.id);
    if (sort === "votes")  list.sort((a, b) => (voteCounts[b.id] || 0) - (voteCounts[a.id] || 0));
    return list;
  }, [reports, catFilter, statFilter, search, sort, voteCounts]);

  return (
    <div className="cf-page">
      <Navbar onNavigate={onNavigate} />

      {/* ── Hero ── */}
      <section className="cf-hero">
        <div className="cf-hero-inner">
          <div>
            <div className="cf-badge">📡 Live Community Feed</div>
            <h1>City Issues, <span>Tracked Together</span></h1>
            <p>
              A public timeline of all civic complaints filed by residents.
              Stay informed about issues in your area and track their resolution in real time.
            </p>
          </div>

          <div className="cf-stat-chips">
            {[
              { num: total,    label: "Total Reports", },
              { num: pending,  label: "Pending",        },
              { num: progress, label: "In Progress",    },
              { num: resolved, label: "Resolved",       },
            ].map((c) => (
              <div className="cf-chip" key={c.label}>
                <span className="cf-chip-num">{c.num}</span>
                <span className="cf-chip-label">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Toolbar ── */}
      <div className="cf-toolbar">
        <div className="cf-toolbar-inner">
          {/* Search */}
          <div className="cf-search">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search by title, category…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Status filters */}
          <div className="cf-filters">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f}
                className={`cf-filter-btn ${statFilter === f ? "active" : ""}`}
                onClick={() => setStatFilter(f)}
              >
                {f === "All" && "🗂 "}
                {f === "Pending" && "🔴 "}
                {f === "In Progress" && "🟡 "}
                {f === "Resolved" && "🟢 "}
                {f}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="cf-sort">
            <span>Sort:</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="votes">Most Supported</option>
            </select>
          </div>
        </div>

        {/* Category sub-tabs */}
        <div style={{ borderTop: "1px solid rgba(0,0,0,0.05)", padding: "10px 0", display: "flex", gap: 6, flexWrap: "wrap", maxWidth: 1140, margin: "0 auto" }}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`cf-filter-btn ${catFilter === c ? "active" : ""}`}
              style={{ fontSize: "0.75rem", padding: "5px 12px" }}
              onClick={() => setCatFilter(c)}
            >
              {c !== "All" && CATEGORY_ICONS[c] + " "}{c}
            </button>
          ))}
        </div>
      </div>

      {/* ── Body ── */}
      <div className="cf-body">

        {/* ── LEFT: Timeline ── */}
        <div className="cf-timeline">
          <div className="cf-timeline-header">
            <span className="cf-timeline-title">Community Reports</span>
            <span className="cf-count-badge">{displayed.length} {displayed.length === 1 ? "report" : "reports"}</span>
          </div>

          {displayed.length === 0 ? (
            <div className="cf-empty">
              <span className="cf-empty-icon">📭</span>
              <h3>No reports found</h3>
              <p>
                {reports.length === 0
                  ? "No issues have been reported yet. Be the first!"
                  : "No reports match your current filters."}
              </p>
              {reports.length === 0 && (
                <button className="cf-empty-btn" onClick={() => onNavigate("report")}>
                  🚨 Report an Issue
                </button>
              )}
            </div>
          ) : (
            displayed.map((report) => {
              const sk    = statusKey(report.status);
              const icon  = CATEGORY_ICONS[report.category] || "📋";
              const voted = !!votes[report.id];
              const vCount = voteCounts[report.id] || 0;

              return (
                <div className="cf-card" key={report.id}>
                  {/* Spine */}
                  <div className="cf-card-spine">
                    <div className={`cf-card-dot ${sk}`}>{icon}</div>
                    <div className="cf-card-line" />
                  </div>

                  {/* Card */}
                  <div className="cf-card-body">
                    <div className="cf-card-top">
                      <div>
                        <p className="cf-card-title">{report.title}</p>
                        <div className="cf-card-meta">
                          <span className="cf-tag">{icon} {report.category}</span>
                          <span className="cf-time">🕐 {timeAgo(report.id)}</span>
                        </div>
                      </div>
                      <span className={`cf-status ${sk}`}>
                        {report.status === "Resolved"   && "✅ "}
                        {report.status === "In Progress" && "⚙️ "}
                        {report.status === "Pending"    && "🔴 "}
                        {report.status}
                      </span>
                    </div>

                    <div className="cf-card-desc">{report.description}</div>

                    {report.action && (
                      <div className="cf-admin-note">
                        🛠️ <span><strong>Admin update:</strong> {report.action}</span>
                      </div>
                    )}

                    <div className="cf-card-footer">
                      <span className="cf-location">
                        📍{" "}
                        {report.location
                          ? `${report.location[0].toFixed(3)}, ${report.location[1].toFixed(3)}`
                          : "Location not specified"}
                      </span>
                      <button
                        className={`cf-upvote-btn ${voted ? "voted" : ""}`}
                        onClick={() => toggleVote(report.id)}
                      >
                        👍 {voted ? "Supported" : "Support"} {vCount > 0 && `· ${vCount}`}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* ── RIGHT: Sidebar ── */}
        <div className="cf-sidebar">

          {/* Report CTA */}
          <div className="cf-report-cta">
            <h3>Spot an Issue?</h3>
            <p>Join your community — report civic problems and get them resolved.</p>
            <button className="cf-report-cta-btn" onClick={() => onNavigate("report")}>
              🚨 Report an Issue
            </button>
          </div>

          {/* Category Breakdown */}
          {catBreakdown.length > 0 && (
            <div className="cf-side-card">
              <div className="cf-side-header">
                <span>📊</span>
                <h3>Category Breakdown</h3>
              </div>
              <div className="cf-side-body">
                {catBreakdown.map(([cat, count]) => (
                  <div className="cf-cat-bar" key={cat}>
                    <div className="cf-cat-bar-top">
                      <span className="cf-cat-bar-label">{CATEGORY_ICONS[cat] || "📋"} {cat}</span>
                      <span className="cf-cat-bar-count">{count}</span>
                    </div>
                    <div className="cf-cat-bar-track">
                      <div
                        className="cf-cat-bar-fill"
                        style={{ width: `${Math.round((count / total) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent Activity */}
          {recentActivity.length > 0 && (
            <div className="cf-side-card">
              <div className="cf-side-header">
                <span>⚡</span>
                <h3>Recent Activity</h3>
              </div>
              <div className="cf-side-body">
                <div className="cf-activity-list">
                  {recentActivity.map((r) => (
                    <div className="cf-activity-item" key={r.id}>
                      <div className={`cf-activity-dot ${statusKey(r.status)}`} />
                      <div>
                        <div className="cf-activity-text">
                          <strong>{r.title}</strong> — {r.status}
                        </div>
                        <div className="cf-activity-time">{timeAgo(r.id)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Status Legend */}
          <div className="cf-side-card">
            <div className="cf-side-header">
              <span>ℹ️</span>
              <h3>Status Guide</h3>
            </div>
            <div className="cf-side-body">
              {[
                { dot: "pending",  label: "Pending",     desc: "Filed, awaiting department review" },
                { dot: "progress", label: "In Progress", desc: "Assigned and being worked on" },
                { dot: "resolved", label: "Resolved",    desc: "Issue fixed and closed" },
              ].map((s) => (
                <div className="cf-activity-item" key={s.label} style={{ marginBottom: 12 }}>
                  <div className={`cf-activity-dot ${s.dot}`} style={{ width: 10, height: 10, marginTop: 4 }} />
                  <div>
                    <div className="cf-activity-text"><strong>{s.label}</strong></div>
                    <div className="cf-activity-time">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <footer className="cf-footer">
        <p>© 2025 <span>NagarMitra</span> — Municipal Corporation | All Rights Reserved</p>
      </footer>
    </div>
  );
}
