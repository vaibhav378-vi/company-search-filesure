import Fuse from "fuse.js";

export function createSearchIndex(companies) {
  return new Fuse(companies, {
    keys: [
      { name: "name", weight: 0.5 },
      { name: "old_name", weight: 0.3 },
      { name: "company_number", weight: 0.2 }
    ],
    threshold: 0.4,
    ignoreLocation: true,
    includeScore: true,
    minMatchCharLength: 2
  });
}