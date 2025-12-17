import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { user } = useAuth();
  const customerId = user?._id;
  const navigate = useNavigate();

  const [cart, setCart] = useState({ products: [] });

  
  // Fetch cart 

  useEffect(() => {
    if (customerId) fetchCart();
  }, [customerId]);

  const fetchCart = async () => {
    if (!customerId) {
      console.log("User not logged in. Cannot fetch cart.");
      return;
    }
    try {
      const res = await axios.get(
        `http://localhost:5000/api/customer/cart/${customerId}`
      );
      setCart(res.data);
    } catch (err) {
      console.error("Error fetching cart:", err.response?.data || err.message);
    }
  };

  const checkout = async () => {
    if (!customerId) {
      alert("User not logged in!");
      navigate("/login");
      return;
    }
    try {
      await axios.post(
        `http://localhost:5000/api/customer/cart/${customerId}/checkout`
      );
      alert("Order placed successfully!");
      navigate("/customer/order-success");
    } catch (err) {
      console.error("Checkout error:", err.response?.data || err.message);
      alert("Something went wrong during checkout.");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Cart</h2>
      {cart.products.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">Product</th>
              <th className="p-2 border">Quantity</th>
            </tr>
          </thead>
          <tbody>
            {cart.products.map((item) => (
              <tr key={item.product._id}>
                <td className="p-2 border">{item.product.name}</td>
                <td className="p-2 border">{item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {cart.products.length > 0 && (
        <button
          className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
          onClick={checkout}
        >
          Checkout
        </button>
      )}
    </div>
  );
};

export default Cart;
