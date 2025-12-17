import { useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate, Outlet } from "react-router-dom";

const ProtectedRoutes = ({ requireRole }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const userRole = user?.role?.toLowerCase();
  const allowedRoles = requireRole.map(role => role.toLowerCase());

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!allowedRoles.includes(userRole)) {
      navigate('/unauthorized');
      return;
    }
  }, [user, userRole, allowedRoles, navigate]);

  if (!user) return null;
  if (!allowedRoles.includes(userRole)) return null;

  return <Outlet />;
};

export default ProtectedRoutes;
