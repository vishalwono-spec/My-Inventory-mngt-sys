import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

const MyOrders = () => {
  const { user } = useAuth();
  const customerId = user._id;

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/customer/my-orders/${customerId}`);
      setOrders(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Orders</h2>
      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="border p-4 mb-3 rounded shadow">
            <p>Order ID: {order._id}</p>
            <p>Total Amount: ₹{order.totalAmount}</p>
            <ul>
              {order.products.map((item) => (
                <li key={item.product._id}>
                  {item.product.name} - Qty: {item.quantity} - Price: ₹{item.price}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

export default MyOrders;
