import { SearchX } from "lucide-react";

function EmptyState({ query }) {
  return (
    <div className="empty-state">
      <div className="empty-icon"><SearchX size={31} /></div>
      <h3>No companies found</h3>
      <p>
        {query
          ? `We couldn't find a company matching "${query}". Try another name or company number.`
          : "There are no companies matching the selected filters."}
      </p>
    </div>
  );
}

export default EmptyState;