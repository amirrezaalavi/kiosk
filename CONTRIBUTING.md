# Contributing Guidelines

## General Rules

- Keep changes scoped and incremental.
- Respect module boundaries.
- Do not hardcode media paths or URLs.
- All public APIs must be versioned.

## Coding Style

- TypeScript preferred over JavaScript.
- Explicit types over inference for public interfaces.
- No business logic inside route handlers.

## Architecture Safety

- Backend modules must not import each other directly.
- Frontend must only communicate via `/api/v1`.

## AI-Assisted Development

When using AI to modify this repository:
- Always specify exact files and directories.
- Avoid multi-module refactors in a single change.
- Update documentation when architecture changes.

