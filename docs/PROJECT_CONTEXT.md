# Project Context

**Purpose:** Record the background and constraints contributors need to understand the project's goals.

## Problem and goals

Redevelop the existing personal portfolio as a responsive, data-driven website. Routine profile updates should be possible in Google Sheets, and project details should come from selected GitHub repositories, without routine website code changes.

## Intended users

- Portfolio visitors, including recruiters and collaborators.
- The portfolio owner, who maintains profile content in Google Sheets and project information in GitHub repositories.

## Scope and constraints

- Continue from the existing public `Montilla007/Profiles` repository.
- Keep the existing Formspree contact submission flow.
- Keep the first version public and read-only, with no visitor accounts, separate database, or admin editor.
- Serve the frontend build and API from one Express application.
- Protect credentials and sanitize all untrusted Sheet and repository content.

## Current state

The project plan is finalized and status is Planned. The existing repository has the current portfolio source. Redevelopment with the planned React/Vite frontend and Express backend has not started. Setup instructions and several integration details remain open; see `README.md`.
