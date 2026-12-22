import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../AuthContext";

export function ProtectedRoute() {
  const { estaAutenticado } = useAuth();
  return estaAutenticado ? <Outlet /> : <Navigate to="/login" replace />;
}
