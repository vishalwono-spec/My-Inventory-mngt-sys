import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      const role = user.role?.toLowerCase(); 
      if (role === "admin") navigate("/admin/dashboard");
      else if (role === "staff") navigate("/staff/dashboard");
      else if (role === "customer") navigate("/customer/dashboard");
      else navigate("/login");
    } else {
      navigate("/login");
    }
  }, [user, navigate]);

  return null; 
};

export default Dashboard;
