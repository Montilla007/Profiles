# Architecture

**Purpose:** Explain the planned application structure and the way its main parts communicate.

## System overview

The React frontend requests public profile and project data from the TypeScript/Express backend through `/api/v1`. The backend reads profile content from Google Sheets and discovers opted-in repositories under `Montilla007` through GitHub's public API. Express also serves the built Vite frontend, so the site and API run as one web application.

## Source layout

The existing repository currently contains `static/` for the current portfolio and `backend/` for its existing server. The planned redevelopment has both frontend and backend applications and should use `src/frontend/` and `src/backend/`, following framework conventions within each. Do not move the existing folders as part of documentation-only work; implementation planning will account for the transition.

## Data and request flows

1. The browser requests profile or project data from the public versioned API.
2. The backend obtains profile values from Google Sheets or project metadata and README content from GitHub.
3. The backend validates Sheet values and returns only public fields. It includes project content only for repositories with the agreed marker.
4. README Markdown is rendered with sanitization; repository-relative image paths are resolved against that repository and unsafe schemes are rejected.
5. The frontend displays a clear fallback when data cannot be loaded. The existing Formspree form continues to submit directly through its established integration.

## Technology choices

- React, TypeScript, Vite, and Tailwind CSS for the frontend.
- Node.js, TypeScript, and Express 5 for the backend.
- Google Sheets API with backend-only, read-only credentials.
- GitHub public API for repository discovery and project content.
- No separate database in the first version; Express serves the frontend build and API together.

Sheet layout, credentials setup, marker format, README selection, image URL policy, cache interval, and deployment target remain open. See `README.md`.
