# Project Rules

**Purpose:** Record agreed project-specific implementation constraints alongside the project overview and detailed requirements.

## Project-specific rules

### Architecture and code organization

- Continue redevelopment in the existing public `Montilla007/Profiles` repository; do not create a replacement repository.
- Use the stack and single-application deployment shape in `README.md` and `docs/ARCHITECTURE.md`.
- Keep the Google Sheets and GitHub integrations in the backend. The frontend receives public portfolio data through the API.
- Do not add a database or website content editor in the first version.

### API conventions

- Keep public read routes under `/api/v1`: `GET /profile`, `GET /projects`, and `GET /projects/:repo`.
- Return JSON with consistent success and error shapes. Define exact fields and error JSON during implementation planning.
- Keep public routes read-only and unauthenticated. Return `404` for a missing or non-opted-in repository; use predictable upstream-service errors when usable source data is unavailable.

### Validation and error handling

- Validate and normalize Sheet values before using them as profile data; expose only fields intended for public display.
- Treat GitHub metadata, marker content, README Markdown, and image references as untrusted input.
- Sanitize rendered README HTML. Resolve relative image paths only against the corresponding repository and reject unsafe URL schemes.
- Handle malformed content, missing images, and unavailable upstream services without exposing stack traces or sensitive internals.

### Security and data handling

- Keep Google credentials and other secrets out of source control, frontend bundles, API responses, and logs.
- Grant backend access to the Sheet as read-only.
- Display repository project content only when the repository contains the agreed opt-in marker.
- Preserve the existing Formspree submission flow. Do not route or store contact submissions through a new service without approval.

### Project status

When the user sends `Status Planned`, `Status In Progress`, `Status Paused`, or `Status Complete`, update this project's status in `D:\chatgpt\programming\project-blueprint\PROJECT_TRACKER.md`.

### Other project constraints

- Keep personal portfolio content editable through Google Sheets and project details editable through opted-in repository files.
- Follow `D:\chatgpt\programming\project-blueprint\BLUEPRINT-RULES.md` for shared workspace requirements.
