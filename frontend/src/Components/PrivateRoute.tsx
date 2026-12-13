import { Outlet, Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import type { UserRole } from "../types/authTypes";

interface PrivateRouteProps {
  requiredRole: UserRole;
}

export default function PrivateRoute({ requiredRole }: PrivateRouteProps) {
  const { isAuthenticated, currentUser } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (currentUser?.role !== requiredRole) {
    return <Navigate to="/not-authorized" replace />;
  }
  return <Outlet />;
}
