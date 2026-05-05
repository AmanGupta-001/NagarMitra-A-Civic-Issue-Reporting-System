import { useState } from "react";
import "./LoginPage.css";
import Navbar from "./Navbar";

export default function LoginPage({ onNavigate }) {
  const [userUsername, setUserUsername] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [adminUsername, setAdminUsername] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleUserLogin = () => {
    if (!userUsername || !userPassword) {
      setMessage("⚠️ Please fill in all fields to continue.");
      return;
    }
    if (userUsername === "user" && userPassword === "user123") {
      setMessage("✅ Welcome back! Redirecting...");
      setTimeout(() => onNavigate("report"), 800);
    } else {
      setMessage("❌ Invalid credentials. Please try again.");
    }
  };

  const handleAdminLogin = () => {
    if (!adminUsername || !adminPassword) {
      setMessage("⚠️ Please fill in all fields to continue.");
      return;
    }
    if (adminUsername === "admin" && adminPassword === "admin123") {
      setMessage("✅ Welcome, Admin! Redirecting...");
      setTimeout(() => onNavigate("admin"), 800);
    } else {
      setMessage("❌ Invalid admin credentials.");
    }
  };

  return (
    <>
      <Navbar onNavigate={onNavigate} />
      <div className="login-wrapper">
        <div className="login-container">

          {/* Page Header */}
          <div className="login-header">
            <div className="site-badge">
              🏛️ Official Government Portal
            </div>
            <h1>Secure Sign In</h1>
            <p>Access your account using your credentials below</p>
          </div>

          {/* Cards Row */}
          <div className="cards-row">

            {/* User Login */}
            <div className="card6">
              <div className="card-icon">👤</div>
              <h1>User Login</h1>
              <p className="card-subtitle">For registered citizens</p>

              <div className="field-group">
                <label>Username</label>
                <input
                  placeholder="Enter your username"
                  value={userUsername}
                  onChange={(e) => setUserUsername(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleUserLogin()}
                />
              </div>

              <div className="field-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={userPassword}
                  onChange={(e) => setUserPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleUserLogin()}
                />
              </div>

              <span className="forgot-link">Forgot password?</span>

              <button className="login-btn" onClick={handleUserLogin}>
                Sign In as User →
              </button>
            </div>

            {/* Admin Login */}
            <div className="card6 admin-card">
              <div className="card-icon">🛡️</div>
              <h1>Admin Login</h1>
              <p className="card-subtitle">For authorized administrators</p>

              <div className="field-group">
                <label>Admin ID</label>
                <input
                  placeholder="Enter admin username"
                  value={adminUsername}
                  onChange={(e) => setAdminUsername(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAdminLogin()}
                />
              </div>

              <div className="field-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter admin password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAdminLogin()}
                />
              </div>

              <span className="forgot-link">Forgot password?</span>

              <button className="login-btn" onClick={handleAdminLogin}>
                Sign In as Admin →
              </button>
            </div>
          </div>

          {/* Status Message */}
          {message && <p className="message">{message}</p>}

        </div>
      </div>
    </>
  );
}
