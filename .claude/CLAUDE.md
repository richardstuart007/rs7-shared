# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

For consuming project setup, component APIs, and usage examples see [CONSUMING_PROJECTS.md](CONSUMING_PROJECTS.md).

## Commands

```bash
# Type check
npx tsc --noEmit

# Format
npm run prettier

# Check formatting
npm run prettier:check
```

No test runner is configured. Use `npx tsc --noEmit` to verify correctness after changes.

## Release rules

**Before every commit to GitHub:**
1. Bump the version number in `package.json` — this prevents npm from serving a cached copy to consuming projects
2. After pushing, run the following in every consuming project to pull the updated package:
   ```powershell
   Remove-Item -Recurse -Force node_modules
   Remove-Item -Force package-lock.json
   npm install
   Remove-Item -Recurse -Force .next
   npx tsc --noEmit
   npm run build
   ```
   Deleting `node_modules` and `package-lock.json` and running a full `npm install` is the reliable way to pull the latest GitHub commit. `npm update rs7-shared` is avoided because with `save-exact=false` it can silently rewrite the GitHub ref in `package.json`.

**When rs7-shared changes affect consuming projects** (new exports, removed exports, API changes):
- Identify which consuming projects are affected
- Update their import paths / usage as needed
- Reinstall and verify they build correctly before reporting the task as done

## Purpose

`rs7-shared` is a private npm package (`github:richardstuart007/rs7-shared`) consumed by other Next.js projects. It provides:
- All direct database access (Postgres via `pg`)
- Shared UI components
- Utility functions

Consumer projects never call the DB directly — they always go through this package.

## Architecture

### Stack
- TypeScript (strict mode); src/ is consumed directly by Next.js projects
- Postgres (`pg` library) — no ORM
- React components (for Next.js consumers)

### Exports (all resolve to src/ directly)

**Database — generic table operations**
- `fetchFiltered` — paginated filtered SELECT
- `fetchTotalPages` — page count for pagination
- `table_fetch` — fetch rows from any table
- `table_write` — INSERT a row
- `table_update` — UPDATE a row
- `table_delete` — DELETE a row
- `table_check` — check row existence
- `write_logging` — write to `xlg_logging`

**Database — backup / schema utilities**
- `schemaSnapshot` — snapshot a DB's public schema into `xsc_schema`
- `schemaCompare` — diff two snapshots stored in `xsc_schema`
- `copyTables` — copy table data between databases

**UI Components**
- `MyButton`, `MyInput`, `MySelect`, `MySelectTable`, `MyTextarea`, `MyConfirmDialog`, `MyTab`

**Full UI panels (src/UI/)**
- `OwnerLayout` — dev-only guard layout with sessionStorage back-link
- `OwnerPage` — tabbed page chrome; accepts `tabs: { label, content }[]`
- `Table_Logging` — paginated view of `xlg_logging`
- `Table_Cache` — cache inspector

**Cache**
- `userCache_store` — per-user server-side cache (cache key = SQL string)

### Tables owned by this package

| Table | Purpose |
|---|---|
| `xlg_logging` | Application log entries |
| `xsc_schema` | Schema snapshots for comparison |

Table names use `x` prefix to avoid clashing with consumer project table names. Column names are prefixed with the short table code (e.g. `lg_`, `sc_`).

### File layout

```
src/
  components/     Primitive shared React components (MyButton, MyInput, etc.)
  UI/             Full UI panels (OwnerLayout, OwnerPage, Table_Cache, Table_Logging)
  tables/
    db.ts         Postgres connection helper (sql())
    structures.ts Row types and shared type definitions
    tableGeneric/ Generic table operations + write_logging
```

### Coding conventions
- All exports resolve directly to `src/` TypeScript files. There is no compiled `dist/` output — the main `tsconfig.json` has `noEmit: true`.

### Function header comments — numbered main header, top-down order

Every source file with a main/exported function or component gets **one unified header block**,
positioned between the `'use client'`/`'use server'` directive and the imports (i.e. the very
first thing after the mandatory directive — before imports, before any `type Props = {...}` or
other declarations), so a reader sees what the file does before anything else, including import
clutter. Bordered top and bottom with a double-equals rule (`//===...===//`) — visually distinct
from the single-dash headers used elsewhere in the file (helper functions, section comments), so
the one header that matters most for a consuming project stands out immediately.

The block has up to three numbered sections — `1)` is mandatory, `2)`/`3)` only when there's
real content (never an empty section added just for symmetry):

1. **`1) DESCRIPTION`** — mandatory. The function/component name, a one-line-or-so summary, then
   two sub-sections:
   - `Parameters:` — every parameter/prop, one line each (name — meaning; note the default if
     not obvious from the signature).
   - `Returns:` — every returned field, one line each. Omit this sub-section entirely for a
     component/function with no meaningful return value (e.g. a component returning JSX with
     nothing else to say, or a `void` function).
