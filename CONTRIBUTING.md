# Contributing to doc-sync-check

First off, thank you for considering contributing to `doc-sync-check`! It's people like you that make open source such a great community.

## Local Setup

1. Fork and clone the repository.
2. Install dependencies with npm 11 or newer (`npm install -g npm@latest`; Node 22 ships npm 10, which rejects the lockfile in `npm ci`):
   ```bash
   npm install
   ```
3. Run the builds locally:
   ```bash
   npm run build
   ```

## Development Workflow

This repository enforces **Conventional Commits**. When you make a commit locally, Husky and Commitlint will automatically check your message format before letting the commit proceed.

### Example Commit Messages:
- `feat: added support for parsing interfaces`
- `fix: resolved issue with multi-line regex matching`
- `docs: updated readme with better examples`

## Pull Requests

1. Create a new branch matching your feature/bugfix (`feat/interface-parsing` or `fix/regex-bug`).
2. Include fixtures in `tests/fixtures/src` and `tests/fixtures/docs` that properly evaluate the edge case of your changes.
3. AST-specific logic should live under `src/ast/` exports or `src/extractor.ts` and stay decoupled from CLI side effects.
4. Run checks before opening PR:
   ```bash
   npm run lint
   npm run typecheck
   npm test
   npm run build
   ```
5. Open a Pull Request referencing any related issues.

## Testing
We use Jest with ESM + TypeScript support. You can still run fixture-based smoke checks:

```bash
npx doc-sync-check tests/fixtures/src --docs tests/fixtures/docs --strict
```
