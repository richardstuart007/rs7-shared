# PLAN_rename-to-rs7-shared — rs7-shared

## Title
Rename nextjs-shared to rs7-shared throughout this project

## Plan
- [x] 1. Delete the `## Outstanding items` section of `.claude/CLAUDE.md` (line 316 to end of file) — it is a record of the old projects' audit history, which the rs7 projects exclude
- [x] 2. `src/components/useBackNav.ts` line 24 — reword the comment so it names no old project:
      "including next-bridge's `nextjs-shared/useBackNav` imports" → "including consumers' `rs7-shared/useBackNav` imports"
- [x] 3. Replace every remaining `nextjs-shared` with `rs7-shared` in every file except `package-lock.json` (package.json name, page titles/headings, section-exceptions.json key, Versions-tab project list entry, comments, CONSUMING_PROJECTS.md, DESIGN_PATTERNS.md, .claude/CLAUDE.md)
- [x] 4. Verify no `nextjs-shared` remains outside `package-lock.json`
- [ ] 5. User runs (rewrites package-lock.json with the new package name — the earlier install ran before package.json was renamed, so package-lock.json lines 2 and 8 still say nextjs-shared):
  npm install

## Changes
### .claude/CLAUDE.md
- Deleted the `## Outstanding items` section (old projects' audit history)
- `nextjs-shared` → `rs7-shared` throughout

### src/components/useBackNav.ts
- Header comment no longer names an old project: "including consumers' `rs7-shared/useBackNav` imports"

### package.json
- Package name `nextjs-shared` → `rs7-shared`

### src/UI/section-exceptions.json
- Key `nextjs-shared` → `rs7-shared` (this project's folder name)

### src/constants.ts
- Versions-tab project list entry `nextjs-shared` → `rs7-shared`; comments updated

### src/app/layout.tsx, src/app/page.tsx
- Browser title and page heading now read "rs7-shared"

### src/UI/OwnerSyncVersions.tsx
- On-screen help text and comments: `nextjs-shared` → `rs7-shared`

### src/UI/DevLayoutHeader.tsx, src/UI/OwnerConstants.tsx, src/UI/OwnerRoutingTest.tsx, src/UI/OwnerSyncVersions_actions.ts
- Comments only: `nextjs-shared` → `rs7-shared`

### CONSUMING_PROJECTS.md, DESIGN_PATTERNS.md
- `nextjs-shared` → `rs7-shared` throughout (import paths, package.json snippet, @source path, prose)

## Testing
- [ ] After npm install, search the project for nextjs-shared — only this PLAN file should match
- [ ] Open the home page (/): browser tab title is "rs7-shared test" and the heading is "rs7-shared · local test"
- [ ] Open /test/versions: rs7-shared is the first column and shows the badge (not a VS Code button). The other listed projects will show as "missing" — expected until heading 3 updates the project list
- [ ] Open /test/routing-test and run a write: it reaches rs7_shared_test1 (confirms POSTGRES_URL1 points at the new database)
