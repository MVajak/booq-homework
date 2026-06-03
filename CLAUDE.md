## Workflow Orchestration

### 1. Plan Mode Default
- Enter plan mode for ANY non-trivial task (3+ steps or architectural decisions)
- If something goes sideways, STOP and re-plan immediately
- Use plan mode for verification steps, not just building
- Write detailed specs upfront to reduce ambiguity

### 2. Subagent Strategy
- Use subagents liberally to keep main context window clean
- Offload research, exploration, and parallel analysis to subagents
- For complex problems, throw more compute at it via subagents
- One task per subagent for focused execution

### 3. Self-Improvement Loop
- After ANY correction from the user: update tasks/lessons.md with the pattern
- Write rules for yourself that prevent the same mistake
- Ruthlessly iterate on these lessons until mistake rate drops
- Review lessons at session start for relevant project

### 4. Verification Before Done
- Never mark a task complete without proving it works
- Diff behavior between main and your changes when relevant
- Ask yourself: "Would a staff engineer approve this?"
- Run `pnpm typecheck`, `pnpm lint`, `pnpm build`; demonstrate correctness in the browser

### 5. Demand Elegance (Balanced)
- For non-trivial changes: pause and ask "is there a more elegant way?"
- If a fix feels hacky: "Knowing everything I know now, implement the elegant solution"
- Skip this for simple, obvious fixes -- don't over-engineer
- Challenge your own work before presenting it

### 6. Autonomous Bug Fixing
- When given a bug report: just fix it. Don't ask for hand-holding
- Point at logs, errors, failing checks -- then resolve them
- Zero context switching required from the user
- Go fix failing typecheck/lint without being told how

## Task Management
1. **Plan First:** Write plan to tasks/todo.md with checkable items
2. **Verify Plan:** Check in before starting implementation
3. **Track Progress:** Mark items complete as you go
4. **Explain Changes:** High-level summary at each step
5. **Document Results:** Add review section to tasks/todo.md
6. **Capture Lessons:** Update tasks/lessons.md after corrections

## Core Principles
- **Simplicity First:** Make every change as simple as possible. Impact minimal code.
- **No Laziness:** Find root causes. No temporary fixes. Senior developer standards.
- **Minimal Impact:** Only touch what's necessary. No side effects with new bugs.

## Tech Stack

This is a **pnpm-workspace monorepo** (no backend), mirroring `portfolio-ui`. The app implements the booq "Projects" screen — a list view and a detail view backed by a static `public/projects.json` (there is no real API; writes are mocked). The full build spec lives in `booq-takehome-requirements.md`.

Package manager is **pnpm**. Run from the repo root with `pnpm install && pnpm dev` (root scripts delegate to the app via `pnpm --filter @booq/app …`).

**Approved libraries** (use these by default — no justification needed):

**App `@booq/app` (Node 18+, pnpm):**
- React 19, Vite 8, TypeScript 6 (strict)
- TanStack Router (file-based routing — `apps/booq/src/routes`, generates `routeTree.gen.ts`)
- TanStack Query v5 (data fetching, async/loading/error state, the optimistic write)
- TanStack Table v8 (the dense data grids)
- react-hook-form (the Add-member form + validation)
- react-i18next (consumes `@booq/i18n`)

**`@booq/ui` package** — shared design-system base copied from `portfolio-ui`:
- `styles/{typography,colors,shadows,animations}.css`, the `cn()` util, and components (`Button`, `Card`, `Input`, `Textarea`, `Field`, `Label`, `Badge`, `Spinner`, `Separator`, `Toaster`, `ToggleGroup`). Consumed via the `@booq/ui` package specifier. Owns its own deps: Tailwind CSS v4 tokens, Radix primitives, class-variance-authority, clsx, tailwind-merge, motion, lucide-react, sonner, @heroicons/react. Keep this base intact — it is the shared foundation.

**`@booq/i18n` package** — i18next + react-i18next setup, **English only** for now but structured for more locales (`locales/<lng>/translation.json`, `locales/types.ts` `Language` enum). The app initializes it via `import '@booq/i18n'` in `index.tsx`; use `useTranslation()` + translation keys in UI, don't hardcode user-facing strings.

