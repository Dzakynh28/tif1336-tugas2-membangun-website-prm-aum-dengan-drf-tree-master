import { Navigate, Outlet } from "react-router-dom";
import { LoaderCircle } from "lucide-react";

import useAuth from "../hooks/useAuth";

function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center">
        <LoaderCircle size={40} className="mb-4 animate-spin text-primary" />

        <p className="text-slate-600">Memeriksa sesi pengurus...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/masuk" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
