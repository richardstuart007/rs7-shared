'use server'

//==============================================================================================
//  1) DESCRIPTION
//    table_count — COUNT(*) on table, with an optional WHERE filter
//
//    Parameters:
//      table                 — table name
//      whereColumnValuePairs — optional WHERE conditions (column/value/operator triples;
//                              operator defaults to '='); IN/NOT IN/ARRAY_OVERLAP expect an array
//                              value; IS NULL/IS NOT NULL ignore the value
//      caller                — logging caller identity
//      noLog                 — suppresses the query-level trace log; defaults to false
//      level, severity       — logging level/severity; default 1/'I'
//
//    Returns:
//      a TableResult<number> — the row count, or an error message
//
//  3) CHANGE HISTORY
//    2026-12-29 — IS NULL/IS NOT NULL and ARRAY_OVERLAP now work (previously built invalid
//                 SQL); an empty IN list matches no rows, an empty NOT IN list every row
//==============================================================================================

import { sql } from '../db'
import { write_logging } from './write_logging'
import { ColumnValuePair, TableResult } from '../structures'
import { buildSql_Readable } from './buildSql_Readable'
import { buildWhereClause } from './buildWhereClause'
//
// Props
//
type Props = {
  table: string
  whereColumnValuePairs?: ColumnValuePair[]
  caller?: string
  noLog?: boolean
  level?: number
  severity?: string
}

export async function table_count({
  table,
  whereColumnValuePairs,
  caller = '',
  noLog = false,
  level = 1,
  severity = 'I'
}: Props): Promise<TableResult<number>> {
  const functionName = 'table_count'
  //
  // Build the base SQL query
  //
  let sqlQuery = `SELECT COUNT(*) FROM ${table}`
  let values: (string | number)[] = []
  try {
    if (whereColumnValuePairs && whereColumnValuePairs.length > 0) {
      const where = buildWhereClause(whereColumnValuePairs)
      values = where.values
      sqlQuery += ` WHERE ${where.whereClause}`
    }
    //
    // Execute the query
    //
    const db = await sql()
    const data = await db.query({
      caller: caller,
      query: sqlQuery,
      params: values,
      functionName: functionName,
      noLog,
      table,
      level,
      severity
    })
    //
    // Return the count
    //
    const rowCount = Number(data.rows[0].count)
    return { ok: true, data: rowCount, error: null }
    //
    //  Errors
    //
  } catch (error) {
    const errorMessage = `Table(${table}) SQL(${sqlQuery}) FAILED`
    console.error(`${functionName}: ${errorMessage}`, error)
    write_logging({
      lg_caller: caller,
      lg_functionname: functionName,
      lg_msg: errorMessage,
      lg_severity: 'E',
      lg_table: table,
      lg_level: level,
      lg_sql_raw: sqlQuery,
      lg_sql_params: values,
      lg_sql_readable: buildSql_Readable(sqlQuery, values)
    })
    return { ok: false, data: 0, error: errorMessage }
  }
}
