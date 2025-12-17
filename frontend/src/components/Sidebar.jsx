import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = ({ role }) => {
  const { logout } = useAuth(); 

  const customerLinks = [
  { name: "Dashboard", path: "/customer/dashboard" },
  { name: "Products", path: "/customer/products" },
  { name: "Cart", path: "/customer/cart" },
  { name: "My Orders", path: "/customer/my-orders" },
];


 const staffLinks = [
    { name: "Dashboard", path: "/staff/dashboard" },
    { name: "Process Customer Orders", path: "/staff/orders" },
    { name: "Update Stock", path: "/staff/update-stock" },
    { name: "View/Download Sales History", path: "/staff/sales-history" },
  ];


 const adminLinks = [
  { name: "Dashboard", path: "/admin/dashboard" },
  { name: "Manage Products", path: "/admin/manage-products" },
  { name: "Manage Staff", path: "/admin/manage-staff" },
  { name: "Low Stock Alerts", path: "/admin/low-stock" },
  { name: "Sales Reports", path: "/admin/reports" },
];

  let roleLinks = [];
  if (role === "customer") roleLinks = customerLinks;
  if (role === "staff") roleLinks = staffLinks;
  if (role === "admin") roleLinks = adminLinks;

  return (
    <div className="w-64 bg-gray-800 min-h-screen text-white p-4 flex flex-col">
      <h2 className="text-xl font-bold mb-6">Menu</h2>

      {/* Role wise menu */}
      <ul className="flex-1">
        {roleLinks.map((link) => (
          <li key={link.name} className="mb-3 hover:bg-gray-700 rounded p-2">
            <Link to={link.path}>{link.name}</Link>
          </li>
        ))}
      </ul>

      {/* Logout */}
      <button
        onClick={logout}
        className="bg-red-600 hover:bg-red-700 p-2 rounded mt-4"
      >
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