**`@booq/storybook` app** — Storybook 10 (`@storybook/react-vite`) for the `@booq/ui` components, mirroring the PayWay setup. Stories are **colocated** in each component folder as `stories.tsx` (e.g. `packages/ui/components/Button/stories.tsx`), picked up by the glob in `apps/storybook/.storybook/main.ts`. Convention: `const meta = { component: X } satisfies Meta<typeof X>; export default meta; type Story = StoryObj<typeof meta>;` then named exports via `args` or `render` — no manual `title` (auto-titled from path). Run with `pnpm storybook` (dev, :6006) or `pnpm build-storybook`. Add a `stories.tsx` alongside every new `@booq/ui` component.

**Project structure:**
- `apps/booq/` — the Vite app (`@booq/app`): `src/routes/` (TanStack Router file routes — `__root.tsx`, page routes), `src/domains/<domain>/` (feature code: `components/`, `hooks/`, `api/` or `queries.ts`, `types.ts`, `index.ts` barrel), `src/index.tsx` / `src/index.css`, `public/projects.json` (`fetch('/projects.json')`)
- `apps/storybook/` — `@booq/storybook` (Storybook config in `.storybook/`; stories live next to the components in `packages/ui`)
- `packages/ui/` — `@booq/ui` shared base (do not pollute with app/domain logic); each component folder holds `index.tsx` + `stories.tsx`
- `packages/i18n/` — `@booq/i18n` translations + setup
- Root `package.json` / `pnpm-workspace.yaml` / `tsconfig.json` (path aliases `@booq/*`) / `biome.json`

**Dev tooling:**
- **Biome** is the source of truth for lint + format (`pnpm lint`, `pnpm lint:fix`). Don't fight it.
- Strict typecheck: `pnpm typecheck` (recursive — runs each package's `tsc --noEmit`)
- TanStack Router plugin generates `apps/booq/src/routeTree.gen.ts` on dev/build — never edit it by hand

**Adding a new library — STOP and ask the user before installing.** The proposal must include:
- What problem it solves that the approved set can't
- The two best alternatives considered and why this one wins
- Bundle / runtime cost
- Maintenance health (last release, open issues, weekly downloads)

## Aesthetic (read before touching the screens)

The brief grades a **dense worksheet**, not a marketing page: aligned columns, consistent row heights, subtle separators, tight functional controls, tabular/monospace numerics. NO hero sections, gradients, glassmorphism, oversized headings, or big whitespace-heavy cards on the actual screens. The `src/ui` base ships glassy/gradient utilities (`glass`, `bg-glass-mesh`, accent gradients) — lean on the neutral tokens (`border`, `muted`, `foreground`, body/title type) and skip the decorative utilities when building the Projects views.

**Required states are graded, not optional:** every fetch surface handles **loading**, **error** (with a retry affordance — make it easy to trigger), and **empty** (no search/filter matches; a project with no members, e.g. `p_003`).

## Strict TypeScript

These rules apply to all code under `apps/booq/src/` and `packages/`. They are not suggestions.

- `tsconfig.json` `strict: true` stays on. Don't loosen any flag.
- **No `any`.** Use `unknown` and narrow with type guards.
- **No non-null assertions (`!`).** Handle the null case or prove with a real check that it can't happen.
- **No type assertions (`as Foo`)** without a one-line comment explaining why the cast is safe.
- **Validate external data at the boundary.** The shape of `projects.json` is declared once in `types.ts`; narrow/guard untrusted data in the fetch layer rather than trusting `await res.json()` blindly.
- **Discriminated unions for state shapes** — e.g. `{ kind: "loading" } | { kind: "ready"; data: T } | { kind: "error"; error: E }`. No optional-flag soup. (TanStack Query's `status` already gives you this — use it.)
- **Exhaustive `switch`** over discriminated unions / enums — end with `default: { const _exhaustive: never = x; throw new Error(...) }`. Compilation must fail when a new variant is added unhandled.
- Prefer `readonly` arrays / objects when mutation isn't intended.
- Inferred return types are fine for internal functions; exported / public-API boundaries are explicitly typed.
- **Keep state at the right level** — filters local to the list, form state local to the form, fetched/server data in the React Query cache. Don't lift state higher than it needs to live.
- **Structure the mock write so a real API swaps in trivially** — the `addMember` mock (artificial `setTimeout` delay) lives behind the same function signature a real endpoint would have.
