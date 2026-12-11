
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        "http://localhost/vsk-backend/admin_login.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            email: email.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Invalid email or password.");
      }

      navigate("/admin/dashboard");

    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Unable to connect to the server. Please check XAMPP and try again."
          : err.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="vsk-login-wrapper">

      {/* LEFT BRANDING PANEL */}
      <section className="vsk-left-panel">

        <div
          className="vsk-left-bg"
          style={{
            backgroundImage: "url('/Trimix.png')"
          }}
        />

        <div className="vsk-left-overlay" />

        <div className="vsk-left-content">

          {/* BRAND LOGO */}
          <div className="vsk-brand-header">

            <div className="vsk-brand-logo-wrap">
              <img
                src="/VSK.png"
                alt="VSK Construction Logo"
                className="vsk-brand-logo-img"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextSibling.style.display = "flex";
                }}
              />

              <div className="vsk-logo-fallback">
                VSK
              </div>
            </div>

            <div>
              <h2 className="vsk-brand-title">
                VSK CONSTRUCTION
              </h2>

              <p className="vsk-brand-subtitle">
                DESIGN • INSTALL • TRANSFORM
              </p>
            </div>

          </div>

          {/* HERO CONTENT */}
          <div className="vsk-hero-copy">

            <span className="vsk-eyebrow">
              WELCOME TO VSK CONSTRUCTION
            </span>

            <h1 className="vsk-headline">
              ADVANCED FLOORING
              <span className="vsk-headline-accent">
                & CONCRETE SOLUTIONS.
              </span>
            </h1>

            <p className="vsk-description">
              Delivering specialised industrial flooring,
              concrete road construction and precision
              surface finishing solutions. We focus on
              workmanship, durability and professional
              execution for every project.
            </p>

            <div className="vsk-divider" />

            {/* SERVICES */}
            <ul className="vsk-pillars-list">

              <li className="vsk-pillar-item">
                <span className="vsk-pillar-num">01</span>
                <span>Industrial Flooring</span>
              </li>

              <li className="vsk-pillar-item">
                <span className="vsk-pillar-num">02</span>
                <span>Concrete Road Works</span>
              </li>

              <li className="vsk-pillar-item">
                <span className="vsk-pillar-num">03</span>
                <span>Precision Finishing</span>
              </li>

            </ul>

          </div>

          {/* COPYRIGHT */}
          <footer className="vsk-left-footer">
            © {new Date().getFullYear()} VSK Construction.
            All Rights Reserved.
          </footer>

        </div>
      </section>

      {/* RIGHT LOGIN PANEL */}
      <section className="vsk-right-panel">

        <div className="vsk-form-container">

          <span className="vsk-form-eyebrow">
            WELCOME BACK
          </span>

          <h2 className="vsk-form-title">
            Admin Login
          </h2>

          <p className="vsk-form-subtitle">
            Enter your credentials to access your dashboard.
          </p>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="vsk-error-box">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="vsk-form">

            {/* EMAIL */}
            <div className="vsk-field-group">

              <label htmlFor="admin-email" className="vsk-label">
                Email Address
              </label>

              <div className="vsk-input-wrap">

                <svg
                  className="vsk-input-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>

                <input
                  id="admin-email"
                  type="email"
                  className="vsk-input"
                  placeholder="admin@vskconstruction.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

              </div>
            </div>

            {/* PASSWORD */}
            <div className="vsk-field-group">

              <label htmlFor="admin-password" className="vsk-label">
                Password
              </label>

              <div className="vsk-input-wrap">

                <svg
                  className="vsk-input-icon vsk-icon-amber"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>

                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  className="vsk-input vsk-input-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="vsk-show-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="vsk-submit-btn"
              disabled={isLoading}
            >
              {isLoading ? "Signing In..." : "Sign In to Dashboard →"}
            </button>

          </form>

          {/* SECURITY NOTICE */}
          <div className="vsk-security-notice">

            <svg
              className="vsk-lock-small"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>

            <span>
              Your admin access is protected.
            </span>

          </div>

          {/* FOOTER */}
          <div className="vsk-form-footer">

            <Link to="/" className="vsk-back-link">
              ← Back to Website
            </Link>

            <span className="vsk-portal-tag">
              VSK Admin Portal
            </span>

          </div>

        </div>
      </section>

    </div>
  );
}

export default AdminLogin;
