
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./UserLogin.css";

const UserLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setMessage("");
    setMessageType("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost/vsk-backend/user_login.php",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        setMessage(data.message || "Login failed. Please try again.");
        setMessageType("error");
        return;
      }

      localStorage.setItem("customer", JSON.stringify(data.user));

      setMessage("Login successful!");
      setMessageType("success");

      const redirectTo = location.state?.from;

      if (
        typeof redirectTo === "string" &&
        redirectTo.startsWith("/") &&
        !redirectTo.startsWith("//")
      ) {
        navigate(redirectTo, { replace: true });
      } else {
        navigate("/user/dashboard", { replace: true });
      }

    } catch (error) {
      console.error("Customer login error:", error);

      setMessage(
        "Unable to connect to the server. Please check that XAMPP is running."
      );
      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-login-page">
      <div className="user-login-container">

        <div className="user-login-heading">
          <h1>Welcome Back!</h1>
          <p>Login to your VSK Construction account</p>
        </div>

        <form className="user-login-form" onSubmit={handleSubmit}>

          <div className="user-login-group">
            <label htmlFor="login-email">Email Address *</label>

            <input
              type="email"
              id="login-email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          <div className="user-login-group">
            <label htmlFor="login-password">Password *</label>

            <div className="user-login-password">
              <input
                type={showPassword ? "text" : "password"}
                id="login-password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="user-login-options">
            <label>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember Me
            </label>

            <Link to="/user/forgot-password">
              Forgot Password?
            </Link>
          </div>

          {message && (
            <p
              className={`user-login-message ${messageType}`}
              role="alert"
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            className="user-login-submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="user-login-register">
            Don't have an account?{" "}
            <Link to="/user/register">Register here</Link>
          </p>

        </form>
      </div>
    </div>
  );
};

export default UserLogin;
