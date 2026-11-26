# Dynamic Personal Website

## Overview

Redevelop the existing personal portfolio as a responsive website for visitors, recruiters, and collaborators. Google Sheets will provide public profile content, while opted-in GitHub repositories will provide project details. This lets the owner update portfolio content in its source without routine website code changes.

The development base is the existing public [`Montilla007/Profiles`](https://github.com/Montilla007/Profiles) repository. The project is planned; redevelopment has not started.

## Features

### Core features

- Responsive home, profile, biography, skills, project, certificate, resume, social, and contact sections.
- Profile content managed in Google Sheets and read by the backend.
- Project discovery limited to the owner's repositories that contain an opt-in marker, with project detail pages based on repository README content and images.
- Existing Formspree contact form retained.
- Public, read-only JSON API under `/api/v1` for profile and project data.
- Vite frontend build served by Express as one web application.

See [FEATURES.md](docs/FEATURES.md) for scope and API behavior.

### Future features

- Blog or article publishing.
- Additional portfolio sections and structured content types.
- Optional administration interface if direct Sheet editing no longer fits.

These are outside the first version. See [DECISIONS.md](docs/DECISIONS.md) for agreed boundaries.

## Requirements

- Current desktop and mobile browsers.
- Node.js for the web application.
- A Google Sheet accessible to backend-only, read-only credentials.
- GitHub public API access for repositories under `Montilla007`.
- Existing Formspree integration for contact submissions.

The API routes are `GET /api/v1/profile`, `GET /api/v1/projects`, and `GET /api/v1/projects/:repo`. Responses are JSON. Successful reads return `200`; missing or non-opted-in repositories return `404`; unavailable upstream data returns a predictable service error when no usable cached data is available. Exact response fields, error shape, and caching behavior remain open. No public write routes or visitor accounts are planned.

## Technology and architecture

- **Frontend:** React, TypeScript, Vite, and Tailwind CSS.
- **Backend:** Node.js, TypeScript, and Express 5.
- **Content sources:** Google Sheets for profile content; opted-in GitHub repositories for project content.
- **Deployment:** Express serves the built Vite frontend and the versioned API.
- **Persistence:** No separate database in the first version.

Google and GitHub access stays on the backend. Sheet values are validated and filtered to public fields. README Markdown and image references are treated as untrusted and sanitized before display. See [ARCHITECTURE.md](docs/ARCHITECTURE.md) for flows and repository layout.

## Getting started

Redevelopment setup and run commands have not been established. The existing repository contains the current portfolio; the new React/Vite and Express application setup will be documented here when implementation begins. Continue development in the existing [`Profiles` repository](https://github.com/Montilla007/Profiles); do not create a replacement repository.

## Open questions

1. What marker filename and format opts a repository in, and can it override project card fields?
2. Should detail pages render each README in full or selected sections?
3. What Sheet tabs and columns will represent each portfolio section, and how will read-only credentials be provisioned?
4. Where will profile and project images be hosted, and which URL formats will be accepted?
5. What visual direction, deployment host/domain, and content refresh/cache interval should be used?

## Project documentation

- [Project context](docs/PROJECT_CONTEXT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Features and API scope](docs/FEATURES.md)
- [Decisions](docs/DECISIONS.md)
- [Development log](docs/DEVELOPMENT_LOG.md)
- [Project rules](PROJECT-RULES.md)
- [Agent documentation guide](AGENTS.md)
