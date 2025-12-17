import React from "react";
import { Link } from "react-router-dom";

const OrderSuccess = () => {
  return (
    <div className="p-8 text-center">
      <h1 className="text-3xl font-bold mb-4">Order Placed Successfully!</h1>
      <p className="mb-6">Thank you for your purchase. You can view your orders in "My Orders".</p>
      <Link to="/customer/my-orders" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        View My Orders
      </Link>
    </div>
  );
};

export default OrderSuccess;
