import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Root from './utils/Root.jsx';
import ProtectedRoutes from './utils/ProtectedRoutes.jsx';

// Admin pages

import AdminLayout from "./pages/admin/AdminLayout.jsx";
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import ManageProducts from "./pages/admin/ManageProducts";
import ManageStaff from "./pages/admin/ManageStaff";
import LowStockAlerts from "./pages/admin/LowStockAlerts";
import SalesReports from "./pages/admin/SalesReports";

// Staff + Customer pages
import StaffDashboard from './pages/staff/StaffDashboard.jsx';
import CustomerDashboard from './pages/customer/CustomerDashboard.jsx';
import Products from './pages/customer/Products.jsx';
import Cart from './pages/customer/Cart.jsx';
import OrderSuccess from './pages/customer/OrderSuccess.jsx';
import MyOrders from './pages/customer/MyOrders.jsx';

//staff
import Orders from "./pages/staff/Orders";
import UpdateStock from "./pages/staff/UpdateStock";
import SalesHistory from "./pages/staff/SalesHistory";

//Login and Register pages
import Login from './pages/Login.jsx';
import Register from "./pages/Register.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Root />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* ADMIN */}
        <Route element={<ProtectedRoutes requireRole={['admin']} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="manage-products" element={<ManageProducts />} />
            <Route path="manage-staff" element={<ManageStaff />} />
            <Route path="low-stock" element={<LowStockAlerts />} />
            <Route path="reports" element={<SalesReports />} />
          </Route>
        </Route>

         {/* STAFF  */}
        <Route element={<ProtectedRoutes requireRole={['staff']} />}>
          <Route path="/staff" element={<StaffDashboard />}>
            <Route path="dashboard" element={<h1>Staff Dashboard Home</h1>} />
            <Route path="orders" element={<Orders />} />
            <Route path="update-stock" element={<UpdateStock />} />
            <Route path="sales-history" element={<SalesHistory />} />
          </Route>
        </Route>

        {/* CUSTOMER */}
        <Route element={<ProtectedRoutes requireRole={['customer']} />}>
          <Route path="/customer" element={<CustomerDashboard />}>
            <Route path="dashboard" element={<h1>Customer Dashboard Home</h1>} />
            <Route path="products" element={<Products />} />
            <Route path="cart" element={<Cart />} />
            <Route path="order-success" element={<OrderSuccess />} />
            <Route path="my-orders" element={<MyOrders />} />
          </Route>
        </Route>
        <Route path="/unauthorized" element={
          <p className="font-bold text-3xl mt-20 text-center">Unauthorized Access</p>
        }/>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
