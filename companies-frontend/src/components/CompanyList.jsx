import { useEffect, useState } from "react";
import API from "../api";

export default function CompanyList({ refresh }) {
  const [companies, setCompanies] = useState([]);
  const [filters, setFilters] = useState({ name: "", industry: "", location: "" });

  const handleChange = (e) => {
    const newFilters = { ...filters, [e.target.name]: e.target.value };
    setFilters(newFilters);
    fetchFilteredCompanies(newFilters); // live update as user types
  };

  const fetchFilteredCompanies = async (filterValues) => {
    try {
      const query = new URLSearchParams(filterValues).toString();
      const res = await API.get(`/companies?${query}`);
      setCompanies(res.data);
    } catch (err) {
      console.error("❌ Error fetching companies:", err);
    }
  };

  useEffect(() => {
    fetchFilteredCompanies(filters);
  }, [refresh]);

  return (
    <div className="w-full max-w-4xl overflow-x-auto">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 justify-center mb-6">
        <input
          name="name"
          value={filters.name}
          onChange={handleChange}
          placeholder="Search by Name"
          className="px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white"
        />
        <input
          name="industry"
          value={filters.industry}
          onChange={handleChange}
          placeholder="Industry"
          className="px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white"
        />
        <input
          name="location"
          value={filters.location}
          onChange={handleChange}
          placeholder="Location"
          className="px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white"
        />
      </div>

      {/* Table */}
      <table className="w-full border border-gray-700 rounded text-white">
        <thead className="bg-gray-800">
          <tr>
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Industry</th>
            <th className="px-4 py-2 text-left">Location</th>
            <th className="px-4 py-2 text-left">Size</th>
            <th className="px-4 py-2 text-left">Founded</th>
          </tr>
        </thead>
        <tbody>
          {companies.length > 0 ? (
            companies.map((c) => (
              <tr key={c._id} className="border-t border-gray-700 hover:bg-gray-800 transition">
                <td className="px-4 py-2">{c.name}</td>
                <td className="px-4 py-2">{c.industry}</td>
                <td className="px-4 py-2">{c.location}</td>
                <td className="px-4 py-2">{c.size}</td>
                <td className="px-4 py-2">{c.foundedYear}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-4 text-gray-400">
                No companies found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
