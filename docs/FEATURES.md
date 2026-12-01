# Features

**Purpose:** Define first-version scope and expected feature behavior.

## Core features

### Responsive portfolio

- **User need:** Visitors need to understand the portfolio owner's background and work on desktop and mobile.
- **Behavior:** Present home/introduction, biography, skills, projects, certificates, resume, social/contact details, and the existing Formspree contact form in a responsive layout.
- **Acceptance expectations:** Portfolio content remains readable on narrow screens, links lead to their intended destinations, and contact submission uses the existing Formspree flow.

### Profile content from Google Sheets

- **User need:** The owner needs to update public profile information without changing website code.
- **Behavior:** The backend reads non-empty key/value rows from the public `Profile` tab. `GET /api/v1/profile` returns all tab fields; `GET /api/v1/profile/website` validates and returns only supported website display fields.
- **Acceptance expectations:** Backend access is read-only; malformed or unavailable Sheet data produces a predictable service response and does not expose credentials or internal details.

### Opted-in GitHub projects

- **User need:** The owner needs to feature selected repositories and let visitors inspect their project details.
- **Behavior:** The backend lists public repositories under `Montilla007` only when they include the agreed portfolio marker. Cards link to detail pages with the repository README and associated images.
- **Acceptance expectations:** Non-opted-in repositories are not shown and their detail requests return `404`. README output and image references are safely rendered.

### Public read API

- `GET /api/v1/profile` returns all public key/value fields from the `Profile` tab (`200`) or a predictable `503` when no usable Sheet data is available.
- `GET /api/v1/profile/website` returns validated website profile data (`200`) or a predictable `503` when no usable Sheet data is available.
- `GET /api/v1/projects` returns opted-in projects (`200`) or a predictable upstream error when GitHub is unavailable and no usable cached result exists.
- `GET /api/v1/projects/:repo` returns opted-in project detail (`200`), `404` for missing or non-opted-in repositories, or a predictable upstream error when required GitHub data is unavailable.
- All routes are public, read-only JSON endpoints. Exact response fields and error JSON remain to be defined.

## Future features

- Blog or article publishing.
- Additional portfolio sections and structured content types.
- Optional website administration interface.

## Out of scope

- A separate database or content editing dashboard in the first version.
- Public write API routes, visitor accounts, or a new contact-message storage service.
