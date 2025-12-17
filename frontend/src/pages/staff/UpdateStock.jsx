import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateStock = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/customer/products");
      setProducts(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const handleStockChange = (productId, newQuantity) => {
    setProducts((prev) =>
      prev.map((p) => (p._id === productId ? { ...p, stock: newQuantity } : p))
    );
  };

  const updateStock = async (productId, quantity) => {
    try {
      await axios.put(`http://localhost:5000/api/staff/products/${productId}/update-stock`, { quantity });
      alert("Stock updated successfully!");
    } catch (err) {
      console.error("Error updating stock:", err);
      alert("Failed to update stock");
    }
  };

  if (loading) return <p>Loading products...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Update Product Stock</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Product</th>
            <th className="p-2 border">Stock</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id}>
              <td className="p-2 border text-center">{product.name}</td>
              <td className="p-2 border text-center">
                <input
                  type="number"
                  value={product.stock}
                  onChange={(e) => handleStockChange(product._id, parseInt(e.target.value))}
                  className="border px-2 py-1 w-20"
                />
              </td>
              <td className="p-2 border text-center">
                <button
                  onClick={() => updateStock(product._id, product.stock)}
                  className="bg-blue-600 text-white px-3 py-1 rounded"
                >
                  Update
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UpdateStock;
