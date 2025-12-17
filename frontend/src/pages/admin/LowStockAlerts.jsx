import React, { useState, useEffect } from "react";
import axios from "axios";

const LowStockAlerts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchLowStock = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/low-stock-products");
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching low stock products:", err.response?.data || err.message);
      }
    };

    fetchLowStock();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Low Stock Alerts</h2>

      {products.length === 0 ? (
        <p className="text-green-600 font-bold">No low stock products.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Item</th>
              <th className="border p-2">Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td className="border p-2 text-center">{p.name}</td>
                <td className="border p-2 text-red-600 font-bold text-center">{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default LowStockAlerts;
