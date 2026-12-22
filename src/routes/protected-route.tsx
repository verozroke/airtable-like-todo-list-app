import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/features/auth/hooks/use-auth";
import UserSidebar from "@/features/sidebar/sidebar";

const ProtectedRoute = () => {
  const { token } = useAuth();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <UserSidebar />
      <Outlet />
    </>
  );
};

export default ProtectedRoute
