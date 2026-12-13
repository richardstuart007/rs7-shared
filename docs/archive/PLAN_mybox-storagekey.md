# PLAN_mybox-storagekey — rs7-shared

## Title
MyBox storageKey — remember open/closed state (change request from rs7-bridge-tracker, 2026-12-14)

## Plan
- [x] `src/components/MyBox.tsx` — add one optional prop `storageKey?: string`. When omitted,
  behaviour, defaults, classes and markup are identical to today.
  - First render still uses `defaultOpen` (no SSR/hydration mismatch).
  - `useEffect` after mount (deps `[storageKey]`): if `storageKey` is set, read
    `localStorage[storageKey]` — `'1'` → open, `'0'` → closed, anything else (missing/unreadable)
    → leave as is. Wrapped in try/catch.
  - Toggle handler (named function, not inline arrow): flip `isOpen`; if `storageKey` is set,
    write `'1'`/`'0'` to `localStorage[storageKey]` (try/catch).
  - Key used exactly as given — no prefix added (consumers pass their own `rs7_`-prefixed key,
    e.g. `rs7_br_player_summary_open`).
  - Only has effect when the box is collapsible with a title (the only case with a toggle).
  - Header: add `storageKey` to `Parameters:`, and a `3) CHANGE HISTORY` entry
    `2026-12-14 — added optional storageKey prop: open/closed state saved to and restored from localStorage`.
- [x] `src/UI/OwnerComponentTest.tsx` MyBox tab — add `storageKey` to `BoxProps`/`boxDefaults`
  (default `''` = off), a `MyInput` control row, pass `storageKey={applied.storageKey || undefined}`
  to the preview (and include it in the preview `key` so a change remounts), and a `ReturnRow`.
- [x] `CONSUMING_PROJECTS.md` line ~438 — MyBox row description: mention optional open/closed
  memory via `storageKey` (one line; props stay documented in the source header).
- [x] `npx tsc --noEmit` passes.

## Decisions to agree
- **Demo default key:** leave the demo's `storageKey` empty by default (so the preview behaves as
  today), and the tester types one in (e.g. `rs7_shr_demo_mybox_open`). Alternative: pre-fill it
  with that key. Recommend empty.
- **Writes happen on toggle only** — the initial `defaultOpen` value is never written, so a box
  the user has never toggled keeps following `defaultOpen` if a consumer later changes it.

## Changes
### src/components/MyBox.tsx
- New optional `storageKey` prop. A post-mount `useEffect` restores '1'/'0' from localStorage
  (try/catch); the new `handleToggle` helper flips `isOpen` and saves '1'/'0' when `storageKey`
  is set (try/catch). Replaces the previous inline onClick arrow. Key used as given, no prefix.
- Header: `storageKey` added to Parameters, new `2) NOTES` (first render uses defaultOpen; only
  toggles write) and `3) CHANGE HISTORY` entry dated 2026-12-14.
- No storageKey → identical behaviour, defaults, classes and markup.

### src/UI/OwnerComponentTest.tsx
- MyBox tab: `storageKey` added to `BoxProps`/`boxDefaults` (default '' = off, per the
  recommended choice), a `MyInput` control row, passed to the preview (and part of its remount
  `key`), and a `ReturnRow`.

### CONSUMING_PROJECTS.md
- MyBox row mentions the `storageKey` option.

## Testing
- [ ] /owner → Components → MyBox: tick collapsible, leave storageKey empty, Apply — box toggles
  exactly as before and nothing is written to localStorage
- [ ] Enter storageKey `rs7_shr_demo_mybox_open`, Apply, collapse the box — DevTools →
  Application → Local Storage shows `rs7_shr_demo_mybox_open = 0`; expand → `1`
- [ ] Collapse it, reload the page, return to the MyBox tab, re-enter the same key and Apply —
  the box restores collapsed (briefly shows defaultOpen first, then switches)
- [ ] In DevTools set the key's value to something else (e.g. `x`), reload/re-apply — box follows
  defaultOpen
- [ ] Non-collapsible box or no title with a storageKey — renders as today, no toggle
