import { useState } from "react";
import AddCompany from "./components/AddCompany";
import CompanyList from "./components/CompanyList";

export default function App() {
  const [refresh, setRefresh] = useState(false);

  const handleCompanyAdd = () => setRefresh((prev) => !prev);

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <h1 className="text-3xl font-bold text-purple-400 mb-6">
        Companies Management
      </h1>

      {/* Horizontal layout */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Add Company Form */}
        <div className="md:w-1/3">
          <AddCompany onAdd={handleCompanyAdd} />
        </div>

        {/* Company List Table */}
        <div className="md:w-2/3 overflow-x-auto">
          <CompanyList refresh={refresh} />
        </div>
      </div>
    </div>
  );
}
