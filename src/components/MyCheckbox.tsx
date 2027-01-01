'use client'

//==============================================================================================
//  1) DESCRIPTION
//    MyCheckBox — multi-select checkbox group with search, sort, and min/max validation
//
//    Parameters:
//      selectedOptions, setSelectedOptions — current selection and its setter
//      options                   — the full {value,label} option list
//      searchEnabled             — shows a filter box above the group; defaults to false
//      name                      — form field name (hidden inputs use `${name}[]`)
//      label                     — optional label text
//      defaultClass_Label, defaultClass_Search, defaultClass_Container,
//      defaultClass_CheckboxItem, defaultClass_Checkbox, overrideClass_Label,
//      overrideClass_Search, overrideClass_Container, overrideClass_CheckboxItem,
//      overrideClass_Checkbox — style overrides
//      overrideClass             — the standard override name, for the box around the options; the
//                                    same element as overrideClass_Container, which wins if both set
//      resortRowClass            — wrapper around the re-sort button; defaults to
//                                    MyCheckbox_resortRowClass
//      resortButtonClass         — re-sort button classes, merged over MyButton's own; defaults to
//                                    MyCheckbox_resortButtonClass
//      showSelectedCount         — shows an "N items selected" summary; defaults to true
//      maxSelections, minSelections — optional selection-count bounds; a violating
//                                    change is rejected and reported via onError
//      showResortButton          — shows the "Show Selected First" toggle; defaults to true
//      sortBy                    — 'value' or 'label' (default); sort key for both the
//                                    option list and the selected values written back out
//      onError                   — called whenever the validation error message changes
//
//  2) NOTES
//    Values written back to setSelectedOptions (via sortSelected) are always kept sorted by
//    sortBy, regardless of check/uncheck order. Hitting minSelections/maxSelections shows an
//    inline error message below the group (cleared on the next valid change) rather than
//    blocking silently.
//
//  3) CHANGE HISTORY
//    2027-01-02 — added overrideClass, resortRowClass and resortButtonClass props; the group label now
//                 names the group for screen readers instead of pointing at an id that didn't exist
//==============================================================================================

import { useState, useMemo, useEffect, useId } from 'react'
import { myMergeClasses } from './MyMergeClasses'
import { MyInput } from './MyInput'
import { MyButton } from './MyButton'
import {
  MyCheckbox_labelDftClass,
  MyCheckbox_searchDftClass,
  MyCheckbox_containerDftClass,
  MyCheckbox_itemDftClass,
  MyCheckbox_checkboxDftClass,
  MyCheckbox_resortRowClass,
  MyCheckbox_resortButtonClass
} from '../constants'

//
//  Define the options
//
type CheckBoxProps = {
  selectedOptions: Array<string | number>
  setSelectedOptions: (value: Array<string | number>) => void
  options: Array<{ value: string | number; label: string }>
  searchEnabled?: boolean
  name: string
  label?: string
  defaultClass_Label?: string
  defaultClass_Search?: string
  defaultClass_Container?: string
  defaultClass_CheckboxItem?: string
  defaultClass_Checkbox?: string
  overrideClass_Label?: string
  overrideClass_Search?: string
  overrideClass_Container?: string
  overrideClass_CheckboxItem?: string
  overrideClass_Checkbox?: string
  overrideClass?: string
  resortRowClass?: string
  resortButtonClass?: string
  showSelectedCount?: boolean
  maxSelections?: number
  minSelections?: number
  showResortButton?: boolean
  sortBy?: 'value' | 'label'
  onError?: (message: string) => void
}

