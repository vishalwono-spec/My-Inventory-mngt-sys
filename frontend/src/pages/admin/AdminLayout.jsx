import React from "react";
import Sidebar from "../../components/Sidebar";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar role="admin" />

      <div className="flex-1 bg-gray-100 p-10">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;

