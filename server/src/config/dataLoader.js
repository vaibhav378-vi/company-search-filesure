import path from "path";
import { fileURLToPath } from "url";
import { parseCSV } from "../utils/csvParser.js";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

const csvPath = path.resolve(
  currentDirectory,
  "../../data/companies.csv"
);

let companies = [];

const requiredColumns = [
  "company_number",
  "name",
  "old_name",
  "state",
  "incorporated",
  "status",
  "paid_up_capital_inr"
];

export async function loadCompanies() {
  const records = await parseCSV(csvPath);

  if (!records.length) {
    throw new Error("Companies CSV is empty.");
  }

  const availableColumns = Object.keys(records[0]);

  const missingColumns = requiredColumns.filter(
    (column) => !availableColumns.includes(column)
  );

  if (missingColumns.length) {
    throw new Error(
      `Missing CSV columns: ${missingColumns.join(", ")}`
    );
  }

  companies = records.map((company) => ({
    ...company,
    company_number: company.company_number?.trim() || "",
    name: company.name?.trim() || "",
    old_name: company.old_name?.trim() || "",
    state: company.state?.trim() || "",
    status: company.status?.trim() || ""
  }));

  console.log(`Loaded ${companies.length} companies from CSV.`);

  return companies;
}

export function getCompanies() {
  return companies;
}