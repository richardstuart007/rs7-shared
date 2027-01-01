'use client'

//==============================================================================================
//  1) DESCRIPTION
//    useHiddenColumns — remembers which columns of one table are hidden, in localStorage.
//    Pairs with MyColumnPicker
//
//    Parameters:
//      storageKey — the full localStorage key, one per table. Used exactly as given — no prefix
//                   added, so build it from SessionStorageKeyPrefix plus the project code and a
//                   fixed table name, e.g. rs7_br_columns_players
//
//    Returns:
//      hiddenKeys    — keys of the hidden columns; empty until the saved choice has been read
//      setHiddenKeys — replaces the hidden keys and saves them
//      loaded        — true once the saved choice for storageKey has been read, even if there
//                      was nothing valid to read
//
//  2) NOTES
//    The HIDDEN keys are saved, not the shown ones, so a column added later shows by default.
//
//    localStorage is read in a useEffect, so the first render always has nothing hidden and
//    loaded false (no SSR/hydration mismatch). Wait for loaded before drawing the table to avoid
//    showing columns that then disappear.
//
//    Missing, unreadable or invalid data means nothing is hidden. If saving fails, the choice
//    still works until the page is reloaded.
//
//    rs7-shared-native has a hook with the same name and behaviour — keep the two in sync.
//==============================================================================================

import { useEffect, useState } from 'react'

type SavedColumns = { storageKey: string; hiddenKeys: string[] }

//
//  One shared empty list, so hiddenKeys keeps the same identity while nothing is loaded
//
const NO_HIDDEN_KEYS: string[] = []

export function useHiddenColumns(storageKey: string): {
  hiddenKeys: string[]
  setHiddenKeys: (hiddenKeys: string[]) => void
  loaded: boolean
} {
  //
  //  The key is held with its hidden columns, so a changed storageKey counts as not loaded
  //  straight away and never shows the previous table's choice
  //
  const [saved, setSaved] = useState<SavedColumns | null>(null)

  useEffect(() => {
    setSaved({ storageKey, hiddenKeys: readHiddenKeys(storageKey) })
  }, [storageKey])

  const loaded = saved !== null && saved.storageKey === storageKey
  const hiddenKeys = loaded ? saved.hiddenKeys : NO_HIDDEN_KEYS

  return { hiddenKeys, setHiddenKeys, loaded }

  //----------------------------------------------------------------------------------------------
  //  setHiddenKeys — replaces the hidden keys and saves them to localStorage
  //
  //  Params:
  //    nextHiddenKeys — the full new list of hidden column keys
  //----------------------------------------------------------------------------------------------
  function setHiddenKeys(nextHiddenKeys: string[]): void {
    setSaved({ storageKey, hiddenKeys: nextHiddenKeys })
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextHiddenKeys))
    } catch {
      //
      //  localStorage unavailable — the choice still applies, just isn't remembered
      //
    }
  }
}

//----------------------------------------------------------------------------------
//  readHiddenKeys — reads the saved hidden keys from localStorage
//
//  Params:
//    storageKey — the localStorage key to read
//
//  Returns:
//    the saved keys, or an empty list if there are none or they can't be read
//----------------------------------------------------------------------------------
function readHiddenKeys(storageKey: string): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    const isKeyList = Array.isArray(stored) && stored.every(key => typeof key === 'string')
    const result: string[] = isKeyList ? stored : NO_HIDDEN_KEYS
    return result
  } catch {
    //
    //  localStorage unavailable or not valid JSON — show every column
    //
    return NO_HIDDEN_KEYS
  }
}
