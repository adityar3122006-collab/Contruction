
import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

function AdminProtectedRoute() {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch(
          "http://localhost/vsk-backend/check_admin.php",
          {
            method: "GET",
            credentials: "include",
          }
        );

        const data = await response.json();

        setIsAuthenticated(response.ok && data.success === true);
      } catch (error) {
        console.error("Session verification failed:", error);
        setIsAuthenticated(false);
      }
    };

    checkSession();
  }, []);

  if (isAuthenticated === null) {
    return <div>Checking admin access...</div>;
  }

  return isAuthenticated
    ? <Outlet />
    : <Navigate to="/admin/login" replace />;
}

export default AdminProtectedRoute;
