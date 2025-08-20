# Backend Recruitment Task Solution

## Run Instructions

```bash
npm install
npm start
```

Server runs on `http://localhost:3000/cities`

## Approach

1. Fetches pollution data from mock API.
2. Validates and filters only actual city names.
3. Enriches with Wikipedia short descriptions (cached in memory).
4. Returns JSON with `city`, `country`, `aqi`, `description`.

## City Validation

- Non-empty string.
- Matches regex `[a-zA-Z\s\-]+`.
- Not a placeholder like `N/A`, `Unknown`, `Test`, etc.

## Limitations

- Wikipedia may not have entries for some small towns.
- In-memory cache resets on restart.
- Mock API corruption handling uses heuristic filtering.
