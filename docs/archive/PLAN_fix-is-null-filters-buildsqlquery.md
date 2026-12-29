# PLAN_fix-is-null-filters-buildsqlquery — rs7-shared

## Title
Fix IS NULL / IS NOT NULL filters in buildSqlQuery

## Plan

File: `src/tables/tableGeneric/table_pages/buildSqlQuery.ts`

Problem: `Comparison_operator` allows `IS NULL` / `IS NOT NULL`, but `buildSqlQuery` has no case for
them. They fall through to the general case, which adds a placeholder (`col IS NULL $1`, invalid
SQL) or throws when the value is null. This affects `fetchFiltered`, `fetchTotalPages`,
`fetchTotalRows` and the functions in `tableFetchUtils.ts`. `buildSql_Placeholders.ts` already
handles both operators correctly, so mirror it.

- [x] In the `filters.map` callback, after the `ARRAY_OVERLAP` block and before `adjustedColumn`, add
      a case for `IS NULL` / `IS NOT NULL` that returns `${column} ${operator}` and pushes nothing to
      `queryValues`, so the other filters' placeholder numbers stay correct
- [x] Update the file header: `Parameters:` says `IS NULL` / `IS NOT NULL` ignore the value; add a
      dated `CHANGE HISTORY` line
- [x] Check the built SQL with a temporary script outside the repo (no database needed):
  - `IS NULL` alone gives `WHERE col IS NULL` with no values
  - `=`, then `IS NULL`, then `IN` with two values gives `$1`, no placeholder, then `$2` and `$3`,
    with three values in that order
  - both checks repeated with `IS NOT NULL`
- [x] `npx tsc --noEmit` passes

Not changing: the `Filter` type. `value` stays required, so callers pass `''` and it is ignored.
Making it optional is a separate choice that needs the user's agreement first.

Found from rs7-bridge-tracker while adding a nullable column (`se_data_code`). Nothing there is
waiting for this fix.

## Changes

### src/tables/tableGeneric/table_pages/buildSqlQuery.ts
- Added a case for `IS NULL` / `IS NOT NULL` that returns `column operator` with no placeholder and
  no pushed value, mirroring `buildSql_Placeholders.ts`; previously these built invalid SQL or threw
- Header: `Parameters:` notes that both operators ignore the value (pass `''`); dated
  `CHANGE HISTORY` line added
- Checked with a temporary script outside the repo: all four built queries matched the expected SQL
  and values; `npx tsc --noEmit` passes. Not run against a database

## Testing
- [ ] Optional: in a consuming project with this version installed, call `fetchFiltered` with an
      `IS NULL` filter (`value: ''`) on a nullable column and confirm only rows with no value return
- [ ] Optional: call `fetchTotalPages` with the same filter and confirm the page count matches
- [ ] Confirm an existing filtered, paginated list still filters and pages as before
