# spaceh.online

Hamza Ouba's lab: a single-page showcase of projects that are online and can be opened directly.

## Stack

- Vite + strict TypeScript, no UI framework (static, data-driven content).
- Self-hosted Inter Variable font, no third-party request at load time.
- Vitest (unit), Playwright + axe-core (layout and accessibility), ESLint, Prettier.

## Getting started

```sh
nvm install 22   # Node >= 22.12
nvm use 22
npm install    # also installs the pre-commit hook
npm run dev
```

## Scripts

| Script              | Purpose                                  |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Local dev server                         |
| `npm run build`     | Type-check and build to `dist/`          |
| `npm run lint`      | ESLint + Prettier check                  |
| `npm run typecheck` | TypeScript, no emit                      |
| `npm test`          | Unit tests                               |
| `npm run test:e2e`  | Playwright layout and accessibility test |

## Adding a project

Append an entry to [`src/data/projects.ts`](src/data/projects.ts). The data is validated by the unit tests
(kebab-case id, description ≤ 140 characters, 1–4 tags, https URLs). A project is shown as **Live** once
`liveUrl` is set.

## Pre-commit hook

`scripts/check-staged.mjs` blocks files over 500 KB, credential files (`.env`, `*.pem`, SSH keys…) and
content that looks like an API key or token.
