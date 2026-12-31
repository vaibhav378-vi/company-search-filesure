import { ArrowUpRight, Building2, Eye } from "lucide-react";

function CompanyTable({ companies, onSelect }) {
  return (
    <div className="table-scroll">
      <table className="company-table">
        <thead>
          <tr>
            <th>COMPANY</th>
            <th>COMPANY NUMBER</th>
            <th>STATE</th>
            <th>INCORPORATED</th>
            <th>STATUS</th>
            <th>PAID-UP CAPITAL</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {companies.map((company) => (
            <tr key={company.company_number}>
              <td>
                <div className="company-name-cell">
                  <div className="company-icon">
                    <Building2 size={17} />
                  </div>
                  <div>
                    <strong>{company.name}</strong>
                    {company.old_name && (
                      <small>Formerly {company.old_name}</small>
                    )}
                  </div>
                </div>
              </td>

              <td>
                <span className="company-number">
                  {company.company_number}
                </span>
              </td>

              <td>{company.state || "—"}</td>
              <td>{company.incorporated || "—"}</td>

              <td>
                <span className={`status-badge ${
                  company.status?.toLowerCase() === "active"
                    ? "status-active"
                    : "status-inactive"
                }`}>
                  <span className="status-dot"></span>
                  {company.status || "Unknown"}
                </span>
              </td>

              <td className="capital-cell">
                {company.paid_up_capital_inr
                  ? `₹${Number(company.paid_up_capital_inr).toLocaleString("en-IN")}`
                  : "—"}
              </td>

              <td>
                <button
                  className="view-button"
                  onClick={() => onSelect(company)}
                  aria-label={`View ${company.name}`}
                >
                  <Eye size={16} />
                  <ArrowUpRight size={13} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CompanyTable;