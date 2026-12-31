# FileSure – Testing Documentation

## 1. Testing Objective

The objective is to verify that FileSure correctly loads company records, searches company information, applies filters and exports results.

## 2. Dataset Verification

| Test | Expected Result | Current Status |
|---|---|---|
| CSV file exists | File found | Passed |
| CSV import | Records imported | Passed |
| Company count | 600 records | Passed |
| CSV columns | 7 expected columns | Passed |
| Sample records | Company details displayed | Passed |

These results are based on the actual PowerShell CSV verification performed on 30 December 2026.

## 3. Backend Test Cases

| Test Case | Expected Result | Status |
|---|---|---|
| Health endpoint | API health response | Pending |
| List companies | Company records returned | Pending |
| Search by company name | Matching records returned | Pending |
| Search by company number | Matching company returned | Pending |
| Search by old name | Matching records returned | Pending |
| Typo-tolerant search | Relevant matches returned | Pending |
| State filter | State-specific results | Pending |
| Status filter | Status-specific results | Pending |
| Pagination | Correct result pages | Pending |
| Company details | Correct company record | Pending |
| CSV export | Downloadable CSV | Pending |

## 4. Frontend Test Cases

| Test Case | Expected Result | Status |
|---|---|---|
| Dashboard rendering | Dashboard loads | Pending |
| Search input | Accepts user query | Pending |
| Search results | Results displayed | Pending |
| Filters | Results update | Pending |
| Pagination | Page changes correctly | Pending |
| Loading state | Loading indicator appears | Pending |
| Empty state | Helpful message appears | Pending |
| Responsive layout | Works on different screens | Pending |

## 5. Integration Testing

Verify:
- Frontend API URL configuration.
- Axios request handling.
- Backend response structure.
- CORS configuration.
- Error handling.
- CSV export response.

## 6. Deployment Testing

Verify:
- Production frontend loads.
- Backend service starts.
- Production API requests succeed.
- Environment variables are configured.
- CORS allows the deployed frontend.

## 7. Testing Policy

A test should only be marked Passed after it has actually been executed and its result has been checked.

Do not mark pending tests as completed.