2. **`2) NOTES`** — optional, only when there's real behavioral depth beyond what `Parameters:`/
   `Returns:` can hold: edge cases, non-obvious interactions between props, gotchas a caller needs
   before writing code against it. Most functions never have this section.
3. **`3) CHANGE HISTORY`** — optional, only once the function has an actual entry to record. See
   the dedicated subsection below for format and scope.

```ts
'use client'

//==============================================================================================
//  1) DESCRIPTION
//    useLazyFetch — fetches on mount (or on demand via `load()`), tracking
//    data/loaded/loading/error state, re-fetching whenever `deps` changes.
//
//    Parameters:
//      fetchFn — the async function to call; its resolved value becomes `data`
//      deps    — like useEffect's dependency array; changing any value resets
//                state and triggers a re-fetch (unless autoFetch is false)
//      options.autoFetch — defaults to true; pass false to defer the first fetch
//                          until `load()` is called manually
//
//    Returns:
//      data    — the last successfully fetched value, or null before any fetch
//                has succeeded
//      loaded  — true once a fetch has completed successfully; reset to false
//                on every deps change
//      loading — true while a fetch is in flight
//      error   — the caught error from the most recent failed fetch, or null
//      load    — re-runs fetchFn on demand (e.g. a "Refresh" button); also used
//                internally to drive the automatic fetch
//
//  2) NOTES
//    Guards against a stale in-flight fetch overwriting state from a newer
//    `deps` value — see the requestIdRef inline comments below for how.
//
//  3) CHANGE HISTORY
//    2026-08-25 — new hook: fetches on mount/deps-change; tracks
//                 data/loaded/loading/error; discards a stale in-flight
//                 request's result if a newer one has since started
//==============================================================================================

import { useEffect, useRef, useState } from 'react'

export function useLazyFetch<T>(...
```

**Helper functions keep the existing plain style** — a single-dash `//----...----//` title
comment (82-dash non-indented for top-level, 94-dash indented for nested-in-component), with a
plain `Params:`/`Returns:` breakdown always analyzed and included. **The description is never
optional — every function has a purpose, so every function states it**, whether as the title's own
"Name — one-line purpose" text or a fuller description line beneath it. Only `Params:`/`Returns:`
may be omitted, and only when genuinely empty (no parameters, or nothing meaningful returned) —
never because a helper seemed short or self-explanatory enough to need only a title with no stated
purpose — positioned directly above that helper's own declaration. Not numbered, not
double-equals-bordered — that treatment is reserved for the one
main header per file, so it's the thing that visually stands out. Function declarations still go
in top-down order — main logic first, nested/local helpers declared below it (function
declarations hoist, so a helper being called above its own declaration is unaffected). This
matches `useLazyFetch.ts`'s own body structure: `useEffect` first, then the `return` statement,
then the `load` helper declared last.

Applies going forward to new/changed functions automatically — no need to ask before adding one.
Retroactively reformatting every existing header across `src/` to this final shape is a separate,
large task and goes through the normal `#plan`/`#code` gate like any other code change, since it
touches real source files beyond this project's own working documents.

`CONSUMING_PROJECTS.md` documents each function/component with only a one-line description and a
pointer to its source file — including dropping any prop table that just reformats the header's
`Parameters:` list; that's exactly the duplication this rule exists to avoid. Genuinely
cross-cutting content that spans more than one function (e.g. how two components relate, a
constraint spanning a whole family of functions) still belongs in `CONSUMING_PROJECTS.md`, same as
already established for §5's Generic Table Operations.

### Change History section — `3) CHANGE HISTORY`, tracking consumer-relevant changes over time

Every main header (see above) can carry a `3) CHANGE HISTORY` section once it has at least one
real entry. Purpose: a consuming project reading the source of a function it imports can see, at a
glance, what actually changed and when — useful for spotting a breaking change without diffing git
history across two `rs7-shared` versions.

Format — one line per entry, dated, newest at the bottom (chronological, matching how the file
itself accumulates history):
```ts
//  3) CHANGE HISTORY
//    2026-08-25 — added showCloseButton/closeOnOutsideClick props (both default true)
```
Date only, no package version number — the version is only known at the `#commit` version-bump
step, not at the moment the code changes, so stamping a version here would require changing the
`#commit` skill to backfill it; date-only avoids that entanglement (evaluated and declined this
session — not worth the added fragility for the marginal precision gained).

