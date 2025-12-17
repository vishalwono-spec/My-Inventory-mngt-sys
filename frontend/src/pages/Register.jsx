import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const userData = { name, email, password, role:role.toLowerCase() };
    try {
      await register(userData);
      alert("Registration successful! Please login.");
      navigate("/login");
      setName("");
      setEmail("");
      setPassword("");
      setRole("");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full">
    
      <div className="absolute top-0 left-0 w-full h-1/2 bg-[chocolate]"></div>

   
      <div className="absolute top-1/2 left-0 w-full h-1/2 bg-black flex justify-center items-center">
        <form 
          onSubmit={handleSubmit} 
          className="bg-white p-8 rounded-lg shadow-md w-full max-w-md z-10"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>

          <label className="block mb-2 font-medium">Name</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Your Name" 
            required
            className="w-full mb-4 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <label className="block mb-2 font-medium">Email</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="Enter Email" 
            required
            className="w-full mb-4 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <label className="block mb-2 font-medium">Password</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="••••••••"
            required
            autoComplete="new-password"
            className="w-full mb-4 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <label className="block mb-2 font-medium">Role</label>
          <select 
            value={role} 
            onChange={(e) => setRole(e.target.value)} 
            required
            className="w-full mb-6 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Role</option>
            <option value="customer">Customer</option>
            <option value="staff">Staff</option>
            <option value="admin">Admin</option>
          </select>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-[chocolate] text-white py-2 rounded-lg hover:bg-[#8B4513] transition-all duration-200 font-medium mb-4"
          >
            {loading ? "Registering..." : "Register"}
          </button>

         
          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link 
              to="/login" 
              className="text-indigo-600 hover:text-indigo-800 font-semibold"
            >
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
