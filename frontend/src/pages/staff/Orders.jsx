import React, { useEffect, useState } from "react";
import axios from "axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  
  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/staff/orders");
      setOrders(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching orders:", err.response?.data || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  
  const processOrder = async (orderId) => {
    try {
      await axios.post(`http://localhost:5000/api/staff/orders/${orderId}/process`);
      alert("Order processed successfully!");
      fetchOrders(); 
    } catch (err) {
      console.error("Error processing order:", err.response?.data || err.message);
      alert("Failed to process order.");
    }
  };

  if (loading) return <p>Loading orders...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Customer Orders</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">Order ID</th>
              <th className="p-2 border">Customer</th>
              <th className="p-2 border">Products</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td className="p-2 border">{order._id}</td>
                <td className="p-2 border">{order.customerName}</td>
                <td className="p-2 border">
                  {order.products.map(p => (
                    <div key={p.productId}>{p.name} x {p.quantity}</div>
                  ))}
                </td>
                <td className="p-2 border">{order.status}</td>
                <td className="p-2 border">
                  {order.status === "pending" && (
                    <button
                      className="bg-green-600 text-white px-3 py-1 rounded"
                      onClick={() => processOrder(order._id)}
                    >
                      Process
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Orders;
