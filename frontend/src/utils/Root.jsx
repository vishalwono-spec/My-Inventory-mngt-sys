import { useAuth } from "../context/AuthContext.jsx";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Register from "../pages/Register.jsx";

const Root = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      // User logged in hai → role-based dashboard me redirect[register ke turnat baad login page ]
      const role = user.role?.toLowerCase();
      if (role === "admin") navigate("/admin/dashboard");
      else if (role === "staff") navigate("/staff/dashboard");
      else if (role === "customer") navigate("/customer/dashboard");
    }
    // Agar user null hai → koi redirect nahi, Register page render hoga
  }, [user, navigate]);

  // Default: user null hai → Register page dikhao
  return !user ? <Register /> : null;
};

export default Root;
