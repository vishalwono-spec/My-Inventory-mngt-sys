import React, { useEffect, useState } from "react";
import axios from "axios";

const SalesHistory = () => {
  const [sales, setSales] = useState([]);
  const [period, setPeriod] = useState("daily"); // default

  const fetchSales = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/staff/sales-history?period=${period}`
      );
      setSales(res.data.sales);
    } catch (error) {
      console.error("Error fetching sales history:", error);
    }
  };

  useEffect(() => {
    fetchSales();
  }, [period]);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Sales History</h1>

      <div className="mb-4">
        <label className="mr-2">Filter by:</label>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="border p-1 rounded"
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="all">All Time</option>
        </select>
      </div>

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Product</th>
            <th className="border p-2">Quantity</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Total</th>
            <th className="border p-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale) => (
            <tr key={sale._id}>
              <td className="border p-2">{sale.productName}</td>
              <td className="border p-2">{sale.quantity}</td>
              <td className="border p-2">{sale.price}</td>
              <td className="border p-2">{sale.total}</td>
              <td className="border p-2">
                {new Date(sale.createdAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SalesHistory;
