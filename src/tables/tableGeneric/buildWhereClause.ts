//==============================================================================================
//  1) DESCRIPTION
//    buildWhereClause — builds the conditions of a WHERE clause (joined with AND) and their
//    placeholder values. Shared by buildSql_Placeholders, table_count, table_check and
//    table_delete.
//
//    Parameters:
//      whereColumnValuePairs — the conditions (column/value/operator triples; operator
//                              defaults to '='); IN/NOT IN/ARRAY_OVERLAP expect an array
//                              value; IS NULL/IS NOT NULL ignore the value
//
//    Returns:
//      whereClause — the conditions, without the WHERE keyword; '' if there are none
//      values      — the values for each placeholder, in order, numbered from $1
//
//  2) NOTES
//    Throws if an operator that needs an array is given something else.
//    An empty IN list matches no rows (FALSE) and an empty NOT IN list every row (TRUE),
//    because "IN ()" is invalid SQL.
//    '=' or '<>' with a null value is passed through and matches nothing, as in standard
//    SQL — use IS NULL/IS NOT NULL.
//    The paged functions use buildSqlQuery instead: its LIKE is a case-insensitive
//    substring match, while here LIKE is passed through unchanged.
//==============================================================================================

import { ColumnValuePair } from '../structures'

export function buildWhereClause(whereColumnValuePairs: ColumnValuePair[]): {
  whereClause: string
  values: (string | number)[]
} {
  const values: (string | number)[] = []

  const conditions = whereColumnValuePairs.map(({ column, value, operator = '=' }) => {
    if (operator === 'IS NULL' || operator === 'IS NOT NULL') {
      return `${column} ${operator}`
    }

    if (operator === 'IN' || operator === 'NOT IN' || operator === 'ARRAY_OVERLAP') {
      if (!Array.isArray(value)) throw new Error(`Value for ${operator} must be an array`)
      const placeholders = value.map((_, index) => `$${values.length + index + 1}`).join(', ')
      values.push(...value)
      if (operator === 'ARRAY_OVERLAP') return `${column} && ARRAY[${placeholders}]::text[]`
      //
      //  Empty list: "IN ()" is invalid SQL, so use its logical result
      //
      if (value.length === 0) {
        const emptyListCondition = operator === 'IN' ? 'FALSE' : 'TRUE'
        return emptyListCondition
      }
      return `${column} ${operator} (${placeholders})`
    }

    values.push(value as string | number)
    return `${column} ${operator} $${values.length}`
  })

  const whereClause = conditions.join(' AND ')
  return { whereClause, values }
}
