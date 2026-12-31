import { getCompanies } from "../config/dataLoader.js";
import { createSearchIndex } from "../utils/fuzzySearch.js";

let cachedCompanies = null;
let searchIndex = null;

function getSearchIndex(companies) {
  if (cachedCompanies !== companies) {
    cachedCompanies = companies;
    searchIndex = createSearchIndex(companies);
  }

  return searchIndex;
}

export function searchCompanies({
  query = "",
  state = "",
  status = ""
} = {}) {
  const companies = getCompanies();
  const normalizedQuery = query.trim();

  let results;

  if (!normalizedQuery) {
    results = [...companies];
  } else {
    const exactMatches = companies.filter((company) =>
      company.company_number.toLowerCase() ===
      normalizedQuery.toLowerCase()
    );

    const fuzzyMatches = getSearchIndex(companies)
      .search(normalizedQuery)
      .map((result) => result.item);

    results = [
      ...exactMatches,
      ...fuzzyMatches.filter(
        (item) => !exactMatches.includes(item)
      )
    ];
  }

  if (state) {
    results = results.filter(
      (company) =>
        company.state.toLowerCase() === state.toLowerCase()
    );
  }

  if (status) {
    results = results.filter(
      (company) =>
        company.status.toLowerCase() === status.toLowerCase()
    );
  }

  return results;
}

export function getCompanyByNumber(companyNumber) {
  return getCompanies().find(
    (company) =>
      company.company_number.toLowerCase() ===
      companyNumber.toLowerCase()
  );
}

export function getAvailableFilters() {
  const companies = getCompanies();

  return {
    states: [...new Set(companies.map((c) => c.state))].filter(Boolean).sort(),
    statuses: [...new Set(companies.map((c) => c.status))].filter(Boolean).sort()
  };
}