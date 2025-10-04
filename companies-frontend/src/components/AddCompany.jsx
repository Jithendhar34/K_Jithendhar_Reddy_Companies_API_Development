import { useState } from "react";
import API from "../api";

export default function AddCompany({ onAdd }) {
  const [formData, setFormData] = useState({
    name: "",
    industry: "",
    location: "",
    size: "",
    foundedYear: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        size: Number(formData.size),
        foundedYear: Number(formData.foundedYear),
      };
      const res = await API.post("/companies", payload);
      alert("✅ Company added successfully!");
      onAdd && onAdd(res.data); // notify parent to refresh
      setFormData({ name: "", industry: "", location: "", size: "", foundedYear: "" });
    } catch (err) {
      console.error("❌ Error adding company:", err);
      alert("Failed to add company. Check console.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 bg-gray-800 text-white rounded-2xl shadow-lg mb-6 w-full max-w-2xl"
    >
      <h2 className="text-xl font-semibold mb-4 text-purple-400">Add Company</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Company Name"
          required
          className="p-2 rounded text-black"
        />
        <input
          name="industry"
          value={formData.industry}
          onChange={handleChange}
          placeholder="Industry"
          className="p-2 rounded text-black"
        />
        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Location"
          className="p-2 rounded text-black"
        />
        <input
          name="size"
          value={formData.size}
          onChange={handleChange}
          placeholder="Company Size"
          className="p-2 rounded text-black"
        />
        <input
          name="foundedYear"
          value={formData.foundedYear}
          onChange={handleChange}
          placeholder="Founded Year"
          className="p-2 rounded text-black"
        />
        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 rounded p-2 mt-2 sm:mt-0"
        >
          Add Company
        </button>
      </div>
    </form>
  );
}
