//==============================================================================================
//  1) DESCRIPTION
//    normalizeSql — collapses extra whitespace in SQL onto one line, for cache keys and the
//    log. Quoted text is left alone, so 'a  b' and 'a b' stay different.
//
//    Parameters:
//      sql — the SQL string to normalize
//
//    Returns:
//      sql with runs of whitespace outside quoted text collapsed to a single space, trimmed
//
//  2) NOTES
//    Not for SQL about to be run — db.ts sends that as written.
//    SQL comments are not handled: an apostrophe in one would be read as the start of
//    quoted text.
//==============================================================================================

export function normalizeSql(sql: string): string {
  //
  //  Matches quoted text (kept) or a run of whitespace (replaced by one space)
  //
  const collapsed = sql.replace(/'(?:[^']|'')*'|\s+/g, match => (match.startsWith("'") ? match : ' '))
  const normalizedSql = collapsed.trim()
  return normalizedSql
}
