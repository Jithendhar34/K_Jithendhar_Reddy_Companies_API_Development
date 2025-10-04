import express from "express";
import { createCompany, getCompanies, deleteCompany } from "../controllers/companyController.js";

const router = express.Router();

router.post("/", createCompany);
router.get("/", getCompanies);
router.delete("/:id", deleteCompany); // ✅ Delete route

export default router;
