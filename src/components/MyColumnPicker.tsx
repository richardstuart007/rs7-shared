'use client'

//==============================================================================================
//  1) DESCRIPTION
//    MyColumnPicker — "Columns" button opening a popup with one switch per table column, so the
//    user can choose which columns a table shows
//
//    Parameters:
//      columns         — every column the table can show, in the order to list them:
//                        key, label, and isFiltering (true while that column's filter is set;
//                        the caller works it out)
//      hiddenKeys      — keys of the columns currently hidden
//      onChange        — called with the full new list of hidden keys on every click
//      overrideClass   — "Columns" button classes, merged over MyColumnPicker_dftClass and
//                        MyButton's own defaults
//      mergePopupClass — popup panel classes, merged over MyColumnPicker_popupDftClass and
//                        MyPopup's own defaults
//      mergeShowAllClass — "Show all" button classes, merged over MyColumnPicker_showAllDftClass
//                        and MyButton's own defaults
//      rowClass        — column row classes; defaults to MyColumnPicker_rowDftClass
//      labelClass      — column label classes; defaults to MyColumnPicker_labelDftClass
//      filterOnClass   — "filter on" text classes; defaults to MyColumnPicker_filterOnDftClass
//      highlightClass  — merged over rowClass while that column's filter is on; defaults to
//                        MyColumnPicker_highlightDftClass
//
//  2) NOTES
//    Holds no choice of its own, only whether the popup is open — pair it with useHiddenColumns
//    to remember the choice. It changes nothing in the table either: the caller leaves out the
//    hidden columns.
//
//    Button text: "Columns" with nothing hidden; "Columns · 3 hidden" with columns hidden; and
//    "Columns · 1 hidden filter on" when hidden columns have a filter set, where the number counts
//    only those columns.
//
//    Every column can be hidden, so render the picker outside the table. A hidden key matching no
//    current column is never counted; it is kept when a column is clicked (the column may come
//    back) and cleared by "Show all".
//
//    Keep it outside any <form>: MyPopup's close button would submit the form, and each MyToggle
//    adds its own form fields.
//
//    rs7-shared-native has a component with the same name and behaviour — keep the two in sync.
//==============================================================================================

import { useId, useState } from 'react'
import { MyButton } from './MyButton'
import MyPopup from './MyPopup'
import { MyToggle } from './MyToggle'
import { myMergeClasses } from './MyMergeClasses'
import {
  MyColumnPicker_dftClass,
  MyColumnPicker_popupDftClass,
  MyColumnPicker_showAllDftClass,
  MyColumnPicker_rowDftClass,
  MyColumnPicker_labelDftClass,
  MyColumnPicker_filterOnDftClass,
  MyColumnPicker_highlightDftClass
} from '../constants'

export type PickerColumn = { key: string; label: string; isFiltering?: boolean }

type Props = {
  //
  //  Data / behavior
  //
  columns: PickerColumn[]
  hiddenKeys: string[]
  onChange: (hiddenKeys: string[]) => void
  //
  //  Style
  //
  overrideClass?: string
  mergePopupClass?: string
  mergeShowAllClass?: string
  rowClass?: string
  labelClass?: string
  filterOnClass?: string
  highlightClass?: string
}

export function MyColumnPicker({
  //
  //  Data / behavior
  //
  columns,
  hiddenKeys,
  onChange,
  //
  //  Style
  //
  overrideClass = '',
  mergePopupClass = '',
  mergeShowAllClass = '',
  rowClass = MyColumnPicker_rowDftClass,
  labelClass = MyColumnPicker_labelDftClass,
  filterOnClass = MyColumnPicker_filterOnDftClass,
  highlightClass = MyColumnPicker_highlightDftClass,
}: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const pickerId = useId()

  const buttonClassName = myMergeClasses(MyColumnPicker_dftClass, overrideClass)
  const popupClassName = myMergeClasses(MyColumnPicker_popupDftClass, mergePopupClass)
  const showAllClassName = myMergeClasses(MyColumnPicker_showAllDftClass, mergeShowAllClass)
  const highlightedRowClass = myMergeClasses(rowClass, highlightClass)

  return (
    <>
      <MyButton type='button' aria-haspopup='dialog' aria-expanded={isOpen} onClick={() => setIsOpen(true)} overrideClass={buttonClassName}>
        {getButtonText()}
      </MyButton>
      <MyPopup isOpen={isOpen} onClose={() => setIsOpen(false)} closeOnBackdropClick overrideClass={popupClassName}>
        <MyButton type='button' onClick={() => onChange([])} overrideClass={showAllClassName}>
          Show all
        </MyButton>
        {columns.map(column => {
          const inputName = `${pickerId}-${column.key}`
          return (
            <div key={column.key} className={column.isFiltering ? highlightedRowClass : rowClass}>
              <MyToggle inputName={inputName} inputValue={!hiddenKeys.includes(column.key)} onChange={() => toggleColumn(column.key)} />
              {/* MyToggle gives its checkbox the id checkbox_<inputName> */}
              <label htmlFor={`checkbox_${inputName}`} className={labelClass}>
                {column.label}
              </label>
              {column.isFiltering && <span className={filterOnClass}>filter on</span>}
            </div>
          )
        })}
      </MyPopup>
    </>
  )

  //----------------------------------------------------------------------------------------------
  //  getButtonText — the button's text, counting only hidden keys that match a current column
  //
  //  Returns:
  //    "Columns", plus the hidden filter count if there is one, else the hidden column count
  //----------------------------------------------------------------------------------------------
  function getButtonText(): string {
    const hiddenColumns = columns.filter(column => hiddenKeys.includes(column.key))
    const filteringCount = hiddenColumns.filter(column => column.isFiltering).length
    if (filteringCount > 0) {
      const filterWord = filteringCount === 1 ? 'filter' : 'filters'
      return `Columns · ${filteringCount} hidden ${filterWord} on`
    }
    const result = hiddenColumns.length > 0 ? `Columns · ${hiddenColumns.length} hidden` : 'Columns'
    return result
  }

  //----------------------------------------------------------------------------------------------
  //  toggleColumn — hides a shown column or shows a hidden one, leaving every other key alone
  //
  //  Params:
  //    key — the clicked column's key
  //----------------------------------------------------------------------------------------------
  function toggleColumn(key: string): void {
    const isHidden = hiddenKeys.includes(key)
    const nextHiddenKeys = isHidden ? hiddenKeys.filter(hiddenKey => hiddenKey !== key) : [...hiddenKeys, key]
    onChange(nextHiddenKeys)
  }
}