**Only when there's a real entry to add** — same "no useless documentation" principle as `2)
NOTES`: never add an empty `3) CHANGE HISTORY` placeholder to a function that hasn't changed yet.
The section appears for the first time alongside that function's first actual change, and grows
an entry each time something changes after that.

**What counts as an entry** — the change itself, one line, summary only (not a full changelog
paragraph): a new/removed/renamed prop, a changed default, a behavior change a caller could
observe. Comment-only edits, reordering, or documentation-only passes (like the retroactive header
rollout itself) do **not** get an entry — they're not something a consuming project would ever
need to know about.

**Retroactive scope: forward-only.** This convention starts now — existing functions do not get
entries backfilled for changes that already happened before this convention existed (that history
already lives in git log / PLAN archive / commit messages). The first entry any given function
gets is for the next real change made to it *after* this convention was adopted.

---

## Component authoring rules

### The OwnerComponentTest demo page must stay in sync with component changes
`src/UI/OwnerComponentTest.tsx` (the "Components" tab on `/owner`) is the only place a shared
component can actually be exercised in the browser before committing. Whenever a component's
props, defaults, or behavior change — a new prop added, an existing one's meaning changed, a new
component created — its tab in `OwnerComponentTest.tsx` must be updated (or added) in the same
change, so the new/changed behavior can be tested here first. A change to `src/components/` or
`src/UI/` is not complete until its demo tab reflects it; do not report the task done, and do not
propose `#commit`, while the demo page is still showing the old prop surface.

### overrideClass — main element
Every component that renders a single styled element (button, input, select, textarea) must accept `overrideClass?: string` and merge it via `myMergeClasses(<Component>_dftClass, overrideClass)`, referencing the component's default-class constant (from `src/constants.ts`) directly — `defaultClass` is **not** a component prop; nothing overrides the base default itself, only `overrideClass` is public. (A `defaultClass?: string` prop existed here previously as a "project-wide override" escape hatch — removed 2026-09-12: zero consuming projects, and no internal call site outside the demo page, ever used it. If a real use case for project-wide overrides shows up later, design it fresh against that actual need rather than reintroducing this prop from memory — see git history around 2026-09-12 for the removal and why.) Define the constant as a joined array, one concern per line:
```ts
// src/constants.ts
export const MyWidget_dftClass = [
  'h-8 px-2',
  'text-xs text-white',
  'bg-blue-500 hover:bg-blue-600',
].join(' ')

// src/components/MyWidget.tsx
const className = myMergeClasses(MyWidget_dftClass, overrideClass)
```

### Sub-element override props
Any sub-element with hardcoded Tailwind classes (label, title heading, wrapper div) MUST expose those classes as a named override prop with the hardcoded string as the default. Never leave appearance locked behind a hardcode a caller cannot reach.

Naming convention:
- Main element wrapper → `className` (plain passthrough, no merge needed)
- Label element → `labelClass`
- Title heading → `titleClass`
- Container/wrapper div → `containerClass`

Example — MySelect label:
```ts
// Prop
labelClass?: string
// Default
labelClass = 'font-bold text-xs whitespace-nowrap'
// Usage in JSX
<label htmlFor={autoId} className={labelClass}>{label}</label>
```
A caller that needs a smaller label passes `labelClass='font-bold text-xxs whitespace-nowrap'`.

### Form element id / htmlFor
Every `<select>`, `<input>`, and `<textarea>` that renders alongside a `<label>` must link them. Accept `id` via props; if none is passed, derive one from the `label` prop:
```ts
const autoId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined)
// then: <label htmlFor={autoId}> and <select id={autoId}>
```

### myMergeClasses behaviour
`myMergeClasses` replaces default classes with matching override classes based on Tailwind prefix patterns (`h-`, `w-`, `px-`, `py-`, `text-`, `bg-`). Key rules:
- Variant prefixes (`hover:`, `focus:`, `sm:`, etc.) are stripped before matching, so `hover:bg-blue-600` is replaced only by another `hover:bg-*` override, not a bare `bg-*`.
- `text-*` colour classes (e.g. `text-white`) are never replaced by `text-*` size classes (e.g. `text-xxs`) and vice versa — the `canReplace` guard prevents this.
- Classes in `overrideClass` that match no default pattern are appended.

### Tailwind v4 — custom text sizes in consuming projects
`theme.extend.fontSize` in `tailwind.config.ts` is silently ignored in Tailwind v4. Custom text-size utilities must be declared with `@utility` in the consuming project's `globals.css`:
```css
@utility text-xxs {
  font-size: 0.625rem;
  line-height: 1rem;
}
@utility text-xxx {
  font-size: 0.5rem;
  line-height: 0.875rem;
}
```
Without this, the class appears in the HTML but no CSS rule is generated and the text renders at the inherited/default size.

## Schema file

`scripts/schema.sql` is the single source of truth for the database structure of `rs7-shared`-owned tables (`x`-prefixed). Every new shared table and index must be added here.

## Outstanding items

- **Old project names still in docs/comments (heading 3 of the rs7 clean-up).** Replace with the
  agreed rs7 names (next-bridge → rs7-bridge, chess → rs7-chess, etc.):
  - `src/tables/cache/userCache_store.ts` ~line 141 — "next-bridgeschool's userCache_purge"
  - `CONSUMING_PROJECTS.md` ~lines 190, 205, 208, 323, 561–562 — examples naming next-dbadmin,
    next-bridge, chess (line 205 is an old "real incident" story — could be dropped instead)
  - `DESIGN_PATTERNS.md` — ~47 references: every pattern's "Reference implementation" path
    (e.g. `chess/src/...`) plus dated incident stories; decide rename-only vs. also stripping the
    old incident history
