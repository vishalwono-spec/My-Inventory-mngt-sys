import React, { useState, useEffect } from "react";
import axios from "axios";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    sku: "",
    price: "",
    stock: "",
  });
  const [editingId, setEditingId] = useState(null);

  
  // Fetch products on page load
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err.response?.data || err.message);
      }
    };
    fetchProducts();
  }, []);

  
  // Handle form input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or Update product
  const saveProduct = async () => {
    if (!form.name || !form.sku || !form.price || !form.stock) {
      alert("All fields required!");
      return;
    }

    try {
      if (editingId) {
        // Edit mode
        const res = await axios.put(
          `http://localhost:5000/api/admin/update-product/${editingId}`,
          form
        );
        setProducts(
          products.map((p) => (p._id === editingId ? res.data : p))
        );
        setEditingId(null);
      } else {
        // Add mode
        const res = await axios.post(
          "http://localhost:5000/api/admin/add-product",
          form
        );
        setProducts([res.data, ...products]);
      }
      setForm({ name: "", sku: "", price: "", stock: "" });
    } catch (err) {
      console.error("Error saving product:", err.response?.data || err.message);
    }
  };


  // Delete product
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/admin/delete-product/${id}`);
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Error deleting product:", err.response?.data || err.message);
    }
  };


  // Edit product
  const editProduct = (product) => {
    setForm({
      name: product.name,
      sku: product.sku,
      price: product.price,
      stock: product.stock,
    });
    setEditingId(product._id);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Products</h1>

      {/* Add / Edit Product Form */}
      <div className="bg-gray-100 p-4 rounded mb-6">
        <h2 className="font-bold mb-2">{editingId ? "Edit Product" : "Add Product"}</h2>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          className="border p-2 mr-2"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="sku"
          placeholder="SKU"
          className="border p-2 mr-2"
          value={form.sku}
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          className="border p-2 mr-2"
          value={form.price}
          onChange={handleChange}
        />
        <input
          type="number"
          name="stock"
          placeholder="Stock"
          className="border p-2 mr-2"
          value={form.stock}
          onChange={handleChange}
        />
        <button className="bg-blue-500 text-white  p-2 rounded" onClick={saveProduct}>
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </div>

      {/* Product Table */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">SKU</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Stock</th>
            <th className="p-2 border ">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
          <tr key={p._id}>
            <td className="border p-2 text-center">{p.name}</td>
            <td className="border p-2 text-center">{p.sku}</td>
            <td className="border p-2 text-center">{p.price}</td>
            <td className="border p-2 text-center">{p.stock}</td>
            <td className="border p-2">
              <div className="flex justify-center gap-2">
                <button 
                  className="bg-yellow-500 text-white p-2 rounded"
                  onClick={() => editProduct(p)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white p-2 rounded"
                  onClick={() => deleteProduct(p._id)}
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}

        </tbody>
      </table>
    </div>
  );
};

export default ManageProducts;
