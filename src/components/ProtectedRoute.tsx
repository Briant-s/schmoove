import { useAuth } from "../utils/hooks/useAuth";
import { Navigate, Outlet } from "react-router";

function ProtectedRoute() {
  const { accessToken } = useAuth();
  if (!accessToken) return <Navigate to="/login" replace />;
  return <Outlet />;
}

export default ProtectedRoute;
