import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ role, children }) {
  const { token, role: userRole } = useSelector((s) => s.auth);
  const location = useLocation();

  if (!token || userRole !== role) {
    return <Navigate to={`/login/${role}`} replace state={{ from: location }} />;
  }
  return children;
}
