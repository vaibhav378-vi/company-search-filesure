import { X, Building2, Hash, MapPin, CalendarDays, IndianRupee } from "lucide-react";

function Detail({ icon: Icon, label, value }) {
  return (
    <div className="detail-item">
      <div className="detail-icon"><Icon size={17} /></div>
      <div>
        <small>{label}</small>
        <strong>{value || "Not available"}</strong>
      </div>
    </div>
  );
}

function CompanyCard({ company, onClose }) {
  if (!company) return null;

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <section
        className="company-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="company-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-company-icon"><Building2 size={25} /></div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <h2 id="company-modal-title">{company.name}</h2>
        <p className="modal-subtitle">Company information and registration details</p>

        <span className={`status-badge ${
          company.status?.toLowerCase() === "active"
            ? "status-active"
            : "status-inactive"
        }`}>
          <span className="status-dot"></span>
          {company.status}
        </span>

        <div className="details-grid">
          <Detail icon={Hash} label="Company Number" value={company.company_number} />
          <Detail icon={MapPin} label="Registered State" value={company.state} />
          <Detail icon={CalendarDays} label="Incorporation Date" value={company.incorporated} />
          <Detail icon={IndianRupee} label="Paid-up Capital" value={
            company.paid_up_capital_inr
              ? `₹${Number(company.paid_up_capital_inr).toLocaleString("en-IN")}`
              : "Not available"
          } />
        </div>

        <div className="former-name">
          <small>Previous Company Name</small>
          <strong>{company.old_name || "No previous name available"}</strong>
        </div>

        <button className="modal-done" onClick={onClose}>Close Details</button>
      </section>
    </div>
  );
}

export default CompanyCard;