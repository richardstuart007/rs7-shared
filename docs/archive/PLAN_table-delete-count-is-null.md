# PLAN_table-delete-count-is-null — rs7-shared

## Title
Fix IS NULL / IS NOT NULL in table_delete and table_count, and every similar WHERE error

## Plan

- [x] New shared helper `buildWhereClause`, used by `buildSql_Placeholders` (so `table_fetch` and
      `table_fetch_join`), `table_delete`, `table_count` and `table_check`. `buildSqlQuery` stays
      separate: its LIKE is a case-insensitive substring match, the others pass LIKE through unchanged
- [x] IS NULL / IS NOT NULL work in `table_delete` and `table_count`
- [x] `table_check` uses each condition's `operator`
- [x] `ARRAY_OVERLAP` works in every function that accepts it
- [x] Sweep of every function in `src/tables` that builds SQL, fixing similar errors:
  - [x] An empty IN / NOT IN list built `IN ()`, which is invalid SQL, in every function including the
        paged ones. Agreed: empty IN matches no rows; empty NOT IN matches every row, except that
        `table_delete` refuses it with a clear error
  - [x] A bad filter value was thrown out of `table_fetch`, `table_fetch_join`, `fetchFiltered`,
        `fetchTotalPages` and `fetchTotalRows` instead of returning `ok: false`
  - [x] `=` with a null value matches nothing. Agreed: leave as it is (standard SQL)
- [x] Checks for all of this on `/owner/functiontest`
- [x] `npx tsc --noEmit`

### Other bugs found in the sweep

- [x] `fetchTotalPages`: include `items_per_page` in the cache key
- [x] Different text values must not share a cache key: `buildSql_Readable` keeps `$` as written, and
      the cache store no longer collapses spaces inside quoted text
- [x] Same `$` problem in `table_fetch_join`, `applyFetchSuffix` and `buildCountQuery`
- [x] `limit: 0` returns no rows
- [x] Checks for these on `/owner/functiontest`

- [x] `db.ts`: send the SQL to the database exactly as written, and squeeze spaces only for the log
- [x] One shared `normalizeSql` for the cache keys and the `db.ts` log, in its own file. Quoted text is
      kept as written. No comment handling: SQL comments are not used
- [x] Remove the squeeze from `write_logging` (its fixed INSERT doesn't need it)

## Changes
### src/tables/tableGeneric/buildWhereClause.ts (new)
- One place that turns conditions into SQL, replacing three separate copies
### src/tables/tableGeneric/buildSql_Placeholders.ts, table_count.ts
- Use the helper
### src/tables/tableGeneric/table_delete.ts
- Uses the helper; refuses NOT IN with an empty list, because it would match every row
### src/tables/tableGeneric/table_check.ts
- Uses the helper, so operators are no longer ignored and treated as `=`
### src/tables/tableGeneric/table_fetch.ts, table_fetch_join.ts
- The query is built inside the try, so a bad filter value returns `ok: false`. That failure is
  returned to the caller but not written to the log
### src/tables/tableGeneric/table_pages/buildSqlQuery.ts
- Empty IN / NOT IN lists build valid SQL
### src/tables/tableGeneric/table_pages/fetchFiltered.ts, fetchTotalPages.ts, fetchTotalRows.ts
- Same try change as `table_fetch`
### src/app/owner/functiontest/page.tsx
- New WHERE operator checks that compare row counts, not only `ok`
### src/tables/tableGeneric/table_pages/fetchTotalPages.ts (second change)
- Cache key is now `PAGES::<page size>::<sql>`
### src/tables/tableGeneric/buildSql_Readable.ts, src/tables/cache/userCache_store.ts
- Values containing `$` or repeated spaces get their own cache entry
### src/tables/tableGeneric/buildSql_Placeholders.ts (second change)
- `limit: 0` is applied, matching the paged functions
### src/tables/tableGeneric/table_fetch_join.ts, table_pages/applyFetchSuffix.ts, buildCountQuery.ts
- A `$` in a join condition or distinct column is kept as written
### src/app/owner/functiontest/page.tsx (second change)
- Cache key and `limit: 0` checks
### src/tables/db.ts
- SQL is sent as written. Before, quoted text lost repeated spaces. The log
  shows a one-line version from the shared `normalizeSql`, with quoted text intact
### src/tables/tableGeneric/normalizeSql.ts (new), src/tables/cache/userCache_store.ts
- `normalizeSql` moved out of the cache store so `db.ts` can share it
### src/tables/tableGeneric/write_logging.ts
- No longer squeezes its own INSERT
### src/app/owner/functiontest/page.tsx (third change)
- `table_query` check that quoted spaces are kept

## Testing
- [ ] Open `/owner/functiontest`, click Run Tests, and confirm it reports 0 failed
- [ ] In the results, confirm "table_delete NOT IN empty list (refused)" shows Expected fail, Actual
      fail, PASS, and "table_delete left the row in place" shows PASS
- [ ] In the results, confirm "fetchTotalPages page size 2", the three "table_fetch cache" lines and
      "table_fetch limit 0" show PASS
- [ ] In the results, confirm "table_query keeps quoted spaces" shows PASS
- [ ] Open the logging table on `/owner` and confirm the filters and page count still work
