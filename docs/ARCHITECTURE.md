# Architecture

**Purpose:** Explain the planned application structure and the way its main parts communicate.

## System overview

The React frontend requests public profile and project data from the TypeScript/Express backend through `/api/v1`. The backend reads profile content from Google Sheets and discovers opted-in repositories under `Montilla007` through GitHub's public API. Express also serves the built Vite frontend, so the site and API run as one web application.

## Source layout

The existing portfolio remains in `static/`. The redeveloped applications live under `src/frontend/` and `src/backend/`. The backend keeps HTTP routes, controllers, profile data parsing, and upstream Sheet access in separate modules:

```text
src/backend/src/
  app.ts
  server.ts
  routes/
  controllers/
  models/
  services/
  middleware/
  errors/
```

Routes map API paths to controllers; controllers shape successful HTTP responses; models normalize and validate website profile data; services fetch public Sheet rows through token-checked Apps Script. `GET /api/v1/profile` returns all non-empty rows from the public `Profile` tab, while `GET /api/v1/profile/website` returns only the website-supported fields. Controllers and services pass failures to the shared error middleware using typed HTTP errors. Middleware logs request IDs, duration, and status, and formats missing-route and unexpected-error responses. Keep the API token server-side and private data out of the public Sheet tab.

## Data and request flows

1. The browser requests profile or project data from the public versioned API.
2. The backend obtains profile values from Google Sheets or project metadata and README content from GitHub.
3. The backend returns public Sheet values through the profile API and validates the website-specific profile shape. It includes project content only for repositories with the agreed marker.
4. README Markdown is rendered with sanitization; repository-relative image paths are resolved against that repository and unsafe schemes are rejected.
5. The frontend displays a clear fallback when data cannot be loaded. The existing Formspree form continues to submit directly through its established integration.

## Technology choices

- React, TypeScript, Vite, and Tailwind CSS for the frontend.
- Node.js, TypeScript, and Express 5 for the backend.
- Google Apps Script web app returning public Google Sheets values as JSON after validating a backend-only API token.
- GitHub public API for repository discovery and project content.
- No separate database in the first version; Express serves the frontend build and API together.

Sheet layout, credentials setup, marker format, README selection, image URL policy, cache interval, and deployment target remain open. See `README.md`.
