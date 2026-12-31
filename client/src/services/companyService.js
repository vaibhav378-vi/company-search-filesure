import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json"
  }
});

export async function fetchCompanies(params = {}) {
  const response = await api.get("/companies", { params });
  return response.data;
}

export async function fetchFilters() {
  const response = await api.get("/companies/filters");
  return response.data.data;
}

export async function fetchCompanyDetails(companyNumber) {
  const response = await api.get(
    `/companies/${encodeURIComponent(companyNumber)}`
  );
  return response.data.data;
}

export async function exportCompanies(params = {}) {
  const response = await api.get("/companies/export", {
    params,
    responseType: "blob"
  });

  const blobUrl = window.URL.createObjectURL(
    new Blob([response.data], { type: "text/csv;charset=utf-8;" })
  );

  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = "filesure-companies.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(blobUrl);
}