import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!token || !user) {
    // ❌ Not logged in
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // ❌ User is logged in but doesn’t have the right role
    return <Navigate to="/" replace />;
  }

  // ✅ User is logged in and has correct role
  return children;
}
