# Copilot programming instructions

**Purpose:** Provide GitHub Copilot with concise, project-specific guidance for code changes.

Before changing code:

1. Read `README.md`, `AGENTS.md`, and `PROJECT-RULES.md`.
2. Read the relevant details in `docs/FEATURES.md`, `docs/ARCHITECTURE.md`, `docs/PROJECT_CONTEXT.md`, `docs/DECISIONS.md`, or `docs/DEVELOPMENT_LOG.md`.
3. Follow existing repository conventions while carrying out the planned React, TypeScript, Vite, Tailwind CSS, Node.js, and Express 5 redevelopment. Keep frontend and backend responsibilities clear; the intended layout for both applications is `src/frontend/` and `src/backend/`.
4. Keep Google Sheets and GitHub access on the backend, expose only public fields, and follow the validation and sanitization rules in `PROJECT-RULES.md`.
5. Do not add a database, admin editor, or other future feature unless the user expands the agreed scope.
6. Do not run or add tests unless the user asks.

If an unresolved decision could materially change implementation, consult the README's open questions and ask for clarification rather than guessing.
