# PLAN_rs7-projects-folder — rs7-shared

## Title
Remove the word "github" from this project (heading 2, extended)

Scope agreed 2026-12-08: (A) old C:\claude\github folder references, (B) prose/comments about
GitHub the hosting service, (C) the "GitHub OAuth" sample text. Kept: the dependency spec
`github:richardstuart007/rs7-shared` in `.claude/CLAUDE.md` line 44 and `CONSUMING_PROJECTS.md`
line 4 — installs need it. Not touched: package-lock.json, docs/plans/*, .git.

## Plan
### A — old C:\claude\github folder
- [x] 1. `src/UI/OwnerSyncVersions_actions.ts` — rename the constant `GITHUB_DIR` → `PROJECTS_DIR` (lines 14, 60, 67, 68, 77, 78, 82, 83, 100, 194, 506, 517). Value unchanged: `resolve(process.cwd(), '..')`
- [x] 2. `src/UI/OwnerSyncVersions_actions.ts` — add `projectsDir: string` to the `ProjectListWarnings` type; `action_readProjectListWarnings` returns `PROJECTS_DIR` in it; header `Returns:` lists the new field
- [x] 3. `src/UI/OwnerSyncVersions.tsx` — initial state for `projectListWarnings` gets `projectsDir: ''`; line 224 warning text "… — no package.json folder under C:\\claude\\github" → "… — no package.json folder under ${projectListWarnings.projectsDir}"
- [x] 4. `src/constants.ts` lines 301, 303 — comments "C:\claude\github" → "C:\claude\rs7"
- [x] 5. `DESIGN_PATTERNS.md` line 4 — "`C:\Users\richa\claude\github`" → "`C:\claude\rs7`"

### B — GitHub the hosting service (prose and comments only)
- [x] 6. `.claude/CLAUDE.md`
  - line 24: "Before every commit to GitHub:" → "Before every commit and push:"
  - line 35: "pull the latest GitHub commit" → "pull the latest pushed commit"; "rewrite the GitHub ref" → "rewrite the git ref"
- [x] 7. `CONSUMING_PROJECTS.md` line 22: "installed from GitHub via a git ref" → "installed via a git ref"; "rewrite the GitHub ref" → "rewrite the git ref"
- [x] 8. `src/UI/OwnerSyncVersions.tsx`
  - line 119 (help text): "not yet pushed to GitHub" → "not yet pushed to the remote"; "commits on GitHub you haven't pulled" → "commits on the remote you haven't pulled"
  - line 650 (comment): "local (GitHub-referenced) versions" → "local (git-referenced) versions"
- [x] 9. `src/UI/OwnerSyncVersions_actions.ts` (comments only)
  - line 193: "A `github:`/other URL spec" → "A git/other URL spec"
  - line 208: "URL spec (github:...)" → "URL spec (git ref)"
  - line 231: "commits on GitHub not yet pulled" → "commits on the remote not yet pulled"
  - line 502: "GitHub-referenced packages" → "git-referenced packages"
  - line 510: "`github:` consumer install" → "git-ref consumer install"
  - line 521: "that's what a `github:` ref resolves to" → "that's what a git ref resolves to"
  - line 657: "skip GitHub/git/file URL references" → "skip git/file URL references"

### C — sample text
- [x] 10. `src/app/actions.ts` line 97: "using GitHub OAuth" → "using OAuth"

### Verify
- [x] 11. Search for "github" (any case) — only `.claude/CLAUDE.md` line 44 and `CONSUMING_PROJECTS.md` line 4 remain (outside package-lock.json, docs/plans, .git)
- [ ] 12. User runs:
  npx tsc --noEmit

### Revert B and C (user clarification 2026-12-08: "GitHub" is fine when it means the remote; only references to the local C:\claude\github folder must go)
- [x] 13. `.claude/CLAUDE.md` — restore "Before every commit to GitHub:", "pull the latest GitHub commit", "rewrite the GitHub ref"
- [x] 14. `CONSUMING_PROJECTS.md` line 22 — restore "installed from GitHub via a git ref", "rewrite the GitHub ref"
- [x] 15. `src/UI/OwnerSyncVersions.tsx` — restore "not yet pushed to GitHub", "commits on GitHub you haven't pulled", "local (GitHub-referenced) versions"
- [x] 16. `src/UI/OwnerSyncVersions_actions.ts` — restore the 7 comments: "A `github:`/other URL spec", "URL spec (github:...)", "commits on GitHub not yet pulled", "GitHub-referenced packages", "`github:` consumer install", "that's what a `github:` ref resolves to", "skip GitHub/git/file URL references"
- [x] 17. `src/app/actions.ts` — restore "using GitHub OAuth"

## Changes
### src/UI/OwnerSyncVersions_actions.ts
- `GITHUB_DIR` → `PROJECTS_DIR` (value unchanged: parent of this project's folder)
- `ProjectListWarnings` gains `projectsDir`; `action_readProjectListWarnings` returns the scanned folder in it (header Returns: updated)
- Comments: "GitHub"/"`github:`" → "git"/"the remote" (7 lines)

### src/UI/OwnerSyncVersions.tsx
- Missing-projects warning now names the folder actually scanned instead of the hardcoded C:\claude\github
- Initial `projectListWarnings` state includes `projectsDir: ''`
- Sync-status help text and one comment: "GitHub" → "the remote"/"git"

### src/constants.ts
- Comments on the Versions-tab project list: C:\claude\github → C:\claude\rs7

### DESIGN_PATTERNS.md
- Line 4: projects folder → `C:\claude\rs7`

### .claude/CLAUDE.md, CONSUMING_PROJECTS.md
- Release/install prose: "GitHub" → "commit and push"/"pushed commit"/"git ref". Dependency line `github:richardstuart007/rs7-shared` kept (installs need it)

### src/app/actions.ts
- Sample log text: "using GitHub OAuth" → "using OAuth"

### Revert of B and C (steps 13–17)
- `.claude/CLAUDE.md`, `CONSUMING_PROJECTS.md`, `src/UI/OwnerSyncVersions.tsx`, `src/UI/OwnerSyncVersions_actions.ts`, `src/app/actions.ts`: all GitHub-as-remote wording restored exactly as before. Net effect of this plan = part A only (local C:\claude\github folder references removed)

## Testing
- [ ] Run npx tsc --noEmit — no errors
- [ ] Search the project for "claude\github" and "GITHUB_DIR" — no matches (outside docs/plans)
- [ ] Open /test/versions: the "Listed project(s) not found" warning ends "… no package.json folder under C:\claude\rs7"
