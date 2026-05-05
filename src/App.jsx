import React, { useState, useEffect } from "react";
import { Toaster, toast } from "react-hot-toast";
import HomePage from "./HomePage";
import LoginPage from "./LoginPage";
import RegisterPage from "./RegisterPage";
import Admin from "./Admin";
import ReportIssue from "./ReportIssue";
import FAQsPage from "./FAQsPage";
import AboutPage from "./AboutPage";
import CommunityFeed from "./CommunityFeed";

// ── Helpers ──────────────────────────────────────────────
const STORAGE_KEY = "nagarmitra_reports";

function loadReports() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveReports(reports) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  } catch {
    // storage full or unavailable — fail silently
  }
}

// ─────────────────────────────────────────────────────────
const App = () => {
  const [currentPage, setCurrentPage] = useState("home");

  // Load from localStorage on first render
  const [reports, setReports] = useState(loadReports);

  // Persist to localStorage whenever reports change
  useEffect(() => {
    saveReports(reports);
  }, [reports]);

  // Scroll to top on every page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const handleSubmitReport = (newReport) => {
    setReports((prev) => [newReport, ...prev]);

    // ── Toast notification ──
    toast.success(
      `Report submitted! ID: NM-${String(newReport.id).slice(-6)}`,
      {
        duration: 5000,
        icon: "🚨",
        style: {
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 600,
          fontSize: "0.9rem",
          background: "#1a1a2e",
          color: "#fff",
          border: "1px solid rgba(249,115,22,0.4)",
          borderRadius: "12px",
          padding: "14px 18px",
          boxShadow: "0 8px 28px rgba(0,0,0,0.25)",
        },
        iconTheme: { primary: "#f97316", secondary: "#fff" },
      }
    );
  };

  // Allow Admin to update a report's status / action
  const handleUpdateReport = (updatedReport) => {
    setReports((prev) =>
      prev.map((r) => (r.id === updatedReport.id ? updatedReport : r))
    );
    toast.success("Report updated successfully", {
      icon: "✅",
      style: {
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 600,
        fontSize: "0.9rem",
        background: "#1a1a2e",
        color: "#fff",
        border: "1px solid rgba(34,197,94,0.4)",
        borderRadius: "12px",
        padding: "14px 18px",
      },
      iconTheme: { primary: "#22c55e", secondary: "#fff" },
    });
  };

  return (
    <>
      {/* Global toast container */}
      <Toaster position="top-right" />

      <div>
        {currentPage === "home"      && <HomePage      onNavigate={handleNavigate} reports={reports} />}
        {currentPage === "login"     && <LoginPage     onNavigate={handleNavigate} />}
        {currentPage === "register"  && <RegisterPage  onNavigate={handleNavigate} />}
        {currentPage === "faqs"      && <FAQsPage      onNavigate={handleNavigate} />}
        {currentPage === "about"     && <AboutPage     onNavigate={handleNavigate} />}
        {currentPage === "community" && <CommunityFeed reports={reports} onNavigate={handleNavigate} />}
        {currentPage === "admin"     && <Admin         reports={reports} onNavigate={handleNavigate} onUpdateReport={handleUpdateReport} />}
        {currentPage === "report"    && <ReportIssue   onSubmit={handleSubmitReport} onNavigate={handleNavigate} />}
      </div>
    </>
  );
};

export default App;
