function escapeCSV(value) {
  const text = String(value ?? "");
  return `"${text.replace(/"/g, '""')}"`;
}

export function generateCSV(companies) {
  const columns = [
    "company_number",
    "name",
    "old_name",
    "state",
    "incorporated",
    "status",
    "paid_up_capital_inr"
  ];

  const header = columns.join(",");

  const rows = companies.map((company) =>
    columns.map((column) => escapeCSV(company[column])).join(",")
  );

  return [header, ...rows].join("\r\n");
}