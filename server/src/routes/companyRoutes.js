import express from "express";

import {
  getAllCompanies,
  getCompanyDetails,
  getFilters,
  exportCompanies
} from "../controllers/companyController.js";

const router = express.Router();

router.get("/", getAllCompanies);
router.get("/filters", getFilters);
router.get("/export", exportCompanies);
router.get("/:companyNumber", getCompanyDetails);

export default router;