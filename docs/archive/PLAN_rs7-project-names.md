# PLAN_rs7-project-names — rs7-shared

## Title
Versions-tab project list uses the rs7 project names (heading 3, part 1)

## Plan
- [x] 1. `src/constants.ts` `OwnerSyncVersions_projects` (lines 314–323) — rename entries, order and reinstall/sync flags unchanged:
  | Old | New |
  |---|---|
  | bristol-house | rs7-bristol-house |
  | chess | rs7-chess |
  | claude_setup | rs7-claude-setup |
  | infostore | rs7-infostore |
  | next-bridge | rs7-bridge |
  | next-bridgeschool | rs7-bridgeschool |
  | next-dbadmin | rs7-dbadmin |
  | richard-dashboard | rs7-dashboard |
  | bridgequiz-native | rs7-bridgequiz-native |
  | bridgeschool-native | rs7-bridgeschool-native |
- [ ] 2. User runs:
  npx tsc --noEmit

## Changes
### src/constants.ts
- `OwnerSyncVersions_projects`: the 10 old folder names replaced with the agreed rs7 names; order and reinstall/sync flags unchanged

## Testing
- [ ] Run npx tsc --noEmit — no errors
- [ ] Open /test/versions: the "Listed project(s) not found" warning lists the rs7 names (rs7-bristol-house, rs7-chess, …, rs7-bridgeschool-native) under C:\claude\rs7 — expected until each project is copied
- [ ] No "Unlisted project(s)" warning appears (rs7-shared is the only folder and is listed)
