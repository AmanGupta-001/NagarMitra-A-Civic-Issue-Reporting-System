import { useState } from "react";
import './RegisterPage.css';
import Navbar from "./Navbar";

const adjectives = ["Cool", "Happy", "Smart", "Fast", "Brave"];
const animals = ["Tiger", "Lion", "Eagle", "Shark", "Panda"];

function generateAnonymousUsername() {
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const animal = animals[Math.floor(Math.random() * animals.length)];
  const number = Math.floor(100 + Math.random() * 900);
  return `Anon_${adj}${animal}${number}`;
}

export default function RegisterPage({ onBackToLogin, onNavigate }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [aadhar, setAadhar] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState(null);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  const showMsg = (text, type = "info") => {
    setMessage(text);
    setMessageType(type);
  };

  const handleSendOtp = () => {
    if (!fullName.trim()) { showMsg("Please enter your full name.", "error"); return; }
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) { showMsg("Please enter a valid email address.", "error"); return; }
    if (!aadhar || aadhar.length !== 12 || !/^\d+$/.test(aadhar)) {
      showMsg("Please enter a valid 12-digit Aadhaar number.", "error");
      return;
    }
    const otpCode = Math.floor(100000 + Math.random() * 900000);
    setGeneratedOtp(otpCode);
    setIsOtpSent(true);
    showMsg(`OTP sent to registered mobile. (Demo OTP: ${otpCode})`, "info");
  };

  const handleVerifyOtp = () => {
    if (!otp) { showMsg("Please enter the OTP.", "error"); return; }
    if (otp === generatedOtp.toString()) {
      setIsVerified(true);
      showMsg("✅ Verification successful! Your account has been created.", "success");
    } else {
      showMsg("❌ Invalid OTP. Please check and try again.", "error");
    }
  };

  // Step tracking: 1 = fill details, 2 = OTP, 3 = done
  const step = !isOtpSent ? 1 : !isVerified ? 2 : 3;

  return (
    <>
      <Navbar onNavigate={onNavigate} />
      <div className="register-wrapper">
        <div className="card">

          {/* Header */}
          <div className="card-header">
            <div className="card-icon">📋</div>
            <h1>Create Account</h1>
            <p className="card-subtitle">Register with Aadhaar verification</p>
          </div>

          {/* Step Indicator */}
          <div className="step-indicator">
            <div className={`step ${step >= 1 ? (step > 1 ? 'done' : 'active') : ''}`}>
              {step > 1 ? '✓' : '1'}
            </div>
            <div className={`step-line ${step > 1 ? 'done' : ''}`} />
            <div className={`step ${step >= 2 ? (step > 2 ? 'done' : 'active') : ''}`}>
              {step > 2 ? '✓' : '2'}
            </div>
            <div className={`step-line ${step > 2 ? 'done' : ''}`} />
            <div className={`step ${step >= 3 ? 'done' : ''}`}>
              {step >= 3 ? '✓' : '3'}
            </div>
          </div>

          {/* Step 1: Personal Details */}
          {!isOtpSent && (
            <>
              <div className="field-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="As per Aadhaar card"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label>Aadhaar Number</label>
                <input
                  type="text"
                  placeholder="Enter 12-digit Aadhaar"
                  value={aadhar}
                  maxLength={12}
                  onChange={(e) => setAadhar(e.target.value.replace(/\D/g, ''))}
                />
                <p className="input-helper">Your Aadhaar is used for secure identity verification only.</p>
              </div>

              <button className="primary-btn" onClick={handleSendOtp}>
                Send OTP via SMS →
              </button>
            </>
          )}

          {/* Step 2: OTP Verification */}
          {isOtpSent && !isVerified && (
            <>
              <div className="otp-box">
                <label>Enter OTP</label>
                <input
                  type="text"
                  placeholder="——————"
                  value={otp}
                  maxLength={6}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  onKeyDown={(e) => e.key === "Enter" && handleVerifyOtp()}
                />
              </div>

              <button className="primary-btn" onClick={handleVerifyOtp}>
                Verify & Complete Registration
              </button>

              <p className="input-helper" style={{ textAlign: 'center', marginTop: 10 }}>
                Didn't receive it?{" "}
                <span
                  style={{ color: '#4361ee', cursor: 'pointer', fontWeight: 600 }}
                  onClick={() => { setIsOtpSent(false); setMessage(''); }}
                >
                  Resend OTP
                </span>
              </p>
            </>
          )}

          {/* Step 3: Success */}
          {isVerified && (
            <div style={{ textAlign: 'center', padding: '12px 0' }}>
              <p style={{ fontSize: 36, marginBottom: 8 }}>🎉</p>
              <p style={{ fontWeight: 700, color: '#0f172a', fontSize: 16 }}>Registration Complete!</p>
              <p style={{ color: '#64748b', fontSize: 13, marginTop: 4 }}>You can now log in with your credentials.</p>
              <button
                className="primary-btn"
                style={{ marginTop: 20 }}
                onClick={onBackToLogin}
              >
                Go to Login →
              </button>
            </div>
          )}

          {/* Message */}
          {message && <p className={`message ${messageType}`}>{message}</p>}

          {/* Footer Links */}
          {!isVerified && (
            <>
              <div className="divider">or</div>
              <p className="login-link-row">
                Already have an account?{" "}
                <span onClick={onBackToLogin}>Sign in here</span>
              </p>
            </>
          )}

        </div>
      </div>
    </>
  );
}
