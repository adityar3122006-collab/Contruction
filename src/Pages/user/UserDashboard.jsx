
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./UserDashboard.css";

const UserDashboard = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(
          "http://localhost/vsk-backend/check_user_session.php",
          {
            method: "GET",
            credentials: "include",
          }
        );

        const data = await response.json();

        if (response.ok && data.success) {
          setUser(data.user);
          localStorage.setItem("customer", JSON.stringify(data.user));
        } else {
          localStorage.removeItem("customer");
          window.dispatchEvent(new Event("customerAuthChanged"));
          navigate("/user/login", { replace: true });
        }
      } catch (error) {
        console.error("Dashboard error:", error);
        localStorage.removeItem("customer");
        window.dispatchEvent(new Event("customerAuthChanged"));
        navigate("/user/login", { replace: true });
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  // CUSTOMER LOGOUT
  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      const response = await fetch(
        "http://localhost/vsk-backend/user_logout.php",
        {
          method: "POST",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        // Remove customer information
        localStorage.removeItem("customer");

        // Update the navbar immediately
        window.dispatchEvent(new Event("customerAuthChanged"));

        // Redirect to website Home page
        navigate("/", { replace: true });
      } else {
        alert(data.message || "Unable to log out. Please try again.");
      }
    } catch (error) {
      console.error("Logout error:", error);
      alert("Unable to connect to the server.");
    } finally {
      setLoggingOut(false);
    }
  };

  if (loading) {
    return (
      <div className="user-dashboard-loading">
        Loading your dashboard...
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="user-dashboard-page">
      <div className="user-dashboard-container">

        <div className="user-dashboard-header">
          <div>
            <p className="user-dashboard-label">CUSTOMER PORTAL</p>
            <h1>Welcome, {user.full_name}!</h1>
            <p>Manage your VSK Construction account and enquiries.</p>
          </div>

          <button
            className="user-dashboard-logout"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>

        <div className="user-dashboard-grid">

          <div className="user-dashboard-card">
            <div className="user-dashboard-card-icon">01</div>
            <h3>My Profile</h3>
            <p>View your registered account information.</p>
            <span>{user.full_name}</span>
          </div>

          <div className="user-dashboard-card">
            <div className="user-dashboard-card-icon">02</div>
            <h3>My Enquiries</h3>
            <p>View and track your construction enquiries.</p>
            <span>Enquiry management</span>
          </div>

          <div className="user-dashboard-card">
            <div className="user-dashboard-card-icon">03</div>
            <h3>Contact Us</h3>
            <p>Submit a new construction service enquiry.</p>
            <Link to="/contact">Visit Contact Page</Link>
          </div>

        </div>

        <div className="user-dashboard-profile">
          <div className="user-dashboard-section-heading">
            <h2>Account Information</h2>
            <p>Your registered personal details</p>
          </div>

          <div className="user-dashboard-details">
            <div>
              <label>Full Name</label>
              <p>{user.full_name}</p>
            </div>

            <div>
              <label>Email Address</label>
              <p>{user.email}</p>
            </div>

            <div>
              <label>Phone Number</label>
              <p>{user.phone}</p>
            </div>

            <div>
              <label>Account Type</label>
              <p>Customer Account</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserDashboard;
