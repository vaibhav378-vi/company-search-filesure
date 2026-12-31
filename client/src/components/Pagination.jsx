import { ChevronLeft, ChevronRight } from "lucide-react";

function Pagination({ page, totalPages, total, limit, onPageChange }) {
  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div className="pagination">
      <span className="pagination-info">
        Showing <strong>{start}–{end}</strong> of <strong>{total}</strong> companies
      </span>

      <div className="pagination-actions">
        <button
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft size={17} />
        </button>

        <span>Page <strong>{page}</strong> of <strong>{Math.max(totalPages, 1)}</strong></span>

        <button
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}

export default Pagination;