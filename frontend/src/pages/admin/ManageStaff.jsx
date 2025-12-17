import React, { useState, useEffect } from "react";
import axios from "axios";

const ManageStaff = () => {
  const [staff, setStaff] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", status: "active" });
  const [editingId, setEditingId] = useState(null);

  
  // Fetch staff on page load
  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/staff");
        setStaff(res.data);
      } catch (err) {
        console.error("Error fetching staff:", err.response?.data || err.message);
      }
    };
    fetchStaff();
  }, []);

  
  // Handle form input changes
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });


  // Add or Update staff
  const saveStaff = async () => {
    if (!form.name || !form.email) return alert("All fields required!");

    try {
      if (editingId) {
        // Edit mode
        const res = await axios.put(
          `http://localhost:5000/api/admin/update-staff/${editingId}`,
          form
        );
        setStaff(staff.map((s) => (s._id === editingId ? res.data : s)));
        setEditingId(null);
      } else {
        // Add mode
        const res = await axios.post(
          "http://localhost:5000/api/admin/add-staff",
          form
        );
        setStaff([res.data, ...staff]); // ✅ turant add
      }
      setForm({ name: "", email: "", status: "active" });
    } catch (err) {
      console.error("Error saving staff:", err.response?.data || err.message);
    }
  };

 
  // Toggle status
  const toggleStatus = async (id) => {
    try {
      const staffMember = staff.find((s) => s._id === id);
      if (!staffMember) return;
      const newStatus = staffMember.status === "active" ? "disabled" : "active";

      const res = await axios.put(
        `http://localhost:5000/api/admin/update-staff/${id}`,
        { ...staffMember, status: newStatus }
      );
      setStaff(staff.map((s) => (s._id === id ? res.data : s)));
    } catch (err) {
      console.error("Error toggling status:", err.response?.data || err.message);
    }
  };

 
  // Edit staff
  const editStaff = (s) => {
    setForm({
      name: s.name || "",
      email: s.email || "",
      status: s.status || "active",
    });
    setEditingId(s._id);
  };

  // Delete staff
  const deleteStaff = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/admin/delete-staff/${id}`);
      setStaff(staff.filter((s) => s._id !== id));
    } catch (err) {
      console.error("Error deleting staff:", err.response?.data || err.message);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Staff</h1>

      {/* Add / Edit Staff Form */}
      <div className="bg-gray-100 p-4 rounded mb-6">
        <h2 className="font-bold mb-2">
          {editingId ? "Edit Staff" : "Add Staff"}
        </h2>
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="border p-2 mr-2"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border p-2 mr-2"
          value={form.email}
          onChange={handleChange}
        />
        <button
          className="bg-blue-500 text-white p-2 rounded"
          onClick={saveStaff}
        >
          {editingId ? "Update Staff" : "Add Staff"}
        </button>
      </div>

      {/* Staff Table */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {staff.map((s) => (
            <tr key={s._id}>
              <td className="border p-2 text-center">{s.name}</td>
              <td className="border p-2 text-center">{s.email}</td>
              <td className="border p-2 text-center">{s.status}</td>
              <td className="border p-2">
                <div className="flex justify-center gap-2">
                  <button
                    className="bg-yellow-500 text-white p-2 rounded"
                    onClick={() => editStaff(s)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white p-2 rounded"
                    onClick={() => deleteStaff(s._id)}
                  >
                    Delete
                  </button>
                  <button
                    className="bg-green-500 text-white p-2 rounded"
                    onClick={() => toggleStatus(s._id)}
                  >
                    Toggle Status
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

export default ManageStaff;
