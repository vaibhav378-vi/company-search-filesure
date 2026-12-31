# FileSure – System Architecture

## 1. Project Overview

FileSure is a full-stack company search application designed to help users find and identify companies using company numbers, current names and previous names.

The application uses a CSV dataset containing company records.

## 2. Technology Stack

### Frontend
- React
- Vite
- Axios
- CSS
- Lucide React

### Backend
- Node.js
- Express.js
- Fuse.js
- csv-parser
- dotenv

### Data Source
- CSV dataset containing company information.

## 3. High-Level Architecture

```text
User
 |
 v
React Frontend
 |
 | HTTP Requests
 v
Express REST API
 |
 v
Controller Layer
 |
 v
Search Service
 |
 v
Fuse.js Search Engine
 |
 v
CSV Data Loader
 |
 v
companies.csv
```

## 4. Backend Structure

- config: Loads and manages company dataset.
- controllers: Handles API requests and responses.
- routes: Defines REST API endpoints.
- services: Contains search and export logic.
- utils: Contains reusable CSV and fuzzy-search utilities.

## 5. Search Strategy

The application supports:
- Exact company number matching.
- Company name searching.
- Previous company name searching.
- Typo-tolerant fuzzy searching.
- State filtering.
- Company status filtering.

Fuse.js is used to perform fuzzy text matching.

## 6. API Design

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Server health |
| GET | /api/companies | Search and list companies |
| GET | /api/companies/filters | Available filters |
| GET | /api/companies/export | Export filtered results |
| GET | /api/companies/:companyNumber | Company details |

## 7. Data Flow

1. User enters a search query.
2. Frontend sends a request to the backend.
3. Backend receives the request through Express routes.
4. Controller calls the search service.
5. Search service processes the company records.
6. Matching results are returned as JSON.
7. Frontend displays the results.

## 8. Dataset

The project uses a CSV dataset with these fields:

- company_number
- name
- old_name
- state
- incorporated
- status
- paid_up_capital_inr

The dataset is loaded into application memory when the backend starts.

## 9. Design Considerations

- Separation of concerns.
- Reusable backend modules.
- Simple REST API structure.
- In-memory search for the supplied dataset.
- No database dependency for the initial implementation.

## 10. Future Improvements

- Database integration.
- Advanced search ranking.
- Authentication and user accounts.
- Automated testing.
- Production monitoring.