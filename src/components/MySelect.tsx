'use client'

//==============================================================================================
//  1) DESCRIPTION
//    MySelect — labelled select with optional string options or children
//
//    Parameters:
//      label         — optional label text
//      options       — flat string values, or {value,label} pairs when label !== value; when
//                      empty, renders `children` as raw <option> elements instead
//      searchEnabled — shows a search box above the select that filters options by label;
//                      auto-selects the sole remaining match; defaults to false
//      includeBlank  — prepends a blank {value:'',label:''} option; defaults to false
//      overrideClass — caller classes merged over MySelect_dftClass
//      labelClass    — label classes; defaults to MySelect_labelDftClass
//      containerClass — wrapper classes; defaults to MySelect_containerDftClass
//      searchClass   — search input classes; defaults to MySelect_searchDftClass
//      controlClass  — wrapper around the search box and select; defaults to MySelect_controlClass
//      disabled      — fades it with the not-allowed cursor (also sets aria-disabled)
//      id            — the select's id; when omitted and there is a label, a unique one is made
//      value, onChange, ...rest — standard <select> props, passed through
//
//  2) NOTES
//    The auto-select-on-single-match behavior requires a controlled <select> — both value and
//    onChange must be passed. An uncontrolled MySelect (no onChange) silently skips the
//    auto-select, since there's no caller-owned state to update.
//
//  3) CHANGE HISTORY
//    2026-09-17 — fixed searchEnabled: clicking the first option in a search-narrowed list with
//                 value='' silently failed to fire onChange when the current value's own option
//                 (e.g. the blank option) was filtered out of the list
//    2026-09-18 — fixed searchEnabled: the auto-select/auto-clear effect could fire while the
//                 caller's async options hadn't loaded yet (only the blank placeholder present),
//                 silently clearing an already-selected value; now guarded by hasRealOptions
//    2026-12-25 — disabled now also sets aria-disabled, so a disabled select is faded with the
//                 not-allowed cursor; a caller's own aria-disabled still wins
//    2027-01-02 — added controlClass prop; with no id passed, the id is now unique instead of made
//                 from the label text, so two with the same label no longer share one
//==============================================================================================

import { useEffect, useId, useMemo, useState } from 'react'
import { myMergeClasses } from './MyMergeClasses'
import { MyInput } from './MyInput'
import {
  MySelect_dftClass,
  MySelect_labelDftClass,
  MySelect_containerDftClass,
  MySelect_searchDftClass,
  MySelect_controlClass
} from '../constants'

export type MySelectOption = string | { value: string; label: string }

type Props = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string
  options?: MySelectOption[]
  searchEnabled?: boolean
  includeBlank?: boolean
  overrideClass?: string
  labelClass?: string
  containerClass?: string
  searchClass?: string
  controlClass?: string
}

