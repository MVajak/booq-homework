# booq — Projects screen (take-home)

A single slice of the booq analytics platform: the **Projects** screen, with a
list view and a detail view backed by a static `public/projects.json` (no real
backend — the "add member" write is mocked). Built as a small pnpm workspace
mirroring a real design-system setup.

## Run it

Requires **Node 18+** and **pnpm** (`corepack enable` if you don't have it).

```bash
pnpm install
pnpm dev          # → http://localhost:3003
```

Other scripts (run from the repo root):

```bash
pnpm typecheck        # strict tsc across all packages
pnpm lint             # Biome (lint + format)
pnpm build            # production build of the app
pnpm storybook        # @booq/ui component stories → http://localhost:6006
```

## What's implemented (against the brief)

**List — `/projects`** — dense table of `project_name`, `client_name`,
`target_name`, `industry`, and derived **member count** (right-aligned, tabular).
Case-insensitive search over `project_name` **or** `client_name` (debounced
250ms), an industry filter (chips derived from the data + "All"), and row-click
navigation to the detail view.

**Detail — `/projects/:id`** — project metadata (client, target, industry, FTE
bucket, revenue bucket), a members table (name, role), and an entities table
(name, currency, `start_date → end_date`, active status). Archived projects
(`p_004`) get a subtle status badge and are read-only.

**Add member** — `react-hook-form` with inline validation (name required, valid
email, role ∈ {OWNER, MEMBER}). On submit: disables the button + shows a pending
label, **optimistically** appends the member to the cached project, shows a
success toast, and resets the form. Failures roll the cache back.

**Required states — handled on both views:**
- **Loading** — route `pendingComponent` (`LoadingLayout`). The mock API adds an
  ~800ms delay so these are actually visible.
- **Error** — route `errorComponent` (`ErrorLayout`) with a **Retry** that
  re-runs the loader. Easy to trigger: flip `SIMULATE_ERROR` to `true` in
  `apps/booq/src/domains/projects/queries.ts`.
- **Empty** — no-match row on the list (try a nonsense search term); empty
  members state on a project with none (`p_003`). Visiting an unknown id (e.g.
  `/projects/p_999`) renders a dedicated **not-found** view, distinct from the
  error state.

## Decisions & trade-offs

- **TanStack Router (file-based)** instead of plain React Router. It gives
  type-safe params and, more importantly, `loader` + `pendingComponent` +
  `errorComponent` + `notFoundComponent` per route — which map one-to-one onto
  the graded loading/error/empty/not-found states and double as
  hover-prefetching. Trade-off: a generated `routeTree.gen.ts` and a slightly
  heavier router than the two routes strictly need.
- **TanStack Query** for all fetching — server-cache as the single source of
  truth, free loading/error status, and the natural home for the optimistic
  write. Filters stay in local component state (not the cache, not the URL),
  keeping state at the level the brief asks for.
- **Client-side filtering** — the dataset is small and fully static, so search
  and industry filtering run in-memory with `useMemo`; no need for server
  round-trips or URL state here.
- **Optimistic add + mock submit** — `addMember()` is a `setTimeout`-based mock
  (~800ms) behind the exact signature a real `POST /projects/:id/members` would
  have, so swapping in a real call is a one-liner. `useAddMember` does the
  optimistic `onMutate` append, `onError` rollback, and success toast. There's
  intentionally **no** query invalidation — refetching the static JSON would
  drop the optimistic member, since the mock has no persistence.
- **@booq/ui (Tailwind v4 design-system base)** instead of CSS Modules. This is
  a deliberate divergence from the brief's "no UI kit" suggestion: the screens
  are built from a small shared primitive set (Table, Badge, Field, Select,
  Dialog…), but the **worksheet aesthetic is respected** — neutral tokens, dense
  aligned tables, consistent row heights, tabular numerics, and none of the
  base's decorative/gradient utilities.
- **pnpm workspace** (`apps/booq`, `apps/storybook`, `packages/{ui,i18n,format}`)
  — mirrors how this would be structured in a real product with a shared design
  system. Trade-off: more scaffolding than a single-app take-home requires.
- **i18n (react-i18next, English-only)** — the brief lists i18n as out of scope;
  I included a thin English-only setup so user-facing strings live in one place
  rather than being hardcoded. It's structured for more locales but ships just
  `en`.

## What I'd do next

- **Real API + tenant scoping** — replace the JSON fetch and the `addMember`
  mock (the seams are already in `domains/*/queries.ts` and `mutations.ts`).
- **Members from existing tenant users** — per the brief's note, pick members
  from a tenant directory rather than free-typing name/email.
- **Server pagination & URL-synced filters** — once the list outgrows in-memory
  filtering; share/bookmark a filtered view.
- **Role-based permissions** and a richer optimistic-failure UX (a retry toast
  on rollback, not just a silent revert).
- **Tests** — Vitest + Testing Library for the filter logic, validation, and the
  optimistic add/rollback path.

## Project structure

```
apps/
  booq/                 # @booq/app — the Vite app
    src/
      routes/           # TanStack Router file routes (projects list + detail)
      domains/          # projects / members / entities / api (feature code)
      layouts/          # PageLayout, LoadingLayout, ErrorLayout
    public/projects.json
  storybook/            # @booq/storybook — stories for @booq/ui
packages/
  ui/                   # @booq/ui — shared component primitives
  i18n/                 # @booq/i18n — react-i18next setup (en)
  format/               # @booq/format — locale-aware Intl formatters (useFormat)
```
