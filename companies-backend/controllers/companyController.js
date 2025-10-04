import Company from "../models/Company.js";

// ✅ Create new company
export const createCompany = async (req, res) => {
  try {
    const company = new Company(req.body);
    const saved = await company.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ✅ Get companies (with filters)
export const getCompanies = async (req, res) => {
  try {
    const { name, industry, location } = req.query;
    const query = {};

    if (name) query.name = { $regex: name, $options: "i" };
    if (industry) query.industry = { $regex: industry, $options: "i" };
    if (location) query.location = { $regex: location, $options: "i" };

    const companies = await Company.find(query);
    res.status(200).json(companies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Delete company by ID
export const deleteCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }
    await company.deleteOne();
    res.status(200).json({ message: "Company deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
