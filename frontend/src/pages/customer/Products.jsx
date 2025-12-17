import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/customer/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err.response?.data || err.message);
    }
  };

  const addToCart = async (productId) => {
    if (!user || !user._id) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    try {
      await axios.post(
        `http://localhost:5000/api/customer/cart/${user._id}/add`,
        { productId, quantity: 1 }
      );
      alert("Product added to cart!");
    } catch (err) {
      console.error("Error adding to cart:", err.response?.data || err.message);
      alert("Error adding product to cart!");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product._id} className="border p-4 rounded shadow">
            <h3 className="font-semibold">{product.name}</h3>
            <p>Price: ₹{product.price}</p>
            <p>Stock: {product.stock}</p>
            <button
              className="mt-2 bg-blue-600 text-white px-3 py-1 rounded"
              onClick={() => addToCart(product._id)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
