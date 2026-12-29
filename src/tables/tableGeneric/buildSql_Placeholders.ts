//==============================================================================================
//  1) DESCRIPTION
//    buildSql_Placeholders — builds a parameterized SELECT statement from a table name,
//    optional WHERE/ORDER BY/LIMIT, using $1/$2/... placeholders
//
//    Parameters:
//      table                 — table name
//      whereColumnValuePairs — optional WHERE conditions (column/value/operator triples;
//                              operator defaults to '='); IN/NOT IN/ARRAY_OVERLAP expect an array
//                              value; IS NULL/IS NOT NULL ignore the value
//      orderBy               — optional ORDER BY clause
//      distinct              — adds SELECT DISTINCT; defaults to false
//      columns               — columns to select; defaults to '*'
//      limit                 — optional LIMIT
//
//    Returns:
//      sqlQuery — the parameterized SQL string
//      values   — the values for each placeholder, in order
//
//  3) CHANGE HISTORY
//    2026-12-29 — ARRAY_OVERLAP now works (previously built invalid SQL); an empty IN list
//                 matches no rows, an empty NOT IN list every row
//    2026-12-29 — limit: 0 now returns no rows (previously ignored, returning every row)
//==============================================================================================

import { ColumnValuePair } from '../structures'
import { buildWhereClause } from './buildWhereClause'

export function buildSql_Placeholders({
  table,
  whereColumnValuePairs,
  orderBy,
  distinct = false,
  columns,
  limit
}: {
  table: string
  whereColumnValuePairs?: ColumnValuePair[]
  orderBy?: string
  distinct?: boolean
  columns?: string[]
  limit?: number
}): { sqlQuery: string; values: (string | number)[] } {
  const selectedColumns = columns?.join(', ') || '*'
  let sqlQuery = `SELECT ${distinct ? 'DISTINCT ' : ''}${selectedColumns} FROM ${table}`
  const values: (string | number)[] = []

  if (whereColumnValuePairs && whereColumnValuePairs.length > 0) {
    const { whereClause, values: whereValues } = buildWhereClause(whereColumnValuePairs)
    values.push(...whereValues)
    sqlQuery += ` WHERE ${whereClause}`
  }

  if (orderBy) sqlQuery += ` ORDER BY ${orderBy}`
  if (limit !== undefined) {
    values.push(limit)
    sqlQuery += ` LIMIT $${values.length}`
  }

  return { sqlQuery, values }
}