export default function MyCheckBox({
  selectedOptions = [],
  setSelectedOptions,
  options = [],
  searchEnabled = false,
  name,
  label,
  defaultClass_Label = MyCheckbox_labelDftClass,
  defaultClass_Search = MyCheckbox_searchDftClass,
  defaultClass_Container = MyCheckbox_containerDftClass,
  defaultClass_CheckboxItem = MyCheckbox_itemDftClass,
  defaultClass_Checkbox = MyCheckbox_checkboxDftClass,
  overrideClass_Label = '',
  overrideClass_Search = '',
  overrideClass_Container = '',
  overrideClass_CheckboxItem = '',
  overrideClass_Checkbox = '',
  overrideClass = '',
  resortRowClass = MyCheckbox_resortRowClass,
  resortButtonClass = MyCheckbox_resortButtonClass,
  showSelectedCount = true,
  maxSelections,
  minSelections,
  showResortButton = true,
  sortBy = 'label',
  onError
}: CheckBoxProps) {
  //----------------------------------------------------------------------------------------------
  //  STATE DECLARATIONS
  //----------------------------------------------------------------------------------------------
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [showSelectedFirst, setShowSelectedFirst] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const labelId = useId()
  const groupLabelId = label ? labelId : undefined

  //----------------------------------------------------------------------------------------------
  //  Notify the caller whenever the validation error is set or cleared
  //----------------------------------------------------------------------------------------------
  useEffect(() => {
    onError?.(error)
  }, [error, onError])

  //----------------------------------------------------------------------------------------------
  //  Sort options based on sortBy prop
  //----------------------------------------------------------------------------------------------
  const sortedOptions = useMemo(() => {
    const result = [...options].sort((a, b) => {
      if (sortBy === 'value') {
        if (typeof a.value === 'number' && typeof b.value === 'number') {
          return a.value - b.value
        }
        return String(a.value).localeCompare(String(b.value))
      } else {
        return a.label.localeCompare(b.label)
      }
    })
    return result
  }, [options, sortBy])

  //----------------------------------------------------------------------------------------------
  //  className Labels
  //----------------------------------------------------------------------------------------------
  const className_Label = myMergeClasses(defaultClass_Label, overrideClass_Label)
  const className_Search = myMergeClasses(defaultClass_Search, overrideClass_Search)
  const className_ContainerBase = myMergeClasses(defaultClass_Container, overrideClass)
  const className_Container = myMergeClasses(className_ContainerBase, overrideClass_Container)
  const className_CheckboxItem = myMergeClasses(defaultClass_CheckboxItem, overrideClass_CheckboxItem)
  const className_Checkbox = myMergeClasses(defaultClass_Checkbox, overrideClass_Checkbox)

  //----------------------------------------------------------------------------------------------
  //  filteredOptions - Filters and optionally shows selected first
  //----------------------------------------------------------------------------------------------
  const filteredOptions = useMemo(
    () => {
      //
      //  Filter options based on search term
      //
      const filtered = sortedOptions.filter(option =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
      )

      if (!showSelectedFirst) {
        return filtered
      }

      //
      //  Separate selected and unselected
      //
      const selected = filtered.filter(option => selectedOptions.includes(option.value))
      const unselected = filtered.filter(option => !selectedOptions.includes(option.value))

      //----------------------------------------------------------------------------------------------
      //  sortFn — comparator applying the sortBy rule (value: numeric when both numbers, else
      //  string compare; otherwise label string compare) to both the selected and unselected arrays
      //
      //  Params:
      //    a, b — the two options being compared
      //
      //  Returns:
      //    negative/zero/positive comparator result
      //----------------------------------------------------------------------------------------------
      function sortFn(
        a: { value: string | number; label: string },
        b: { value: string | number; label: string }
      ) {
        if (sortBy === 'value') {
          if (typeof a.value === 'number' && typeof b.value === 'number') {
            return a.value - b.value
          }
          const result = String(a.value).localeCompare(String(b.value))
          return result
        } else {
          const result = a.label.localeCompare(b.label)
          return result
        }
      }

      selected.sort(sortFn)
      unselected.sort(sortFn)

      //
      //  Return selected first, then unselected
      //
      const result = [...selected, ...unselected]
      return result
    },
    [sortedOptions, searchTerm, selectedOptions, showSelectedFirst, sortBy]
  )

  //----------------------------------------------------------------------------------------------
  //  RETURN
  //----------------------------------------------------------------------------------------------
  if (options.length === 0) return <p className='font-medium text-xs'>No options available</p>
  const checkboxes = renderCheckboxes()
  return checkboxes

  //----------------------------------------------------------------------------------------------
  //  renderCheckboxes - Main render function for checkbox group
  //----------------------------------------------------------------------------------------------
  function renderCheckboxes() {
    const resortButtonLabel = showSelectedFirst ? 'Show Original Order' : 'Show Selected First'
    const hasFilteredOptions = filteredOptions.length > 0
    const noFilteredOptions = !hasFilteredOptions
    const itemSuffix = selectedOptions.length !== 1 ? 's' : ''
    const minSelectionsText = minSelections !== undefined ? ` (min: ${minSelections})` : ''
    const maxSelectionsText = maxSelections !== undefined ? ` (max: ${maxSelections})` : ' (max: unlimited)'

    return (
      <div className='font-medium'>
        {/* Label */}
        {label && (
          <span id={labelId} className={className_Label}>
            {label}
          </span>
        )}

        {/* Resort Button */}
        {showResortButton && (
          <div className={resortRowClass}>
            <MyButton
              overrideClass={resortButtonClass}
              onClick={e => {
                e.preventDefault()
                setShowSelectedFirst(!showSelectedFirst)
              }}
            >
              {resortButtonLabel}
            </MyButton>
          </div>
        )}

        {/* Search Input */}
        {searchEnabled && (
          <MyInput
            overrideClass={className_Search}
            type='text'
            placeholder='Search...'
            value={searchTerm}
            onChange={e => {
              setSearchTerm(e.target.value)
            }}
          />
        )}

        {/* Hidden inputs for form submission */}
        {renderHiddenInputs()}

        {/* Checkbox Group */}
        <div role='group' aria-labelledby={groupLabelId} className={className_Container}>
          {hasFilteredOptions &&
            filteredOptions.map(option => (
              <label key={option.value} className={className_CheckboxItem}>
                <input
                  type='checkbox'
                  value={option.value}
                  checked={isSelected(option.value)}
                  onChange={e => {
                    handleCheckboxChange(option.value, e.target.checked)
                  }}
                  className={className_Checkbox}
                />
                <span className='text-xs text-gray-900 cursor-pointer'>{option.label}</span>
              </label>
            ))}
          {noFilteredOptions && (
            <p className='text-xs text-gray-500'>No options found</p>
          )}
        </div>

        {/* Error message */}
        {error && <p className='text-xs text-red-600 mt-1'>{error}</p>}

        {/* Selected count */}
        {showSelectedCount && (
          <p className='text-xs text-gray-500 mt-1'>
            {selectedOptions.length} item{itemSuffix} selected
            {minSelectionsText}
            {maxSelectionsText}
          </p>
        )}
      </div>
    )
  }

  //----------------------------------------------------------------------------------------------
  //  renderHiddenInputs - Renders hidden inputs for form submission
  //
  //  Returns:
  //    one hidden <input name={`${name}[]`}> per currently-selected value
  //----------------------------------------------------------------------------------------------
  function renderHiddenInputs() {
    const result = selectedOptions.map((value, index) => (
      <input key={`${name}_${index}`} type='hidden' name={`${name}[]`} value={value} />
    ))
    return result
  }

  //----------------------------------------------------------------------------------------------
  //  isSelected - Checks if a value is in the selectedOptions array
  //
  //  Params:
  //    value — the option value to check
  //
  //  Returns:
  //    whether value is currently selected
  //----------------------------------------------------------------------------------------------
  function isSelected(value: string | number): boolean {
    const result = selectedOptions.includes(value)
    return result
  }

  //----------------------------------------------------------------------------------------------
  //  handleCheckboxChange - Handles checkbox selection with min/max validation
  //
  //  Params:
  //    value   — the option value being checked/unchecked
  //    checked — the checkbox's new checked state
  //----------------------------------------------------------------------------------------------
  function handleCheckboxChange(value: string | number, checked: boolean) {
    //
    //  Clear previous errors
    //
    setError('')

    if (checked) {
      //
      //  Check max selection limit
      //
      if (maxSelections !== undefined && selectedOptions.length >= maxSelections) {
        setError(`Maximum ${maxSelections} selection${maxSelections !== 1 ? 's' : ''} allowed`)
        return
      }
      const newSelection = [...selectedOptions, value]
      setSelectedOptions(sortSelected(newSelection))
    }
    //
    //  Check min selection limit before removing
    //
    else {
      if (minSelections !== undefined && selectedOptions.length <= minSelections) {
        setError(`Minimum ${minSelections} selection${minSelections !== 1 ? 's' : ''} required`)
        return
      }
      //
      //  Save the changes
      //
      const newSelection = selectedOptions.filter(item => item !== value)
      setSelectedOptions(sortSelected(newSelection))
    }
  }

  //----------------------------------------------------------------------------------------------
  //  sortSelected — sorts a selected-values array by its options' labels
  //
  //  Params:
  //    selected — the values to sort
  //
  //  Returns:
  //    a new array, sorted by each value's label (falling back to String(value) if
  //    no matching option is found)
  //----------------------------------------------------------------------------------------------
  function sortSelected(selected: Array<string | number>): Array<string | number> {
    //
    //  Create a map of value to label for quick lookup
    //
    const valueToLabel = new Map<string | number, string>()
    options.forEach(option => {
      valueToLabel.set(option.value, option.label)
    })

    const result = [...selected].sort((a, b) => {
      const labelA = valueToLabel.get(a) || String(a)
      const labelB = valueToLabel.get(b) || String(b)
      return labelA.localeCompare(labelB)
    })
    return result
  }
}
