'use client'

//==============================================================================================
//  1) DESCRIPTION
//    MySelectTable — searchable dropdown that always fetches its options from a table
//
//    Parameters:
//      selectedOption, setSelectedOption — current value and its setter
//      searchEnabled            — shows a filter box above the dropdown; defaults to false
//      name                     — <select>/<label> id and form field name
//      label                    — optional label text
//      table                    — source table name
//      whereColumnValuePairs    — optional WHERE filter for the options query
//      orderBy                  — ORDER BY column; defaults to optionLabel
//      optionLabel, optionValue — columns providing each option's display label / value
//      defaultClass_Label, defaultClass_Search, overrideClass_Label,
//      overrideClass_Search, overrideClass_Dropdown — style overrides for each sub-element
//      (the main dropdown element itself always uses MyDropdown_dftClass, merged with
//      overrideClass_Dropdown)
//      overrideClass            — the standard override name, for the dropdown; the same element as
//                                 overrideClass_Dropdown, which wins if both are set
//      includeBlank             — prepends a blank option; defaults to false
//
//  2) NOTES
//    Auto-selects the single option when the (filtered) option list narrows to exactly one.
//    With includeBlank false and 2+ options, a selectedOption that matches no option (e.g. the
//    caller's starting '' or 0) is replaced with the first option once the options have loaded,
//    so the caller's state, the shown value and the posted value always agree. The same applies
//    to the search-filtered list: if the search box filters out the selection, the first
//    remaining option is selected; if nothing remains, the selection is left alone.
//    With includeBlank true, a non-matching value is left alone (the blank shows "nothing chosen").
//    Always fetches from `table` on mount (no `tableData` escape hatch).
//
//  3) CHANGE HISTORY
//    2026-09-18 — fixed the auto-select-on-single-match effect firing before the table fetch
//                 resolved (only the blank placeholder loaded yet), which silently cleared an
//                 already-selected value; now guarded by hasRealOptions
//    2026-12-19 — includeBlank false: a selectedOption matching no (filtered) option is now set to
//                 the first option, instead of the browser showing it while state kept the old value
//    2027-01-02 — added overrideClass prop; with a single option the label no longer points at a
//                 control that isn't shown
//==============================================================================================

import { useState, useEffect, useCallback, useMemo } from 'react'
import { myMergeClasses } from './MyMergeClasses'
import { table_fetch, table_fetch_Props } from '../tables/tableGeneric/table_fetch'
import { write_logging } from '../tables/tableGeneric/write_logging'
import { MyInput } from './MyInput'
import { MyDropdown_dftClass, MyDropdown_labelDftClass, MyDropdown_searchDftClass } from '../constants'
import { ColumnValuePair } from '../tables/structures'

//
//  Define the options
//
type RowData<T extends string, U extends string> = Record<T | U, string | number>

type SelectTableProps = {
  selectedOption: string | number
  setSelectedOption: (value: string | number) => void
  searchEnabled?: boolean
  name: string
  label?: string
  table: string
  whereColumnValuePairs?: ColumnValuePair[]
  orderBy?: string
  optionLabel: string
  optionValue: string | number
  defaultClass_Label?: string
  defaultClass_Search?: string
  overrideClass_Label?: string
  overrideClass_Search?: string
  overrideClass_Dropdown?: string
  overrideClass?: string
  includeBlank?: boolean
}

const functionName = 'MySelectTable'

