
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import "./UserRegister.css";

const UserRegister = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    password: "",
    confirm_password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handlePhoneChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      phone: value || "",
    }));

    setErrors((prev) => ({
      ...prev,
      phone: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (formData.full_name.trim().length < 2) {
      newErrors.full_name = "Please enter your full name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone || !isValidPhoneNumber(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (formData.password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters.";
    }

    if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      const registrationData = {
        full_name: formData.full_name.trim(),
        email: formData.email.trim(),
        phone: formData.phone,
        password: formData.password,
        confirm_password: formData.confirm_password,
      };

      const response = await fetch(
        "http://localhost/vsk-backend/register_user.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(registrationData),
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setMessage("Account created successfully! Redirecting to login...");

        const redirectTo = location.state?.from;

        const loginState =
          typeof redirectTo === "string" &&
          redirectTo.startsWith("/") &&
          !redirectTo.startsWith("//")
            ? { from: redirectTo }
            : {};

        setTimeout(() => {
          navigate("/user/login", {
            replace: true,
            state: loginState,
          });
        }, 1500);

      } else {
        if (result.errors) {
          setErrors(result.errors);
        }

        setMessage(
          result.message || "Registration failed. Please try again."
        );
      }

    } catch (error) {
      console.error("Customer registration error:", error);
      setMessage("Unable to connect to the server. Please try again.");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-register-page">
      <div className="user-register-container">

        <div className="user-register-heading">
          <h1>Create Your Account</h1>
          <p>
            Join VSK Construction and stay connected with your construction
            enquiries and projects.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="user-register-form">

          <div className="user-form-group">
            <label htmlFor="full_name">Full Name *</label>
            <input
              type="text"
              id="full_name"
              name="full_name"
              placeholder="Enter your full name"
              value={formData.full_name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
            {errors.full_name && (
              <small className="user-form-error">{errors.full_name}</small>
            )}
          </div>

          <div className="user-form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
            {errors.email && (
              <small className="user-form-error">{errors.email}</small>
            )}
          </div>

          <div className="user-form-group">
            <label htmlFor="phone">Mobile Number *</label>
            <PhoneInput
              id="phone"
              name="phone"
              international
              defaultCountry="IN"
              countryCallingCodeEditable={false}
              placeholder="Enter your mobile number"
              value={formData.phone || undefined}
              onChange={handlePhoneChange}
            />
            {errors.phone && (
              <small className="user-form-error">{errors.phone}</small>
            )}
          </div>

          <div className="user-form-group">
            <label htmlFor="password">Password *</label>
            <div className="user-password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="user-password-toggle"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && (
              <small className="user-form-error">{errors.password}</small>
            )}
          </div>

          <div className="user-form-group">
            <label htmlFor="confirm_password">Confirm Password *</label>
            <div className="user-password-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirm_password"
                name="confirm_password"
                placeholder="Confirm your password"
                value={formData.confirm_password}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="user-password-toggle"
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.confirm_password && (
              <small className="user-form-error">
                {errors.confirm_password}
              </small>
            )}
          </div>

          {message && (
            <p className="user-register-message" role="alert">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="user-register-submit"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <p className="user-register-login">
            Already have an account? <Link to="/user/login">Login here</Link>
          </p>

        </form>
      </div>
    </div>
  );
};

export default UserRegister;
