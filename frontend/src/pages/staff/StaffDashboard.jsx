
import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/Sidebar";

const StaffDashboard = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar role="staff" />
      <div className="flex-1  bg-gray-100 p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default StaffDashboard;

