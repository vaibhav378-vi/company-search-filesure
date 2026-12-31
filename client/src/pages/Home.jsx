import { useCallback, useEffect, useState } from "react";
import {
  Building2,
  Download,
  Search,
  Activity,
  RefreshCw,
  AlertCircle,
  X
} from "lucide-react";

import Navbar from "../components/Navbar.jsx";
import SearchBar from "../components/SearchBar.jsx";
import FilterPanel from "../components/FilterPanel.jsx";
import CompanyTable from "../components/CompanyTable.jsx";
import CompanyCard from "../components/CompanyCard.jsx";
import EmptyState from "../components/EmptyState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import Pagination from "../components/Pagination.jsx";

import {
  fetchCompanies,
  fetchFilters,
  exportCompanies,
  fetchCompanyDetails
} from "../services/companyService.js";

const PAGE_SIZE = 10;

function Home() {
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [filters, setFilters] = useState({ states: [], statuses: [] });

  const [companies, setCompanies] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: PAGE_SIZE,
    totalPages: 0
  });

  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [selectedCompany, setSelectedCompany] = useState(null);

  const loadFilters = useCallback(async () => {
    try {
      const data = await fetchFilters();
      setFilters(data);
    } catch (err) {
      console.error("Filter loading failed:", err);
    }
  }, []);

  const loadCompanies = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetchCompanies({
        q: searchTerm,
        state: selectedState,
        status: selectedStatus,
        page,
        limit: PAGE_SIZE
      });

      setCompanies(response.data || []);
      setPagination(response.pagination || {
        total: 0,
        page,
        limit: PAGE_SIZE,
        totalPages: 0
      });
    } catch (err) {
      console.error("Company loading failed:", err);

      setCompanies([]);
      setError(
        err.response?.data?.message ||
        "Unable to connect to the server. Please check the backend."
      );
    } finally {
      setLoading(false);
    }
  }, [searchTerm, selectedState, selectedStatus, page]);

  useEffect(() => {
    loadFilters();
  }, [loadFilters]);

  useEffect(() => {
    loadCompanies();
  }, [loadCompanies]);

  const handleSearch = (event) => {
    event.preventDefault();
    setPage(1);
    setSearchTerm(query.trim());
  };

  const handleReset = () => {
    setQuery("");
    setSearchTerm("");
    setSelectedState("");
    setSelectedStatus("");
    setPage(1);
  };

  const handleExport = async () => {
    setExporting(true);

    try {
      await exportCompanies({
        q: searchTerm,
        state: selectedState,
        status: selectedStatus
      });
    } catch (err) {
      console.error("Export failed:", err);
      setError("Unable to export the company records.");
    } finally {
      setExporting(false);
    }
  };

  const handleSelectCompany = async (company) => {
    try {
      const details = await fetchCompanyDetails(company.company_number);
      setSelectedCompany(details);
    } catch (err) {
      console.error("Company details loading failed:", err);
      setSelectedCompany(company);
    }
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">F</div>
          <div>
            <strong>FileSure</strong>
            <small>COMPANY INTELLIGENCE</small>
          </div>
        </div>

        <div className="sidebar-section-label">WORKSPACE</div>

        <div className="sidebar-link active">
          <Search size={18} />
          <span>Company Search</span>
        </div>

        <div className="sidebar-section-label sidebar-bottom-label">
          DATA SOURCE
        </div>

        <div className="sidebar-data-card">
          <div className="data-card-icon"><Building2 size={17} /></div>
          <div>
            <strong>Company Database</strong>
            <small>CSV Dataset</small>
          </div>
          <span className="online-dot"></span>
        </div>

        <div className="sidebar-footer">
          <span className="footer-dot"></span>
          FileSure Workspace
          <small>Version 1.0.0</small>
        </div>
      </aside>

      <main className="main-content">
        <Navbar />

        <div className="page-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">COMPANY INTELLIGENCE PLATFORM</div>
              <h1>Company Search</h1>
              <p>Discover, search and explore company registration information.</p>
            </div>

            <button
              className="export-button"
              onClick={handleExport}
              disabled={exporting || loading}
            >
              <Download size={17} />
              {exporting ? "Exporting..." : "Export CSV"}
            </button>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon purple"><Building2 size={20} /></div>
              <div>
                <span>Total Companies</span>
                <strong>{pagination.total.toLocaleString("en-IN")}</strong>
                <small>Matching current search</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon blue"><Search size={20} /></div>
              <div>
                <span>Search Results</span>
                <strong>{companies.length}</strong>
                <small>Records on this page</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green"><Activity size={20} /></div>
              <div>
                <span>Available States</span>
                <strong>{filters.states.length}</strong>
                <small>States in dataset</small>
              </div>
            </div>
          </div>

          <section className="search-section">
            <div className="section-heading">
              <div>
                <h2>Find a company</h2>
                <p>Search using a company name, former name or identification number.</p>
              </div>
              <span className="dataset-label">
                <span className="online-dot"></span>
                Company database
              </span>
            </div>

            <SearchBar
              value={query}
              onChange={setQuery}
              onSearch={handleSearch}
              onClear={() => {
                setQuery("");
                setSearchTerm("");
                setPage(1);
              }}
            />

            <FilterPanel
              filters={filters}
              selectedState={selectedState}
              selectedStatus={selectedStatus}
              onStateChange={(value) => {
                setSelectedState(value);
                setPage(1);
              }}
              onStatusChange={(value) => {
                setSelectedStatus(value);
                setPage(1);
              }}
              onReset={handleReset}
            />
          </section>

          <section className="results-section">
            <div className="results-heading">
              <div>
                <h2>Company Directory</h2>
                <p>Browse company registration records.</p>
              </div>

              <button
                className="refresh-button"
                onClick={loadCompanies}
                disabled={loading}
              >
                <RefreshCw size={15} />
                Refresh
              </button>
            </div>

            {error && (
              <div className="error-message">
                <AlertCircle size={19} />
                <span>{error}</span>
                <button onClick={() => setError("")} aria-label="Dismiss error">
                  <X size={17} />
                </button>
              </div>
            )}

            <div className="results-card">
              {loading ? (
                <LoadingState />
              ) : companies.length > 0 ? (
                <>
                  <CompanyTable
                    companies={companies}
                    onSelect={handleSelectCompany}
                  />

                  <Pagination
                    page={pagination.page}
                    totalPages={pagination.totalPages}
                    total={pagination.total}
                    limit={pagination.limit}
                    onPageChange={setPage}
                  />
                </>
              ) : (
                <EmptyState query={searchTerm} />
              )}
            </div>
          </section>

          <footer className="page-footer">
            <span>© 2026 FileSure. Company information search platform.</span>
            <span>Built for smarter company discovery.</span>
          </footer>
        </div>
      </main>

      {selectedCompany && (
        <CompanyCard
          company={selectedCompany}
          onClose={() => setSelectedCompany(null)}
        />
      )}
    </div>
  );
}

export default Home;