import { useState, useEffect } from "react";
import "./Navbar.css";
import Logo from './assets/logo.jpg';

export default function Navbar({ onNavigate }) {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu and navigate
  const go = (page) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-left" onClick={() => go("home")} style={{ cursor: "pointer" }}>
        <h2 className="logo">
          <img src={Logo} alt="NagarMitra Logo" />
        </h2>
        <div className="logo-text">
          NagarMitra
          <span>Municipal Corporation Portal</span>
        </div>
      </div>

      <div className={`navbar-right ${menuOpen ? "active" : ""}`}>
        <button onClick={() => go("register")} className="btn-primary">Register</button>
        <button onClick={() => go("login")}>Login</button>
        <button onClick={() => go("community")}>Community</button>
        <button onClick={() => go("faqs")}>FAQs</button>
        <button onClick={() => go("about")}>About Us</button>
      </div>

      {/* Animated hamburger */}
      <div
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </div>
    </nav>
  );
}
