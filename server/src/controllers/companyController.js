import {
  searchCompanies,
  getCompanyByNumber,
  getAvailableFilters
} from "../services/searchService.js";

import { generateCSV } from "../services/exportService.js";

export function getAllCompanies(req, res, next) {
  try {
    const {
      q = "",
      state = "",
      status = "",
      page = "1",
      limit = "10"
    } = req.query;

    const pageNumber = Number(page);
    const pageSize = Number(limit);

    if (
      !Number.isInteger(pageNumber) ||
      !Number.isInteger(pageSize) ||
      pageNumber < 1 ||
      pageSize < 1 ||
      pageSize > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid pagination parameters."
      });
    }

    const results = searchCompanies({ query: q, state, status });

    const total = results.length;
    const totalPages = Math.ceil(total / pageSize);
    const startIndex = (pageNumber - 1) * pageSize;

    res.json({
      success: true,
      data: results.slice(startIndex, startIndex + pageSize),
      pagination: {
        total,
        page: pageNumber,
        limit: pageSize,
        totalPages
      }
    });
  } catch (error) {
    next(error);
  }
}

export function getCompanyDetails(req, res, next) {
  try {
    const company = getCompanyByNumber(req.params.companyNumber);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found."
      });
    }

    res.json({
      success: true,
      data: company
    });
  } catch (error) {
    next(error);
  }
}

export function getFilters(req, res) {
  res.json({
    success: true,
    data: getAvailableFilters()
  });
}

export function exportCompanies(req, res, next) {
  try {
    const { q = "", state = "", status = "" } = req.query;

    const results = searchCompanies({ query: q, state, status });
    const csv = generateCSV(results);

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="filesure-companies.csv"'
    );

    res.send("\uFEFF" + csv);
  } catch (error) {
    next(error);
  }
}