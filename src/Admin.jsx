import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { toast } from "react-hot-toast";
import L from "leaflet";
import "./Admin.css";

// Fix default leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl:   "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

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
  const ms = Date.now() - id;
  const mins = Math.floor(ms / 60000);
  if (mins < 1)  return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24)  return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

const NAV_ITEMS = [
  { icon: "📊", label: "Dashboard",    view: "dashboard" },
  { icon: "📋", label: "All Reports",  view: "reports"   },
  { icon: "🗺️", label: "Map View",     view: "map"       },
];

export default function Admin({ reports, onNavigate, onUpdateReport }) {
  const [localReports, setLocalReports] = useState(reports);
  const [activeView,   setActiveView]   = useState("dashboard");
  const [search,       setSearch]       = useState("");
  const [filterCat,    setFilterCat]    = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [savedRows,    setSavedRows]    = useState({});   // { id: true } flash

  // Keep local in sync when parent changes (e.g. new report submitted)
  useEffect(() => { setLocalReports(reports); }, [reports]);

  // ── Derived stats ──
  const total    = localReports.length;
  const pending  = localReports.filter((r) => r.status === "Pending").length;
  const progress = localReports.filter((r) => r.status === "In Progress").length;
  const resolved = localReports.filter((r) => r.status === "Resolved").length;
  const resolvedPct = total ? Math.round((resolved / total) * 100) : 0;

  // ── Filtered list ──
  const filtered = localReports.filter((r) => {
    const q = search.toLowerCase();
    const matchSearch = !q || r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q);
    const matchCat    = filterCat    === "All" || r.category === filterCat;
    const matchStatus = filterStatus === "All" || r.status   === filterStatus;
    return matchSearch && matchCat && matchStatus;
  });

  // ── Inline edit helpers ──
  const handleFieldChange = (id, field, value) => {
    setLocalReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  const handleSave = (report) => {
    if (onUpdateReport) onUpdateReport(report);

    // Flash the save button green
    setSavedRows((s) => ({ ...s, [report.id]: true }));
    setTimeout(() => setSavedRows((s) => ({ ...s, [report.id]: false })), 2000);

    toast.success(`"${report.title}" updated`, {
      style: {
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 600,
        fontSize: "0.88rem",
        borderRadius: "12px",
        background: "#1a1a2e",
        color: "#fff",
        border: "1px solid rgba(34,197,94,0.4)",
        padding: "14px 18px",
      },
      iconTheme: { primary: "#22c55e", secondary: "#fff" },
    });
  };

  const resetFilters = () => {
    setSearch(""); setFilterCat("All"); setFilterStatus("All");
  };

  // ─────────────────────────────────────────
  return (
    <div className="adm">

      {/* ── Top Bar ── */}
      <header className="adm-topbar">
        <div className="adm-topbar-left">
          <div className="adm-logo-icon">🏛️</div>
          <div>
            <div className="adm-logo-name">NagarMitra</div>
            <span className="adm-logo-sub">Admin Console</span>
          </div>
        </div>
        <div className="adm-topbar-right">
          <div className="adm-admin-badge">
            <div className="adm-admin-dot" />
            Admin · Online
          </div>
          <button className="adm-back-btn" onClick={() => onNavigate("home")}>
            ← Exit to Portal
          </button>
        </div>
      </header>

      <div className="adm-layout">

        {/* ── Sidebar ── */}
        <aside className="adm-sidebar">
          <div className="adm-sidebar-label">Navigation</div>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.view}
              className={`adm-nav-btn ${activeView === item.view ? "active" : ""}`}
              onClick={() => setActiveView(item.view)}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}

          <div className="adm-sidebar-label" style={{ marginTop: 24 }}>Status</div>
          {[
            { label: "All",         count: total,    color: "#f97316" },
            { label: "Pending",     count: pending,  color: "#ef4444" },
            { label: "In Progress", count: progress, color: "#f59e0b" },
            { label: "Resolved",    count: resolved, color: "#22c55e" },
          ].map((s) => (
            <button
              key={s.label}
              className={`adm-nav-btn ${filterStatus === s.label || (s.label === "All" && filterStatus === "All") ? "active" : ""}`}
              onClick={() => { setFilterStatus(s.label === "All" ? "All" : s.label); setActiveView("reports"); }}
            >
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.color, display: "inline-block", flexShrink: 0 }} />
              <span style={{ flex: 1 }}>{s.label}</span>
              <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)" }}>{s.count}</span>
            </button>
          ))}
        </aside>

        {/* ── Content ── */}
        <main className="adm-content">

          {/* ── DASHBOARD VIEW ── */}
          {activeView === "dashboard" && (
            <>
              <div className="adm-page-header">
                <div>
                  <h1 className="adm-page-title">Admin <em>Dashboard</em></h1>
                  <p className="adm-page-sub">Overview of all civic complaints and their resolution status.</p>
                </div>
                <button
                  className="adm-save-btn"
                  style={{ padding: "10px 22px", fontSize: "0.88rem" }}
                  onClick={() => setActiveView("reports")}
                >
                  📋 Manage Reports
                </button>
              </div>

              {/* KPI Cards */}
              <div className="adm-kpi-grid">
                {[
                  { cls: "total",    icon: "📋", num: total,         label: "Total Reports"  },
                  { cls: "pending",  icon: "🔴", num: pending,       label: "Pending"        },
                  { cls: "progress", icon: "⚙️", num: progress,      label: "In Progress"    },
                  { cls: "resolved", icon: "✅", num: resolved,      label: "Resolved"       },
                ].map((k) => (
                  <div className={`adm-kpi ${k.cls}`} key={k.cls}>
                    <span className="adm-kpi-icon">{k.icon}</span>
                    <span className="adm-kpi-num">{k.num}</span>
                    <span className="adm-kpi-label">{k.label}</span>
                  </div>
                ))}
              </div>

              {/* Resolution progress bar */}
              <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: "22px 24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.55)", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>Overall Resolution Rate</span>
                  <span style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.2rem", fontWeight: 800, color: "#22c55e" }}>{resolvedPct}%</span>
                </div>
                <div style={{ height: 8, background: "rgba(255,255,255,0.07)", borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${resolvedPct}%`, background: "linear-gradient(90deg,#22c55e,#16a34a)", borderRadius: 8, transition: "width 0.8s ease" }} />
                </div>
              </div>

              {/* Recent reports preview */}
              <div className="adm-table-wrap">
                <div className="adm-table-head-bar">
                  <span className="adm-table-title">Recent Reports</span>
                  <button
                    style={{ fontSize: "0.8rem", background: "none", border: "none", color: "var(--saffron)", cursor: "pointer", fontWeight: 600, fontFamily: "inherit", width: "auto" }}
                    onClick={() => setActiveView("reports")}
                  >View All →</button>
                </div>
                {localReports.length === 0 ? (
                  <div className="adm-empty">
                    <span className="adm-empty-icon">📭</span>
                    <h3>No reports yet</h3>
                    <p>Reports submitted by citizens will appear here.</p>
                  </div>
                ) : (
                  <table className="adm-table">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Status</th>
                        <th>Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...localReports].sort((a, b) => b.id - a.id).slice(0, 6).map((r) => (
                        <tr key={r.id}>
                          <td><div className="adm-cell-title">{r.title}</div></td>
                          <td><span className="adm-cat-tag">{CATEGORY_ICONS[r.category] || "📋"} {r.category}</span></td>
                          <td><span className={`adm-badge ${statusKey(r.status)}`}>{r.status}</span></td>
                          <td style={{ color: "var(--muted)", fontSize: "0.78rem" }}>{timeAgo(r.id)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </>
          )}

          {/* ── REPORTS TABLE VIEW ── */}
          {activeView === "reports" && (
            <>
              <div className="adm-page-header">
                <div>
                  <h1 className="adm-page-title">Manage <em>Reports</em></h1>
                  <p className="adm-page-sub">Update status and add action notes for each complaint.</p>
                </div>
              </div>

              {/* Toolbar */}
              <div className="adm-toolbar">
                <div className="adm-search">
                  <span style={{ color: "var(--saffron)" }}>🔍</span>
                  <input
                    type="text"
                    placeholder="Search by title or description…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <select className="adm-select" value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
                  <option value="All">All Categories</option>
                  {Object.keys(CATEGORY_ICONS).map((c) => (
                    <option key={c} value={c}>{CATEGORY_ICONS[c]} {c}</option>
                  ))}
                </select>
                <select className="adm-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                  <option value="All">All Statuses</option>
                  <option value="Pending">🔴 Pending</option>
                  <option value="In Progress">🟡 In Progress</option>
                  <option value="Resolved">🟢 Resolved</option>
                </select>
                <button className="adm-reset-btn" onClick={resetFilters}>↺ Reset</button>
              </div>

              {/* Table */}
              <div className="adm-table-wrap">
                <div className="adm-table-head-bar">
                  <span className="adm-table-title">Reports</span>
                  <span className="adm-count-pill">{filtered.length} {filtered.length === 1 ? "result" : "results"}</span>
                </div>

                {filtered.length === 0 ? (
                  <div className="adm-empty">
                    <span className="adm-empty-icon">🔍</span>
                    <h3>No reports found</h3>
                    <p>Try adjusting your filters or search term.</p>
                  </div>
                ) : (
                  <div style={{ overflowX: "auto" }}>
                    <table className="adm-table">
                      <thead>
                        <tr>
                          <th>Title / Description</th>
                          <th>Category</th>
                          <th>Location</th>
                          <th>Filed</th>
                          <th style={{ minWidth: 340 }}>Update Status &amp; Note</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map((report) => {
                          const local = localReports.find((r) => r.id === report.id) || report;
                          return (
                            <tr key={report.id}>
                              <td>
                                <div className="adm-cell-title">{local.title}</div>
                                <div className="adm-cell-desc">{local.description}</div>
                              </td>
                              <td>
                                <span className="adm-cat-tag">
                                  {CATEGORY_ICONS[local.category] || "📋"} {local.category}
                                </span>
                              </td>
                              <td style={{ color: "var(--muted)", fontSize: "0.78rem" }}>
                                {local.location
                                  ? `${local.location[0].toFixed(3)}, ${local.location[1].toFixed(3)}`
                                  : "—"}
                              </td>
                              <td style={{ color: "var(--muted)", fontSize: "0.78rem", whiteSpace: "nowrap" }}>
                                {timeAgo(local.id)}
                              </td>
                              <td>
                                <div className="adm-action-row">
                                  <select
                                    className="adm-inline-select"
                                    value={local.status}
                                    onChange={(e) => handleFieldChange(local.id, "status", e.target.value)}
                                  >
                                    <option value="Pending">🔴 Pending</option>
                                    <option value="In Progress">🟡 In Progress</option>
                                    <option value="Resolved">🟢 Resolved</option>
                                  </select>
                                  <input
                                    className="adm-inline-input"
                                    type="text"
                                    placeholder="Action note…"
                                    value={local.action || ""}
                                    onChange={(e) => handleFieldChange(local.id, "action", e.target.value)}
                                  />
                                  <button
                                    className={`adm-save-btn ${savedRows[local.id] ? "saved" : ""}`}
                                    onClick={() => handleSave(local)}
                                  >
                                    {savedRows[local.id] ? "✓ Saved" : "💾 Save"}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}

          {/* ── MAP VIEW ── */}
          {activeView === "map" && (
            <>
              <div className="adm-page-header">
                <div>
                  <h1 className="adm-page-title">Issue <em>Map</em></h1>
                  <p className="adm-page-sub">Geographical view of all reported civic issues.</p>
                </div>
              </div>
              <div className="adm-map-wrap">
                <MapContainer
                  center={[28.6139, 77.209]}
                  zoom={11}
                  style={{ height: "560px", width: "100%" }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
                  />
                  {localReports.map((r) =>
                    r.location ? (
                      <Marker key={r.id} position={r.location}>
                        <Popup>
                          <strong>{r.title}</strong><br />
                          <span style={{ fontSize: "0.85em", color: "#555" }}>{r.category} · {r.status}</span><br />
                          <span style={{ fontSize: "0.82em" }}>{r.description}</span>
                        </Popup>
                      </Marker>
                    ) : null
                  )}
                </MapContainer>
              </div>
            </>
          )}

        </main>
      </div>
    </div>
  );
}