export default function MySelect({
  label,
  options = [],
  searchEnabled = false,
  includeBlank = false,
  overrideClass = '',
  labelClass = MySelect_labelDftClass,
  containerClass = MySelect_containerDftClass,
  searchClass = MySelect_searchDftClass,
  controlClass = MySelect_controlClass,
  children,
  id,
  value,
  onChange,
  disabled,
  ...rest
}: Props) {
  const [searchTerm, setSearchTerm] = useState<string>('')
  const generatedId = useId()
  const autoId = id ?? (label ? generatedId : undefined)
  const className = myMergeClasses(MySelect_dftClass, overrideClass)

  //----------------------------------------------------------------------------------------------
  //  Normalize options to {value,label}, add the optional blank option, then filter by search term
  //----------------------------------------------------------------------------------------------
  const normalizedOptions = useMemo(() => options.map(normalizeOption), [options])

  const updatedOptions = useMemo(() => {
    const result = includeBlank
      ? [{ value: '', label: '' }, ...normalizedOptions]
      : normalizedOptions
    return result
  }, [includeBlank, normalizedOptions])

  const filteredOptions = useMemo(() => {
    const result = searchEnabled
      ? updatedOptions.filter(opt => opt.label.toLowerCase().includes(searchTerm.toLowerCase()))
      : updatedOptions
    return result
  }, [updatedOptions, searchEnabled, searchTerm])

  //----------------------------------------------------------------------------------------------
  //  Auto-select the sole remaining option once search narrows the list to one match. Also clears
  //  the selection when the current value drops out of the filtered list (0 or 2+ remaining
  //  matches) — otherwise the native <select> silently displays the first filtered option's text
  //  while `value` stays stale, looking selected without actually being selected.
  //
  //  Guarded by hasRealOptions so this never fires while the caller's async option-fetch hasn't
  //  resolved yet — with only the blank placeholder (or nothing) loaded, filteredOptions.length
  //  can be 0 or 1 for reasons that have nothing to do with the user's search term, and would
  //  otherwise wipe an already-selected value that was never actually invalidated.
  //----------------------------------------------------------------------------------------------
  const hasRealOptions = useMemo(() => updatedOptions.some(opt => opt.value !== ''), [updatedOptions])

  useEffect(() => {
    if (!searchEnabled || !onChange || !hasRealOptions) return

    if (filteredOptions.length === 1 && value !== filteredOptions[0].value) {
      const syntheticEvent = {
        target: { value: filteredOptions[0].value }
      } as React.ChangeEvent<HTMLSelectElement>
      onChange(syntheticEvent)
      return
    }

    const valueStillMatches = filteredOptions.some(opt => opt.value === value)
    if (!valueStillMatches && value !== '') {
      const syntheticEvent = {
        target: { value: '' }
      } as React.ChangeEvent<HTMLSelectElement>
      onChange(syntheticEvent)
    }
  }, [searchEnabled, hasRealOptions, filteredOptions, value, onChange])

  //----------------------------------------------------------------------------------------------
  //  When the search term filters the current value's own option out of filteredOptions (most
  //  commonly the blank option, when blankLabel doesn't match the search term), the native
  //  <select> has no <option> matching its own `value` and silently falls back to displaying the
  //  first rendered option as selected — without firing a change event, so a click on that first
  //  option registers no change at all. Rendering a hidden option for the current value keeps the
  //  DOM's actual selection in sync with `value`, so every click is a genuine index change.
  //----------------------------------------------------------------------------------------------
  const missingCurrentOption = useMemo(() => {
    const result =
      searchEnabled && !filteredOptions.some(opt => opt.value === value)
        ? updatedOptions.find(opt => opt.value === value)
        : undefined
    return result
  }, [searchEnabled, filteredOptions, updatedOptions, value])

  const showSearch = searchEnabled && options.length > 0
  const hasOptions = options.length > 0
  const noOptions = !hasOptions

  return (
    <div className={containerClass}>
      {label && <label htmlFor={autoId} className={labelClass}>{label}</label>}
      <div className={controlClass}>
        {showSearch && (
          <MyInput
            overrideClass={searchClass}
            type='text'
            placeholder='Search...'
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        )}
        <select
          id={autoId}
          className={className}
          suppressHydrationWarning
          value={value}
          onChange={onChange}
          disabled={disabled}
          aria-disabled={disabled}
          {...rest}
        >
          {hasOptions && (
            <>
              {missingCurrentOption && (
                <option key={missingCurrentOption.value} value={missingCurrentOption.value} hidden>
                  {missingCurrentOption.label}
                </option>
              )}
              {filteredOptions.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </>
          )}
          {noOptions && children}
        </select>
      </div>
    </div>
  )
}

//----------------------------------------------------------------------------------
//  normalizeOption — expands a plain string option to {value,label} (label === value);
//  {value,label} pairs pass through unchanged
//
//  Params:
//    opt — a raw MySelectOption (string or {value,label})
//
//  Returns:
//    the normalized {value,label} pair
//----------------------------------------------------------------------------------
function normalizeOption(opt: MySelectOption): { value: string; label: string } {
  const result = typeof opt === 'string' ? { value: opt, label: opt } : opt
  return result
}
