import { Filter, RotateCcw } from "lucide-react";

function FilterPanel({
  filters,
  selectedState,
  selectedStatus,
  onStateChange,
  onStatusChange,
  onReset
}) {
  return (
    <div className="filter-panel">
      <div className="filter-heading">
        <div className="filter-title">
          <Filter size={17} />
          <span>Filters</span>
        </div>

        <button className="reset-button" onClick={onReset}>
          <RotateCcw size={14} />
          Reset
        </button>
      </div>

      <div className="filter-controls">
        <label className="filter-field">
          <span>Company State</span>
          <select
            value={selectedState}
            onChange={(event) => onStateChange(event.target.value)}
          >
            <option value="">All States</option>
            {filters.states?.map((state) => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>Company Status</span>
          <select
            value={selectedStatus}
            onChange={(event) => onStatusChange(event.target.value)}
          >
            <option value="">All Statuses</option>
            {filters.statuses?.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}

export default FilterPanel;