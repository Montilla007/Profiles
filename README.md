# Dynamic Personal Website

## Overview

Redevelop the existing personal portfolio as a responsive website for visitors, recruiters, and collaborators. Google Sheets will provide public profile content, while opted-in GitHub repositories will provide project details. This lets the owner update portfolio content in its source without routine website code changes.

The development base is the existing public [`Montilla007/Profiles`](https://github.com/Montilla007/Profiles) repository. The TypeScript backend and React/Vite frontend scaffold are initialized; implementation of the visual design is the next step.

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
- A Google Apps Script web app that returns public profile data as JSON.
- GitHub public API access for repositories under `Montilla007`.
- Existing Formspree integration for contact submissions.

The API routes are `GET /api/v1/profile`, `GET /api/v1/profile/website`, `GET /api/v1/projects`, and `GET /api/v1/projects/:repo`. The profile route returns all key/value fields from the public `Profile` tab; the website route returns only the supported website fields. Responses are JSON. Successful reads return `200`; missing or non-opted-in repositories return `404`; unavailable upstream data returns a predictable service error when no usable cached data is available. No public write routes or visitor accounts are planned.

## Technology and architecture

- **Frontend:** React, TypeScript, Vite, and Tailwind CSS.
- **Backend:** Node.js, TypeScript, and Express 5.
- **Content sources:** Google Sheets for profile content; opted-in GitHub repositories for project content.
- **Deployment:** Express serves the built Vite frontend and the versioned API.
- **Persistence:** No separate database in the first version.

Google and GitHub access stays on the backend. Sheet values are validated and filtered to public fields. README Markdown and image references are treated as untrusted and sanitized before display. See [ARCHITECTURE.md](docs/ARCHITECTURE.md) for flows and repository layout.

## Getting started

Continue development in the existing [`Profiles` repository](https://github.com/Montilla007/Profiles); do not create a replacement repository.

### Frontend development

The React, TypeScript, Vite, and Tailwind CSS scaffold is in `src/frontend/`. Start the Vite development server with:

```sh
cd src/frontend
npm install
npm run dev
```

Create a production build with `npm run build`. The screenshot in `img/Portfolio page.png` is the initial design reference; the scaffold still contains Vite's starter page.

### Google Sheets profile backend

The TypeScript backend can read public profile fields from the `Profile` sheet tab.

1. Keep only public data in the `Profile` tab.
2. In the Sheet, open **Extensions → Apps Script** and create a `doGet(e)` handler that verifies a token from `e.parameter.token`, then returns non-empty rows from the tab as JSON.
3. Store the token in Apps Script **Project Settings → Script Properties** as `API_TOKEN`.
4. Deploy the web app with **Execute as: Me** and **Who has access: Anyone**. The script must verify the token before returning data; keep only public data in the tab.
5. Copy `src/backend/.env.example` to `src/backend/.env`. Set `GOOGLE_SHEETS_WEB_APP_URL` to the deployed URL ending in `/exec` and set `API_TOKEN` to the same value as the Apps Script property. In Vercel, add both as server environment variables; never expose `API_TOKEN` to the frontend.
6. Use the following key/value layout on the `Profile` tab (column A is the field and column B is its value). The first API endpoint includes all non-empty key/value rows; the website endpoint filters to the listed supported fields:

| field | value |
| --- | --- |
| name | Portfolio owner name |
| headline | Public headline |
| photoUrl | https://example.com/photo.jpg |
| biography | Public biography |
| skills | JavaScript, TypeScript, React |
| certificates | Certificate One, Certificate Two |
| resumeUrl | https://example.com/resume.pdf |
| socialLinks | {"GitHub":"https://github.com/Montilla007"} |
| contactDetails | {"email":"public@example.com"} |

The backend fetches the JSON endpoint automatically when either profile route is requested. `GET /api/v1/profile` returns every non-empty key/value row, while `GET /api/v1/profile/website` returns only the supported fields shown above. Sheet edits are read from the endpoint without redeploying the Apps Script. Both routes return `503` with a predictable error shape when the endpoint or profile data is unavailable.

## Open questions

1. What marker filename and format opts a repository in, and can it override project card fields?
2. Should detail pages render each README in full or selected sections?
3. What Sheet tabs and columns will represent each portfolio section, and which fields should the Apps Script expose?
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
