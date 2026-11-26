# Decisions

**Purpose:** Record agreed project choices and the boundaries they establish.

## Agreed

| Decision | Agreed direction | Reason or constraint |
|---|---|---|
| Development base | Continue in the existing public `Montilla007/Profiles` repository. | Preserve the existing portfolio project; do not create a replacement. |
| Frontend stack | React, TypeScript, Vite, and Tailwind CSS. | Agreed project technology choice. |
| Backend stack | Node.js, TypeScript, and Express 5. | Agreed project technology choice. |
| Profile content | Manage non-repository content in Google Sheets and read it from the backend. | Routine profile changes should not require website code edits or commits. |
| Project content | Feature repositories under `Montilla007` only when they contain an opt-in marker. | The owner controls which repository content appears publicly. |
| Contact | Preserve the existing Formspree contact form. | Retain the existing submission flow. |
| Deployment shape | Serve the built frontend from Express alongside the API. | Keep the frontend and API as one web application. |
| First-version persistence | Do not add a separate database or website admin editor. | Sheets and GitHub remain the sources of content. |

## Still open

Marker format and card overrides; full README versus selected sections; Sheet schema and credential setup; image hosting and accepted URL formats; visual direction; deployment host/domain; and refresh/cache interval. See `README.md` for the current questions.
