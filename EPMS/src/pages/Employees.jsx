import { useEffect, useState } from "react";
import axios from "axios";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [form, setForm] = useState({
    name: "",
    position: "",
    department: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_EMP = "http://localhost:5000/api/employees";
  const API_DEPT = "http://localhost:5000/api/departments";

  // 📥 FETCH DATA
  const fetchData = async () => {
    try {
      const [empRes, deptRes] = await Promise.all([
        axios.get(API_EMP),
        axios.get(API_DEPT),
      ]);

      setEmployees(empRes.data);
      setDepartments(deptRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 📝 HANDLE INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ➕ CREATE / ✏️ UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingId) {
        await axios.put(`${API_EMP}/${editingId}`, form);
      } else {
        await axios.post(API_EMP, form);
      }

      // Reset
      setForm({ name: "", position: "", department: "" });
      setEditingId(null);
      fetchData();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ✏️ EDIT
  const handleEdit = (emp) => {
    setForm({
      name: emp.name,
      position: emp.position,
      department: emp.department?._id || "",
    });
    setEditingId(emp._id);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ❌ DELETE
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this employee?")) return;

    try {
      await axios.delete(`${API_EMP}/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Employee Management</h1>
        <p className="text-gray-500">Manage all employees in the system</p>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow rounded-lg p-6 mb-8 space-y-4"
      >
        <h2 className="text-xl font-semibold">
          {editingId ? "Edit Employee" : "Add New Employee"}
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Employee Name"
            value={form.name}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />

          <input
            type="text"
            name="position"
            placeholder="Position"
            value={form.position}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />

          {/* ✅ DEPARTMENT DROPDOWN */}
          <select
            name="department"
            value={form.department}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          >
            <option value="">Select Department</option>
            {departments.map((dept) => (
              <option key={dept._id} value={dept._id}>
                {dept.name}
              </option>
            ))}
          </select>
        </div>

        <button
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          {loading
            ? "Processing..."
            : editingId
            ? "Update Employee"
            : "Add Employee"}
        </button>
      </form>

      {/* TABLE */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Position</th>
              <th className="p-3">Department</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id} className="border-t hover:bg-gray-50">
                <td className="p-3 font-medium">{emp.name}</td>
                <td className="p-3">{emp.position}</td>
                <td className="p-3">
                  {emp.department?.name || "N/A"}
                </td>

                <td className="p-3 flex justify-center gap-2">
                  <button
                    onClick={() => handleEdit(emp)}
                    className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(emp._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {employees.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center p-4">
                  No employees found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
