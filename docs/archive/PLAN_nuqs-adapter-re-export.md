## Title
Re-export nuqs's NuqsAdapter so consuming apps never import nuqs directly

## Plan
- [x] 1. New file `src/components/NuqsAdapter.tsx`: re-export `NuqsAdapter` from `nuqs/adapters/next/app`, with the standard numbered header
- [x] 2. `package.json` exports: add `"./NuqsAdapter": "./src/components/NuqsAdapter.tsx"` (dependency list unchanged)
- [x] 3. `CONSUMING_PROJECTS.md`, useTabQueryState setup: import from `rs7-shared/NuqsAdapter`; remove "from nuqs itself, not rs7-shared"
- [x] 4. `CONSUMING_PROJECTS.md`, UI Components table: add a `rs7-shared/NuqsAdapter` row
- [x] 5. `npx tsc --noEmit` passes

Agreed: no `OwnerComponentTest.tsx` demo tab. The adapter renders nothing visible, and the dev app does not use `useTabQueryState`.

Existing apps keep working with their direct nuqs import until they switch.

## Changes
### src/components/NuqsAdapter.tsx
- New file: re-exports nuqs's App Router adapter, so consuming apps import it from rs7-shared instead of nuqs
### package.json
- Added the `./NuqsAdapter` export; dependencies unchanged
### CONSUMING_PROJECTS.md
- useTabQueryState setup now imports `NuqsAdapter` from `rs7-shared/NuqsAdapter`; removed the "from nuqs itself, not rs7-shared" wording
- Added `rs7-shared/NuqsAdapter` to the UI Components table

## Testing
- [ ] In one consuming app that uses `useTabQueryState`, once it has this rs7-shared version, change the `NuqsAdapter` import in `src/app/layout.tsx` to `rs7-shared/NuqsAdapter` and confirm it type-checks and builds
- [ ] In that app, switch tabs and confirm the URL's tab param changes, and that reload and browser back/forward restore the right tab
- [ ] In an app that has not switched, confirm its tabs still work with the direct nuqs import
