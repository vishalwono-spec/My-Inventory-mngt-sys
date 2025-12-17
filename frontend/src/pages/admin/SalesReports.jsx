import React, { useEffect, useState } from "react";
import axios from "axios";

const SalesReports = () => {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    const fetchSales = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/sales-report");
        setSales(res.data);
      } catch (err) {
        console.error("Error fetching sales:", err.response?.data || err.message);
      }
    };
    fetchSales();
  }, []);

  const downloadCSV = () => {
    if (sales.length === 0) return alert("No sales data available!");

    const headers = ["Item", "Qty", "Price", "Date"];
    const csvRows = [headers.join(",")];

    sales.forEach((order) => {
      order.items.forEach((item) => {
        const row = [
          item.name,
          item.quantity,
          item.price,
          new Date(order.createdAt).toLocaleDateString(),
        ];
        csvRows.push(row.join(","));
      });
    });

    const csvData = csvRows.join("\n");
    const blob = new Blob([csvData], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "sales_report.csv";
    link.click();
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Sales Reports</h1>

      <button
        onClick={downloadCSV}
        className="bg-green-600 text-white p-2 rounded"
      >
        Export CSV
      </button>
    </div>
  );
};

export default SalesReports;