export default function MySelectTable<T extends string, U extends string>({
  selectedOption,
  setSelectedOption,
  searchEnabled = false,
  name,
  label,
  table,
  whereColumnValuePairs,
  orderBy = '',
  optionLabel,
  optionValue,
  defaultClass_Label = MyDropdown_labelDftClass,
  defaultClass_Search = MyDropdown_searchDftClass,
  overrideClass_Label = '',
  overrideClass_Search = '',
  overrideClass_Dropdown = '',
  overrideClass = '',
  includeBlank = false
}: SelectTableProps) {
  //----------------------------------------------------------------------------------------------
  //  STATE DECLARATIONS
  //----------------------------------------------------------------------------------------------
  const [dropdownOptions, setDropdownOptions] = useState<
    { value: string | number; label: string }[]
  >([])
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [loading, setLoading] = useState(true)

  //----------------------------------------------------------------------------------------------
  //  Add the optional blank option
  //----------------------------------------------------------------------------------------------
  const updatedOptions = useMemo(() => {
    const result = includeBlank ? [{ value: '', label: '' }, ...dropdownOptions] : dropdownOptions
    return result
  }, [includeBlank, dropdownOptions])

  //----------------------------------------------------------------------------------------------
  //  Filter options based on search term
  //----------------------------------------------------------------------------------------------
  const filteredOptions = useMemo(() => {
    const result = updatedOptions.filter(option =>
      option.label.toLowerCase().includes(searchTerm.toLowerCase())
    )
    return result
  }, [updatedOptions, searchTerm])

  //----------------------------------------------------------------------------------------------
  //  Determine Classes
  //----------------------------------------------------------------------------------------------
  const className_Label = myMergeClasses(defaultClass_Label, overrideClass_Label)
  const className_Search = myMergeClasses(defaultClass_Search, overrideClass_Search)
  const className_DropdownBase = myMergeClasses(MyDropdown_dftClass, overrideClass)
  const className_Dropdown = myMergeClasses(className_DropdownBase, overrideClass_Dropdown)

  //----------------------------------------------------------------------------------------------
  //  Filter Options - If there's only one option, set it as the selected option
  //
  //  Guarded by hasRealOptions so this never fires before the async fetchOptions() has resolved —
  //  with only the blank placeholder (or nothing) loaded, filteredOptions.length can be 0 or 1 for
  //  reasons unrelated to the search term, and would otherwise wipe an already-selected value.
  //----------------------------------------------------------------------------------------------
  const hasRealOptions = updatedOptions.some(option => option.value !== '')

  useEffect(() => {
    if (!hasRealOptions) return
    if (filteredOptions.length === 1 && selectedOption !== filteredOptions[0].value) {
      const value = filteredOptions[0].value
      const valueUpdate = value !== '' && !isNaN(Number(value)) ? Number(value) : value
      setSelectedOption(valueUpdate)
    }
  }, [hasRealOptions, filteredOptions, selectedOption, setSelectedOption])

  //----------------------------------------------------------------------------------------------
  //  No-match auto-select — with no blank option and 2+ (filtered) options, a selectedOption that
  //  matches none of them would make the browser show the first option without firing onChange,
  //  so the caller's state and the shown/posted value would disagree. Select the first option so
  //  all three agree. Also covers the search box filtering out the current selection.
  //----------------------------------------------------------------------------------------------
  useEffect(() => {
    if (loading) return
    if (includeBlank) return
    if (!hasRealOptions) return
    if (filteredOptions.length < 2) return
    //
    //  Compare as strings — numeric values are stored in state as numbers
    //
    const selectedText = String(selectedOption)
    const hasMatch = filteredOptions.some(option => String(option.value) === selectedText)
    if (hasMatch) return
    const value = filteredOptions[0].value
    const valueUpdate = value !== '' && !isNaN(Number(value)) ? Number(value) : value
    setSelectedOption(valueUpdate)
  }, [loading, includeBlank, hasRealOptions, filteredOptions, selectedOption, setSelectedOption])

  //----------------------------------------------------------------------------------------------
  //  Fetch dropdown options
  //----------------------------------------------------------------------------------------------
  const fetchOptions = useCallback(async () => {
    //----------------------------------------------------------------------------------------------
    //  determineRows — queries `table` for the distinct optionLabel/optionValue columns
    //
    //  Returns:
    //    the fetched rows; throws if table_fetch reports a failure
    //----------------------------------------------------------------------------------------------
    async function determineRows(): Promise<Array<RowData<T, U>>> {
      const fetchParams = {
        caller: functionName,
        table,
        orderBy: orderBy || optionLabel,
        columns: optionLabel === optionValue ? [optionLabel] : [optionLabel, optionValue],
        distinct: true
      } as table_fetch_Props

      if (whereColumnValuePairs && whereColumnValuePairs.length > 0) {
        fetchParams.whereColumnValuePairs = whereColumnValuePairs
      }
      const result = await table_fetch(fetchParams)
      if (!result.ok) throw new Error(result.error ?? 'table_fetch failed')
      return result.data
    }

    try {
      //
      //  Ensure nothing is displayed whilst loading data
      //
      setLoading(true)
      //
      //  Get the data
      //
      const rows = await determineRows()
      //
      //  Load the options
      //
      const updOptions = rows.map(row => ({
        value: row[optionValue as keyof RowData<T, U>],
        label: row[optionLabel as keyof RowData<T, U>]?.toString() || ''
      }))
      //
      //  Set options
      //
      setDropdownOptions(updOptions)
      //
      //  Errors
      //
    } catch (error) {
      await write_logging({
        lg_functionname: functionName,
        lg_caller: functionName,
        lg_msg: 'Error fetching dropdown options: ' + (error as Error).message,
        lg_severity: 'E'
      })
    } finally {
      setLoading(false)
    }
  }, [optionValue, optionLabel, table, whereColumnValuePairs, orderBy])

  //----------------------------------------------------------------------------------------------
  //  Fetch options on component mount and whenever dependencies change
  //----------------------------------------------------------------------------------------------
  useEffect(() => {
    fetchOptions()
  }, [fetchOptions])

  //----------------------------------------------------------------------------------------------
  //  Update the selected value if only one
  //----------------------------------------------------------------------------------------------
  useEffect(() => {
    if (dropdownOptions.length === 1) {
      const value = dropdownOptions[0].value
      const valueUpdate = value !== '' && !isNaN(Number(value)) ? Number(value) : value
      setSelectedOption(valueUpdate)
    }
  }, [dropdownOptions, setSelectedOption])

  //----------------------------------------------------------------------------------------------
  //  Return based on state
  //----------------------------------------------------------------------------------------------
  if (loading) return renderLoadingState()
  if (dropdownOptions.length === 0) return renderEmptyState()
  if (dropdownOptions.length === 1) return renderSingleOption()
  return renderDropdown()

  //----------------------------------------------------------------------------------------------
  //  renderLoadingState — shown while the options fetch is in flight
  //----------------------------------------------------------------------------------------------
  function renderLoadingState() {
    return <p className='font-medium'>Loading options...</p>
  }

  //----------------------------------------------------------------------------------------------
  //  renderEmptyState — shown when the table query returned zero rows
  //----------------------------------------------------------------------------------------------
  function renderEmptyState() {
    return <p className='font-medium'>No options available</p>
  }

  //----------------------------------------------------------------------------------------------
  //  renderSingleOption — shown as static text (no dropdown) when exactly one option exists
  //----------------------------------------------------------------------------------------------
  function renderSingleOption() {
    const singleOption = dropdownOptions[0]
    return (
      <div className='font-medium'>
        {label && (
          <span className={className_Label}>
            {label}
          </span>
        )}
        <p className={className_Dropdown}>{singleOption.label}</p>
      </div>
    )
  }

  //----------------------------------------------------------------------------------------------
  //  renderDropdown — the normal case: label + optional search box + <select>
  //----------------------------------------------------------------------------------------------
  function renderDropdown() {
    const hasFilteredOptions = filteredOptions.length > 0
    const noFilteredOptions = !hasFilteredOptions

    return (
      <div className='font-medium'>
        {/*  ...................................................................................*/}
        {/* Label for the dropdown */}
        {/*  ...................................................................................*/}
        {label && (
          <label className={className_Label} htmlFor={name}>
            {label}
          </label>
        )}
        {/*  ...................................................................................*/}
        {/* Search Input */}
        {/*  ...................................................................................*/}
        {searchEnabled && (
          <MyInput
            overrideClass={className_Search}
            type='text'
            placeholder='Search...'
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        )}
        {/*  ...................................................................................*/}
        {/* Dropdown */}
        {/*  ...................................................................................*/}
        <div className='relative'>
          <select
            className={className_Dropdown}
            id={name}
            name={name}
            value={selectedOption}
            onChange={e => {
              const value = e.target.value
              const valueUpdate = value !== '' && !isNaN(Number(value)) ? Number(value) : value
              setSelectedOption(valueUpdate)
            }}
          >
            {hasFilteredOptions &&
              filteredOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            {noFilteredOptions && (
              <option className={className_Dropdown} value=''>
                No options found
              </option>
            )}
          </select>
        </div>
      </div>
    )
  }
}
