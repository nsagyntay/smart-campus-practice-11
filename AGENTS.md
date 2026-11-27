# AGENTS.md

## 1. Project Purpose

Smart Campus Room Checker is a web application for checking room availability using fictional room and booking data.

## 2. Architecture

- React and TypeScript for application development.
- Vite for development and production builds.
- Tailwind CSS for styling.
- src/components/ for UI components.
- src/lib/ for business logic and shared utilities.
- Vitest for automated testing.

## 3. Setup

- Use Node.js 22.22.2 or a compatible newer version.
- Install dependencies using `npm ci`.
- Start the application using `npm run dev`.

## 4. Safe Commands

- `node -v`
- `npm -v`
- `npm ci`
- `npm test`
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `npm run dev`
- `npm audit`
- `git status`
- `git diff`

## 5. Coding Conventions

- Use clear names and simple TypeScript code.
- Prefer pure functions and minimal changes.
- Preserve existing acceptance criteria and booking behavior.
- Do not modify fictional booking fixtures unnecessarily.
- Keep the existing responsive UI.
- Apply at most one justified design pattern.
- Do not introduce a backend, login system or database.

## 6. Test Expectations

- Run baseline checks before making changes.
- Add focused regression tests when necessary.
- Run tests, lint, type checking and build after changes.
- Report actual results, including failed or unexecuted tests.
- Preserve existing acceptance criteria.

## 7. Forbidden Actions

- Do not access, expose or store secrets.
- Do not use real personal or confidential data.
- Do not execute destructive commands.
- Do not deploy to production.
- Do not modify dependencies without human approval.
- Do not use npm audit fix --force without approval.
- Do not merge or push changes without human approval.
- Do not fabricate test results.

## 8. Human Review and Approval

- Explain proposed changes before implementation.
- Provide a list of changed files and a diff.
- Report test results and remaining risks.
- Require human review and approval before accepting, merging or deploying changes.