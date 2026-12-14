
import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

const UserProtectedRoute = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch(
          "http://localhost/vsk-backend/check_user_session.php",
          {
            method: "GET",
            credentials: "include",
          }
        );

        const data = await response.json();

        if (response.ok && data.success && data.logged_in) {
          localStorage.setItem("customer", JSON.stringify(data.user));
          setIsAuthenticated(true);
        } else {
          localStorage.removeItem("customer");
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error("Customer session check error:", error);
        setIsAuthenticated(false);
      }
    };

    checkSession();
  }, []);

  if (isAuthenticated === null) {
    return <div>Checking your login...</div>;
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/user/login" replace />;
};

export default UserProtectedRoute;
