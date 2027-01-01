'use client'

//==============================================================================================
//  1) DESCRIPTION
//    OwnerComponentTest — one tab per component; props → display → returns
//==============================================================================================

import { useState, useEffect, useRef, useMemo } from 'react'
import OwnerPage from './OwnerPage'
import { MyButton } from '../components/MyButton'
import { MyInput } from '../components/MyInput'
import { MyInputNumeric } from '../components/MyInputNumeric'
import { MyTextarea } from '../components/MyTextarea'
import { myMergeClasses } from '../components/MyMergeClasses'
import MyCheckBox from '../components/MyCheckbox'
import { MyConfirmDialog, ConfirmDialogInt } from '../components/MyConfirmDialog'
import MyPagination from '../components/MyPagination'
import { MyLink } from '../components/MyLink'
import MySelect, { MySelectOption } from '../components/MySelect'
import MySelectTable from '../components/MySelectTable'
import { MyToggle } from '../components/MyToggle'
import { MyLoadingMessage } from '../components/MyLoadingMessage'
import MyPopup from '../components/MyPopup'
import { MyHourGlass } from '../components/MyHourGlass'
import { MyHelp, HelpItem } from '../components/MyHelp'
import { MyHelpField } from '../components/MyHelpField'
import { MyHelpStep } from '../components/MyHelpStep'
import { MyTab } from '../components/MyTab'
import MySelectMulti from '../components/MySelectMulti'
import { isSelectionFiltering, serializeSelection } from '../components/isSelectionFiltering'
import MySelectRows from '../components/MySelectRows'
import MyPaginationFooter from '../components/MyPaginationFooter'
import { MyBackHomeNav } from '../components/MyBackHomeNav'
import MyBox from '../components/MyBox'
import { MyColumnPicker } from '../components/MyColumnPicker'
import { useHiddenColumns } from '../components/useHiddenColumns'
import { useLazyFetch } from '../components/useLazyFetch'
import { useTabQueryState } from '../components/useTabQueryState'
import { NuqsAdapter } from '../components/NuqsAdapter'
import {
  MyButton_dftClass,
  MyInput_dftClass,
  MyInputNumeric_dftClass,
  MyInputNumeric_errorDftClass,
  MyTextarea_dftClass,
  MyDropdown_dftClass,
  MyDropdown_labelDftClass,
  MyDropdown_searchDftClass,
  MyLink_dftClass,
  MySelect_dftClass,
  MySelect_labelDftClass,
  MySelect_containerDftClass,
  MySelect_searchDftClass,
  MyToggle_dftClass,
  MyPopup_dftClass,
  MyPopup_closeIconDftClass,
  MyHourGlass_dftClass,
  MyTab_underlineActiveClass,
  MyTab_underlineInactiveClass,
  MyTab_pillActiveClass,
  MyTab_pillInactiveClass,
  MySelectMulti_dftClass,
  MySelectMulti_labelDftClass,
  MySelectMulti_containerDftClass,
  MySelectMulti_panelDftClass,
  MySelectMulti_panelWidthDftClass,
  MySelectMulti_panelMaxHeightDftClass,
  MySelectMulti_rowDftClass,
  MySelectMulti_selectAllRowDftClass,
  MySelectMulti_checkboxDftClass,
  MySelectRows_widthClass,
  MyPaginationFooter_dftClass,
  MyPaginationFooter_totalRowsClass,
  MyBackHomeNav_containerDftClass,
  MyBackHomeNav_linkDftClass,
  MyBox_dftClass,
  MyBox_titleDftClass,
  MyBox_toggleButtonDftClass,
  MyBox_chevronDftClass,
  MyCheckbox_labelDftClass,
  MyCheckbox_searchDftClass,
  MyCheckbox_containerDftClass,
  MyCheckbox_itemDftClass,
  MyCheckbox_checkboxDftClass,
  MyConfirmDialog_iconDftClass,
  MyPagination_dftClass,
  MyPagination_numbersContainerClass,
  MyPagination_ellipsisClass,
  MyPagination_numberClass,
  MyPagination_numberActiveClass,
  MyPagination_numberInactiveClass,
  MyPagination_arrowClass,
  MyPagination_arrowDisabledClass,
  MyPagination_arrowEnabledClass,
  MyPagination_arrowIconClass,
  MyHelp_closeButtonDftClass,
  MyHelpStep_closeButtonDftClass,
  MyHelpStep_labelColumnDftClass,
  MyColumnPicker_dftClass,
  MyColumnPicker_popupDftClass,
  MyColumnPicker_rowDftClass,
  MyColumnPicker_labelDftClass,
  MyColumnPicker_filterOnDftClass,
  MyColumnPicker_highlightDftClass,
  MyCheckbox_resortRowClass,
  MyCheckbox_resortButtonClass,
  MyConfirmDialog_contentClass,
  MyConfirmDialog_buttonRowClass,
  MySelect_controlClass,
  MySelectMulti_selectedDividerClass,
  MyPopup_contentClass,
  MyHelpStep_headerClass,
  MyHelpStep_tableContainerClass,
  MyHelpStep_labelCellClass,
  MyHelpStep_valueCellClass,
  MyHelpStep_rowBorderClass,
  MyPaginationFooter_paginationContainerClass,
  MyLoadingMessage_containerDftClass,
  MyLoadingMessage_messageDftClass,
  SessionStorageKeyPrefixShared,
} from '../constants'

//
//  Static options for MyCheckBox
//
const checkboxOptions = [
  { value: 'apples', label: 'Apples' },
  { value: 'bananas', label: 'Bananas' },
  { value: 'cherries', label: 'Cherries' },
  { value: 'dates', label: 'Dates' },
  { value: 'elderberries', label: 'Elderberries' },
]

export default function OwnerComponentTest() {
  const tabs = [
    { label: 'MyButton', content: <MyButtonTab /> },
    { label: 'MyInput', content: <MyInputTab /> },
    { label: 'MyInputNumeric', content: <MyInputNumericTab /> },
    { label: 'MyTextarea', content: <MyTextareaTab /> },
    { label: 'MyBox', content: <MyBoxTab /> },
    { label: 'MyCheckBox', content: <MyCheckBoxTab /> },
    { label: 'MyPagination', content: <MyPaginationTab /> },
    { label: 'MyConfirmDialog', content: <MyConfirmDialogTab /> },
    { label: 'MyLink', content: <MyLinkTab /> },
    { label: 'MySelect', content: <MySelectTab /> },
    { label: 'MySelectTable', content: <MySelectTableTab /> },
    { label: 'MySelectMulti', content: <MySelectMultiTab /> },
    { label: 'MySelectRows', content: <MySelectRowsTab /> },
    { label: 'MyToggle', content: <MyToggleTab /> },
    { label: 'MyLoadingMessage', content: <MyLoadingMessageTab /> },
    { label: 'MyPopup', content: <MyPopupTab /> },
    { label: 'MyHourGlass', content: <MyHourGlassTab /> },
    { label: 'MyHelp', content: <MyHelpTab /> },
    { label: 'MyHelpField', content: <MyHelpFieldTab /> },
    { label: 'MyHelpStep', content: <MyHelpStepTab /> },
    { label: 'MyTab', content: <MyTabTab /> },
    { label: 'MyPaginationFooter', content: <MyPaginationFooterTab /> },
    { label: 'MyBackHomeNav', content: <MyBackHomeNavTab /> },
    { label: 'MyColumnPicker', content: <MyColumnPickerTab /> },
    { label: 'useLazyFetch', content: <UseLazyFetchTab /> },
    { label: 'useTabQueryState', content: <UseTabQueryStateTab /> },
  ]
  const result = <OwnerPage tabs={tabs} />
  return result
}

//
//  ─── Layout helpers ────────────────────────────────────────────────────────────
//

type ControlRowProps = { label: string; children: React.ReactNode }

//----------------------------------------------------------------------------------
//  ControlRow — prop label aligned with its control
//
//  Params:
//    label    — the prop name
//    children — the input control for that prop
//----------------------------------------------------------------------------------
function ControlRow({ label, children }: ControlRowProps) {
  return (
    <div className='flex items-center gap-2 min-h-7'>
      <span className='text-xs text-gray-600 w-40 shrink-0'>{label}</span>
      {children}
    </div>
  )
}

type ReturnRowProps = { label: string; value: string }

//----------------------------------------------------------------------------------
//  ReturnRow — key/value display for returned values
//
//  Params:
//    label — the returned field's name
//    value — its current display value
//----------------------------------------------------------------------------------
function ReturnRow({ label, value }: ReturnRowProps) {
  return (
    <div className='flex gap-2 text-xs mb-1'>
      <span className='text-gray-500 w-28 shrink-0'>{label}</span>
      <span className='font-mono text-gray-900 break-all'>{value}</span>
    </div>
  )
}

type ClassInfoConstant = { name: string; value: string }
type ClassInfoProps = { constants: ClassInfoConstant[]; overrideClass: string; computedMerged?: string }

//----------------------------------------------------------------------------------
//  ClassInfo — read-only display of a component's default class constant(s), plus the
//  live merged result, for demo tabs. defaultClass is not a real prop on any component
//  (nothing overrides it) — this shows what's actually used instead of an
//  editable-but-pointless defaultClass control.
//
//  Params:
//    constants     — the relevant *_dftClass constant(s) for this tab's main element, in
//                    the order they'd be applied; the first is the one merged with
//                    overrideClass unless computedMerged is supplied
//    overrideClass — the tab's current overrideClass value
//    computedMerged — for a component whose real merge is nested (e.g. MySelectRows
//                    narrowing MySelect_dftClass before merging overrideClass), the
//                    caller's own precomputed result to show instead of the generic
//                    single-level merge
//----------------------------------------------------------------------------------
function ClassInfo({ constants, overrideClass, computedMerged }: ClassInfoProps) {
  const merged = computedMerged ?? myMergeClasses(constants[0].value, overrideClass)
  return (
    <div className='flex flex-col gap-2 text-xs mb-3'>
      {constants.map(c => (
        <div key={c.name}>
          <div className='text-gray-500 font-semibold'>{c.name}</div>
          <div className='font-mono text-gray-700 break-all'>{c.value}</div>
        </div>
      ))}
      <div>
        <div className='text-gray-500 font-semibold'>merged (+ overrideClass)</div>
        <div className='font-mono text-gray-900 break-all'>{merged}</div>
      </div>
    </div>
  )
}

type ThreeSectionProps = {
  controls: React.ReactNode
  preview: React.ReactNode
  returns: React.ReactNode
}

//----------------------------------------------------------------------------------
//  ThreeSection — Props | Display | Returns layout
//
//  Params:
//    controls — the Props column's content (one ControlRow per demoed prop)
//    preview  — the Display column's content (the live component instance)
//    returns  — the Returns column's content (one ReturnRow per returned value)
//----------------------------------------------------------------------------------
function ThreeSection({ controls, preview, returns }: ThreeSectionProps) {
  return (
    <div className='p-4 grid grid-cols-3 gap-6 items-start min-h-64'>
      <div className='border-r border-gray-200 pr-4'>
        <p className='text-xs font-semibold text-gray-500 mb-3'>Props</p>
        {controls}
      </div>
      <div className='border-r border-gray-200 pr-4'>
        <p className='text-xs font-semibold text-gray-500 mb-3'>Display</p>
        {preview}
      </div>
      <div>
        <p className='text-xs font-semibold text-gray-500 mb-3'>Returns</p>
        {returns}
      </div>
    </div>
  )
}

//----------------------------------------------------------------------------------
//  parseNumberList — parses a comma-separated string into a number[]
//
//  Params:
//    str — comma-separated numbers, e.g. '10,20,50'
//
//  Returns:
//    the parsed numbers (non-numeric entries dropped)
//----------------------------------------------------------------------------------
function parseNumberList(str: string): number[] {
  const result = str.split(',').map(s => Number(s.trim())).filter(n => !Number.isNaN(n))
  return result
}

//----------------------------------------------------------------------------------
//  parseLabelValueOptions — parses "Label,Value" lines into MySelect's {value,label}[] shape
//
//  Params:
//    str — newline-separated "Label,Value" lines (Value optional; falls back to Label)
//
//  Returns:
//    one {value,label} pair per non-blank line
//----------------------------------------------------------------------------------
function parseLabelValueOptions(str: string): { value: string; label: string }[] {
  const result = str
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      const [label, value] = line.split(',').map(s => s.trim())
      return { label: label ?? '', value: value ?? label ?? '' }
    })
  return result
}

//----------------------------------------------------------------------------------
//  parseHelpItems — parses "Heading: Body" lines into HelpItem[]
//
//  Params:
//    str — newline-separated "Heading: Body" lines
//
//  Returns:
//    one {heading,body} pair per non-blank line
//----------------------------------------------------------------------------------
function parseHelpItems(str: string): HelpItem[] {
  const result = str
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      const [heading, ...rest] = line.split(':')
      return { heading: heading.trim(), body: rest.join(':').trim() }
    })
  return result
}

//----------------------------------------------------------------------------------
//  parseRestProps — parses key="value" pairs from a string into a props object
//
//  Params:
//    str — a string containing key="value" pairs, e.g. 'aria-disabled="true"'
//
//  Returns:
//    a {key: value} map of every matched pair
//----------------------------------------------------------------------------------
function parseRestProps(str: string): Record<string, string> {
  const result: Record<string, string> = {}
  const regex = /(\S+)="([^"]*)"/g
  let match = regex.exec(str)
  while (match !== null) {
    result[match[1]] = match[2]
    match = regex.exec(str)
  }
  return result
}

//
//  ─── Tab components ────────────────────────────────────────────────────────────
//

type BtnProps = { label: string; overrideClass: string; disabled: boolean; restProps: string }
const btnDefaults: BtnProps = { label: 'Click me', overrideClass: '', disabled: false, restProps: '' }

//----------------------------------------------------------------------------------
//  MyButtonTab — interactive demo of MyButton: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyButtonTab() {
  const [draft, setDraft] = useState<BtnProps>(btnDefaults)
  const [applied, setApplied] = useState<BtnProps>(btnDefaults)
  const [clickCount, setClickCount] = useState(0)
  const [lastClicked, setLastClicked] = useState('—')

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='label'>
            <MyInput value={draft.label} onChange={e => setDraft(d => ({ ...d, label: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea
              value={draft.overrideClass}
              onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))}
              overrideClass='w-full h-48'
            />
          </ControlRow>
          <ControlRow label='disabled'>
            <MyToggle inputName='demo-button-disabled' inputValue={draft.disabled} onChange={e => setDraft(d => ({ ...d, disabled: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='rest props'>
            <MyTextarea
              value={draft.restProps}
              onChange={e => setDraft(d => ({ ...d, restProps: e.target.value }))}
              overrideClass='w-full h-16'
            />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <MyButton
          disabled={applied.disabled}
          overrideClass={applied.overrideClass}
          {...parseRestProps(applied.restProps)}
          onClick={() => {
            setClickCount(c => c + 1)
            setLastClicked(new Date().toLocaleTimeString())
          }}
        >
          {applied.label}
        </MyButton>
      }
      returns={
        <>
          <ClassInfo constants={[{ name: 'MyButton_dftClass', value: MyButton_dftClass }]} overrideClass={applied.overrideClass} />
          <ReturnRow label='click count' value={String(clickCount)} />
          <ReturnRow label='last clicked' value={lastClicked} />
          {Object.entries(parseRestProps(applied.restProps)).map(([k, v]) => (
            <ReturnRow key={k} label={k} value={v} />
          ))}
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

type InputProps = { placeholder: string; type: string; overrideClass: string; disabled: boolean; restProps: string }
const inputDefaults: InputProps = { placeholder: 'Enter text', type: 'text', overrideClass: '', disabled: false, restProps: '' }

//----------------------------------------------------------------------------------
//  MyInputTab — interactive demo of MyInput: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyInputTab() {
  const [draft, setDraft] = useState<InputProps>(inputDefaults)
  const [applied, setApplied] = useState<InputProps>(inputDefaults)
  const [value, setValue] = useState('')

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='type'>
            <MySelect
              options={['text', 'number', 'email', 'password']}
              value={draft.type}
              onChange={e => setDraft(d => ({ ...d, type: e.target.value }))}
              overrideClass='w-full'
            />
          </ControlRow>
          <ControlRow label='placeholder'>
            <MyInput value={draft.placeholder} onChange={e => setDraft(d => ({ ...d, placeholder: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea
              value={draft.overrideClass}
              onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))}
              overrideClass='w-full h-48'
            />
          </ControlRow>
          <ControlRow label='disabled'>
            <input type='checkbox' checked={draft.disabled} onChange={e => setDraft(d => ({ ...d, disabled: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='rest props'>
            <MyTextarea
              value={draft.restProps}
              onChange={e => setDraft(d => ({ ...d, restProps: e.target.value }))}
              overrideClass='w-full h-16'
            />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <MyInput
          type={applied.type}
          placeholder={applied.placeholder}
          disabled={applied.disabled}
          overrideClass={applied.overrideClass}
          value={value}
          onChange={e => setValue(e.target.value)}
          {...parseRestProps(applied.restProps)}
        />
      }
      returns={
        <>
          <ClassInfo constants={[{ name: 'MyInput_dftClass', value: MyInput_dftClass }]} overrideClass={applied.overrideClass} />
          <ReturnRow label='value' value={value || '(empty)'} />
          <ReturnRow label='length' value={String(value.length)} />
          {Object.entries(parseRestProps(applied.restProps)).map(([k, v]) => (
            <ReturnRow key={k} label={k} value={v} />
          ))}
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

type InputNumericProps = {
  min: string
  max: string
  decimals: string
  integerOnly: boolean
  clampOnBlur: boolean
  overrideClass: string
  errorClass: string
  disabled: boolean
}
const inputNumericDefaults: InputNumericProps = {
  min: '',
  max: '',
  decimals: '',
  integerOnly: false,
  clampOnBlur: false,
  overrideClass: '',
  errorClass: MyInputNumeric_errorDftClass,
  disabled: false,
}

//----------------------------------------------------------------------------------
//  MyInputNumericTab — interactive demo of MyInputNumeric: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyInputNumericTab() {
  const [draft, setDraft] = useState<InputNumericProps>(inputNumericDefaults)
  const [applied, setApplied] = useState<InputNumericProps>(inputNumericDefaults)
  const [value, setValue] = useState<number | ''>('')

  const minNum = applied.min === '' ? undefined : Number(applied.min)
  const maxNum = applied.max === '' ? undefined : Number(applied.max)
  const decimalsNum = applied.decimals === '' ? undefined : Number(applied.decimals)
  const isOutOfRange = value !== '' && ((minNum !== undefined && value < minNum) || (maxNum !== undefined && value > maxNum))
  const valueText = value === '' ? '(empty)' : String(value)

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='min'>
            <MyInput value={draft.min} onChange={e => setDraft(d => ({ ...d, min: e.target.value }))} overrideClass='w-full' placeholder='(none)' />
          </ControlRow>
          <ControlRow label='max'>
            <MyInput value={draft.max} onChange={e => setDraft(d => ({ ...d, max: e.target.value }))} overrideClass='w-full' placeholder='(none)' />
          </ControlRow>
          <ControlRow label='decimals'>
            <MyInput value={draft.decimals} onChange={e => setDraft(d => ({ ...d, decimals: e.target.value }))} overrideClass='w-full' placeholder='(unlimited)' />
          </ControlRow>
          <ControlRow label='integerOnly'>
            <input type='checkbox' checked={draft.integerOnly} onChange={e => setDraft(d => ({ ...d, integerOnly: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='clampOnBlur'>
            <input type='checkbox' checked={draft.clampOnBlur} onChange={e => setDraft(d => ({ ...d, clampOnBlur: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea
              value={draft.overrideClass}
              onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))}
              overrideClass='w-full h-48'
            />
          </ControlRow>
          <ControlRow label='errorClass'>
            <MyTextarea
              value={draft.errorClass}
              onChange={e => setDraft(d => ({ ...d, errorClass: e.target.value }))}
              overrideClass='w-full h-16'
            />
          </ControlRow>
          <ControlRow label='disabled'>
            <input type='checkbox' checked={draft.disabled} onChange={e => setDraft(d => ({ ...d, disabled: e.target.checked }))} />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <MyInputNumeric
          min={minNum}
          max={maxNum}
          decimals={decimalsNum}
          integerOnly={applied.integerOnly}
          clampOnBlur={applied.clampOnBlur}
          disabled={applied.disabled}
          overrideClass={applied.overrideClass}
          errorClass={applied.errorClass || undefined}
          value={value}
          onChange={v => setValue(v ?? '')}
        />
      }
      returns={
        <>
          <ClassInfo constants={[{ name: 'MyInputNumeric_dftClass', value: MyInputNumeric_dftClass }]} overrideClass={applied.overrideClass} />
          <ReturnRow label='value' value={valueText} />
          <ReturnRow label='isOutOfRange' value={String(isOutOfRange)} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

type TextareaProps = { placeholder: string; overrideClass: string; disabled: boolean; restProps: string }
const textareaDefaults: TextareaProps = { placeholder: 'Enter text', overrideClass: '', disabled: false, restProps: '' }

//----------------------------------------------------------------------------------
//  MyTextareaTab — interactive demo of MyTextarea: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyTextareaTab() {
  const [draft, setDraft] = useState<TextareaProps>(textareaDefaults)
  const [applied, setApplied] = useState<TextareaProps>(textareaDefaults)
  const [value, setValue] = useState('')

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='placeholder'>
            <MyInput value={draft.placeholder} onChange={e => setDraft(d => ({ ...d, placeholder: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea
              value={draft.overrideClass}
              onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))}
              overrideClass='w-full h-48'
            />
          </ControlRow>
          <ControlRow label='disabled'>
            <input type='checkbox' checked={draft.disabled} onChange={e => setDraft(d => ({ ...d, disabled: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='rest props'>
            <MyTextarea
              value={draft.restProps}
              onChange={e => setDraft(d => ({ ...d, restProps: e.target.value }))}
              overrideClass='w-full h-16'
            />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <MyTextarea
          placeholder={applied.placeholder}
          disabled={applied.disabled}
          overrideClass={applied.overrideClass}
          value={value}
          onChange={e => setValue(e.target.value)}
          {...parseRestProps(applied.restProps)}
        />
      }
      returns={
        <>
          <ClassInfo constants={[{ name: 'MyTextarea_dftClass', value: MyTextarea_dftClass }]} overrideClass={applied.overrideClass} />
          <ReturnRow label='value' value={value || '(empty)'} />
          <ReturnRow label='characters' value={String(value.length)} />
          <ReturnRow label='lines' value={String(value.split('\n').length)} />
          {Object.entries(parseRestProps(applied.restProps)).map(([k, v]) => (
            <ReturnRow key={k} label={k} value={v} />
          ))}
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

type BoxProps = {
  title: string
  content: string
  className: string
  titleClass: string
  toggleButtonClass: string
  chevronClass: string
  collapsible: boolean
  defaultOpen: boolean
  storageKey: string
}
const boxDefaults: BoxProps = {
  title: 'Box Title',
  content: 'Box content',
  className: '',
  titleClass: MyBox_titleDftClass,
  toggleButtonClass: MyBox_toggleButtonDftClass,
  chevronClass: MyBox_chevronDftClass,
  collapsible: false,
  defaultOpen: true,
  storageKey: '',
}

//----------------------------------------------------------------------------------
//  MyBoxTab — interactive demo of MyBox: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyBoxTab() {
  const [draft, setDraft] = useState<BoxProps>(boxDefaults)
  const [applied, setApplied] = useState<BoxProps>(boxDefaults)

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='title'>
            <MyInput value={draft.title} onChange={e => setDraft(d => ({ ...d, title: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='content'>
            <MyInput value={draft.content} onChange={e => setDraft(d => ({ ...d, content: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='className (override)'>
            <MyTextarea
              value={draft.className}
              onChange={e => setDraft(d => ({ ...d, className: e.target.value }))}
              overrideClass='w-full h-48'
            />
          </ControlRow>
          <ControlRow label='titleClass'>
            <MyTextarea
              value={draft.titleClass}
              onChange={e => setDraft(d => ({ ...d, titleClass: e.target.value }))}
              overrideClass='w-full h-16'
            />
          </ControlRow>
          <ControlRow label='toggleButtonClass'>
            <MyTextarea
              value={draft.toggleButtonClass}
              onChange={e => setDraft(d => ({ ...d, toggleButtonClass: e.target.value }))}
              overrideClass='w-full h-16'
            />
          </ControlRow>
          <ControlRow label='chevronClass'>
            <MyTextarea
              value={draft.chevronClass}
              onChange={e => setDraft(d => ({ ...d, chevronClass: e.target.value }))}
              overrideClass='w-full h-16'
            />
          </ControlRow>
          <ControlRow label='collapsible'>
            <input type='checkbox' checked={draft.collapsible} onChange={e => setDraft(d => ({ ...d, collapsible: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='defaultOpen'>
            <input type='checkbox' checked={draft.defaultOpen} onChange={e => setDraft(d => ({ ...d, defaultOpen: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='storageKey'>
            <MyInput
              value={draft.storageKey}
              onChange={e => setDraft(d => ({ ...d, storageKey: e.target.value }))}
              placeholder='e.g. rs7_shr_demo_mybox_open'
              overrideClass='w-full'
            />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <MyBox
          key={`${applied.collapsible}-${applied.defaultOpen}-${applied.storageKey}`}
          title={applied.title}
          className={applied.className}
          titleClass={applied.titleClass || undefined}
          toggleButtonClass={applied.toggleButtonClass || undefined}
          chevronClass={applied.chevronClass || undefined}
          collapsible={applied.collapsible}
          defaultOpen={applied.defaultOpen}
          storageKey={applied.storageKey || undefined}
        >
          <p className='text-xs'>{applied.content}</p>
        </MyBox>
      }
      returns={
        <>
          <ClassInfo constants={[{ name: 'MyBox_dftClass', value: MyBox_dftClass }]} overrideClass={applied.className} />
          <ReturnRow label='title' value={applied.title || '(none)'} />
          <ReturnRow label='titleClass' value={applied.titleClass} />
          <ReturnRow label='toggleButtonClass' value={applied.toggleButtonClass} />
          <ReturnRow label='chevronClass' value={applied.chevronClass} />
          <ReturnRow label='collapsible' value={String(applied.collapsible)} />
          <ReturnRow label='defaultOpen' value={String(applied.defaultOpen)} />
          <ReturnRow label='storageKey' value={applied.storageKey || '(none)'} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

type CheckBoxControlProps = {
  label: string
  searchEnabled: boolean
  showSelectedCount: boolean
  showResortButton: boolean
  maxSelections: string
  minSelections: string
  sortBy: 'value' | 'label'
  defaultClass_Label: string
  defaultClass_Search: string
  defaultClass_Container: string
  defaultClass_CheckboxItem: string
  defaultClass_Checkbox: string
  overrideClass_Label: string
  overrideClass_Search: string
  overrideClass_Container: string
  overrideClass_CheckboxItem: string
  overrideClass_Checkbox: string
  overrideClass: string
  resortRowClass: string
  resortButtonClass: string
}
const checkboxDefaults: CheckBoxControlProps = {
  label: 'Select items',
  searchEnabled: true,
  showSelectedCount: true,
  showResortButton: true,
  maxSelections: '',
  minSelections: '',
  sortBy: 'label',
  defaultClass_Label: MyCheckbox_labelDftClass,
  defaultClass_Search: MyCheckbox_searchDftClass,
  defaultClass_Container: MyCheckbox_containerDftClass,
  defaultClass_CheckboxItem: MyCheckbox_itemDftClass,
  defaultClass_Checkbox: MyCheckbox_checkboxDftClass,
  overrideClass_Label: '',
  overrideClass_Search: '',
  overrideClass_Container: '',
  overrideClass_CheckboxItem: '',
  overrideClass_Checkbox: '',
  overrideClass: '',
  resortRowClass: MyCheckbox_resortRowClass,
  resortButtonClass: MyCheckbox_resortButtonClass,
}

//----------------------------------------------------------------------------------
//  MyCheckBoxTab — interactive demo of MyCheckBox: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyCheckBoxTab() {
  const [draft, setDraft] = useState<CheckBoxControlProps>(checkboxDefaults)
  const [applied, setApplied] = useState<CheckBoxControlProps>(checkboxDefaults)
  const [selected, setSelected] = useState<Array<string | number>>([])
  const [errorMessage, setErrorMessage] = useState('')

  const sortByLabelChecked = draft.sortBy === 'label'
  const sortByValueChecked = draft.sortBy === 'value'
  const maxSelectionsNum = applied.maxSelections !== '' ? Number(applied.maxSelections) : undefined
  const minSelectionsNum = applied.minSelections !== '' ? Number(applied.minSelections) : undefined
  const selectedText = selected.length > 0 ? selected.join(', ') : '(none)'

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='label'>
            <MyInput value={draft.label} onChange={e => setDraft(d => ({ ...d, label: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='maxSelections'>
            <MyInput
              type='number'
              value={draft.maxSelections}
              onChange={e => setDraft(d => ({ ...d, maxSelections: e.target.value }))}
              overrideClass='w-20'
            />
          </ControlRow>
          <ControlRow label='minSelections'>
            <MyInput
              type='number'
              value={draft.minSelections}
              onChange={e => setDraft(d => ({ ...d, minSelections: e.target.value }))}
              overrideClass='w-20'
            />
          </ControlRow>
          <ControlRow label='searchEnabled'>
            <input type='checkbox' checked={draft.searchEnabled} onChange={e => setDraft(d => ({ ...d, searchEnabled: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='showSelectedCount'>
            <input type='checkbox' checked={draft.showSelectedCount} onChange={e => setDraft(d => ({ ...d, showSelectedCount: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='showResortButton'>
            <input type='checkbox' checked={draft.showResortButton} onChange={e => setDraft(d => ({ ...d, showResortButton: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='sortBy'>
            <label className='mr-3 text-xs'>
              <input type='radio' name='checkbox-sortBy' checked={sortByLabelChecked} onChange={() => setDraft(d => ({ ...d, sortBy: 'label' }))} /> label
            </label>
            <label className='text-xs'>
              <input type='radio' name='checkbox-sortBy' checked={sortByValueChecked} onChange={() => setDraft(d => ({ ...d, sortBy: 'value' }))} /> value
            </label>
          </ControlRow>
          <ControlRow label='defaultClass_Label'>
            <MyTextarea value={draft.defaultClass_Label} onChange={e => setDraft(d => ({ ...d, defaultClass_Label: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='defaultClass_Search'>
            <MyTextarea value={draft.defaultClass_Search} onChange={e => setDraft(d => ({ ...d, defaultClass_Search: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='defaultClass_Container'>
            <MyTextarea value={draft.defaultClass_Container} onChange={e => setDraft(d => ({ ...d, defaultClass_Container: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='defaultClass_CheckboxItem'>
            <MyTextarea value={draft.defaultClass_CheckboxItem} onChange={e => setDraft(d => ({ ...d, defaultClass_CheckboxItem: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='defaultClass_Checkbox'>
            <MyTextarea value={draft.defaultClass_Checkbox} onChange={e => setDraft(d => ({ ...d, defaultClass_Checkbox: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='overrideClass_Label'>
            <MyTextarea value={draft.overrideClass_Label} onChange={e => setDraft(d => ({ ...d, overrideClass_Label: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='overrideClass_Search'>
            <MyTextarea value={draft.overrideClass_Search} onChange={e => setDraft(d => ({ ...d, overrideClass_Search: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='overrideClass_Container'>
            <MyTextarea value={draft.overrideClass_Container} onChange={e => setDraft(d => ({ ...d, overrideClass_Container: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='overrideClass_CheckboxItem'>
            <MyTextarea value={draft.overrideClass_CheckboxItem} onChange={e => setDraft(d => ({ ...d, overrideClass_CheckboxItem: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='overrideClass_Checkbox'>
            <MyTextarea value={draft.overrideClass_Checkbox} onChange={e => setDraft(d => ({ ...d, overrideClass_Checkbox: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea value={draft.overrideClass} onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='resortRowClass'>
            <MyTextarea value={draft.resortRowClass} onChange={e => setDraft(d => ({ ...d, resortRowClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='resortButtonClass'>
            <MyTextarea value={draft.resortButtonClass} onChange={e => setDraft(d => ({ ...d, resortButtonClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <MyCheckBox
          overrideClass={applied.overrideClass || undefined}
          resortRowClass={applied.resortRowClass || undefined}
          resortButtonClass={applied.resortButtonClass || undefined}
          options={checkboxOptions}
          selectedOptions={selected}
          setSelectedOptions={setSelected}
          name='fruits'
          label={applied.label}
          searchEnabled={applied.searchEnabled}
          showSelectedCount={applied.showSelectedCount}
          showResortButton={applied.showResortButton}
          maxSelections={maxSelectionsNum}
          minSelections={minSelectionsNum}
          sortBy={applied.sortBy}
          defaultClass_Label={applied.defaultClass_Label}
          defaultClass_Search={applied.defaultClass_Search}
          defaultClass_Container={applied.defaultClass_Container}
          defaultClass_CheckboxItem={applied.defaultClass_CheckboxItem}
          defaultClass_Checkbox={applied.defaultClass_Checkbox}
          overrideClass_Label={applied.overrideClass_Label}
          overrideClass_Search={applied.overrideClass_Search}
          overrideClass_Container={applied.overrideClass_Container}
          overrideClass_CheckboxItem={applied.overrideClass_CheckboxItem}
          overrideClass_Checkbox={applied.overrideClass_Checkbox}
          onError={setErrorMessage}
        />
      }
      returns={
        <>
          <ReturnRow label='count' value={String(selected.length)} />
          <ReturnRow label='selected' value={selectedText} />
          <ReturnRow label='error' value={errorMessage || '(none)'} />
          <ReturnRow label='labelClassName' value={myMergeClasses(applied.defaultClass_Label, applied.overrideClass_Label)} />
          <ReturnRow label='searchClassName' value={myMergeClasses(applied.defaultClass_Search, applied.overrideClass_Search)} />
          <ReturnRow label='containerClassName' value={myMergeClasses(myMergeClasses(applied.defaultClass_Container, applied.overrideClass), applied.overrideClass_Container)} />
          <ReturnRow label='checkboxItemClassName' value={myMergeClasses(applied.defaultClass_CheckboxItem, applied.overrideClass_CheckboxItem)} />
          <ReturnRow label='checkboxClassName' value={myMergeClasses(applied.defaultClass_Checkbox, applied.overrideClass_Checkbox)} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
    setSelected([])
  }
}

type PaginationControlProps = {
  totalPages: string
  overrideClass: string
  numbersContainerClass: string
  ellipsisClass: string
  numberClass: string
  numberActiveClass: string
  numberInactiveClass: string
  arrowClass: string
  arrowDisabledClass: string
  arrowEnabledClass: string
  arrowIconClass: string
}
const paginationDefaults: PaginationControlProps = {
  totalPages: '10',
  overrideClass: '',
  numbersContainerClass: MyPagination_numbersContainerClass,
  ellipsisClass: MyPagination_ellipsisClass,
  numberClass: MyPagination_numberClass,
  numberActiveClass: MyPagination_numberActiveClass,
  numberInactiveClass: MyPagination_numberInactiveClass,
  arrowClass: MyPagination_arrowClass,
  arrowDisabledClass: MyPagination_arrowDisabledClass,
  arrowEnabledClass: MyPagination_arrowEnabledClass,
  arrowIconClass: MyPagination_arrowIconClass,
}

//----------------------------------------------------------------------------------
//  MyPaginationTab — interactive demo of MyPagination: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyPaginationTab() {
  const [draft, setDraft] = useState<PaginationControlProps>(paginationDefaults)
  const [applied, setApplied] = useState<PaginationControlProps>(paginationDefaults)
  const [currentPage, setCurrentPage] = useState(1)

  const totalPagesNum = applied.totalPages !== '' ? Number(applied.totalPages) : 1

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='totalPages'>
            <MyInput
              type='number'
              value={draft.totalPages}
              onChange={e => setDraft(d => ({ ...d, totalPages: e.target.value }))}
              overrideClass='w-20'
            />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea value={draft.overrideClass} onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))} overrideClass='w-full h-48' />
          </ControlRow>
          <ControlRow label='numbersContainerClass'>
            <MyTextarea value={draft.numbersContainerClass} onChange={e => setDraft(d => ({ ...d, numbersContainerClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='ellipsisClass'>
            <MyTextarea value={draft.ellipsisClass} onChange={e => setDraft(d => ({ ...d, ellipsisClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='numberClass'>
            <MyTextarea value={draft.numberClass} onChange={e => setDraft(d => ({ ...d, numberClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='numberActiveClass'>
            <MyTextarea value={draft.numberActiveClass} onChange={e => setDraft(d => ({ ...d, numberActiveClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='numberInactiveClass'>
            <MyTextarea value={draft.numberInactiveClass} onChange={e => setDraft(d => ({ ...d, numberInactiveClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='arrowClass'>
            <MyTextarea value={draft.arrowClass} onChange={e => setDraft(d => ({ ...d, arrowClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='arrowDisabledClass'>
            <MyTextarea value={draft.arrowDisabledClass} onChange={e => setDraft(d => ({ ...d, arrowDisabledClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='arrowEnabledClass'>
            <MyTextarea value={draft.arrowEnabledClass} onChange={e => setDraft(d => ({ ...d, arrowEnabledClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='arrowIconClass'>
            <MyTextarea value={draft.arrowIconClass} onChange={e => setDraft(d => ({ ...d, arrowIconClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <MyPagination
          totalPages={totalPagesNum}
          statecurrentPage={currentPage}
          setStateCurrentPage={setCurrentPage}
          overrideClass={applied.overrideClass}
          numbersContainerClass={applied.numbersContainerClass || undefined}
          ellipsisClass={applied.ellipsisClass || undefined}
          numberClass={applied.numberClass || undefined}
          numberActiveClass={applied.numberActiveClass || undefined}
          numberInactiveClass={applied.numberInactiveClass || undefined}
          arrowClass={applied.arrowClass || undefined}
          arrowDisabledClass={applied.arrowDisabledClass || undefined}
          arrowEnabledClass={applied.arrowEnabledClass || undefined}
          arrowIconClass={applied.arrowIconClass || undefined}
        />
      }
      returns={
        <>
          <ClassInfo constants={[{ name: 'MyPagination_dftClass', value: MyPagination_dftClass }]} overrideClass={applied.overrideClass} />
          <ReturnRow label='currentPage' value={String(currentPage)} />
          <ReturnRow label='totalPages' value={applied.totalPages || '1'} />
          <ReturnRow label='numbersContainerClass' value={applied.numbersContainerClass} />
          <ReturnRow label='ellipsisClass' value={applied.ellipsisClass} />
          <ReturnRow label='numberClass' value={applied.numberClass} />
          <ReturnRow label='numberActiveClass' value={applied.numberActiveClass} />
          <ReturnRow label='numberInactiveClass' value={applied.numberInactiveClass} />
          <ReturnRow label='arrowClass' value={applied.arrowClass} />
          <ReturnRow label='arrowDisabledClass' value={applied.arrowDisabledClass} />
          <ReturnRow label='arrowEnabledClass' value={applied.arrowEnabledClass} />
          <ReturnRow label='arrowIconClass' value={applied.arrowIconClass} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
    setCurrentPage(1)
  }
}

type DialogControlProps = {
  title: string
  subTitle: string
  line1: string
  line2: string
  line3: string
  line4: string
  line5: string
  line6: string
  iconContainerClass: string
  iconClass: string
  titleClass: string
  subTitleClass: string
  lineClass: string
  noButtonClass: string
  yesButtonClass: string
  overrideClass: string
  contentClass: string
  buttonRowClass: string
}
const dialogDefaults: DialogControlProps = {
  title: 'Confirm Action',
  subTitle: 'This cannot be undone',
  line1: '',
  line2: '',
  line3: '',
  line4: '',
  line5: '',
  line6: '',
  iconContainerClass: 'bg-red-100 text-red-600 rounded-full p-4 inline-block',
  iconClass: MyConfirmDialog_iconDftClass,
  titleClass: 'text-lg font-semibold mt-2',
  subTitleClass: 'text-sm text-red-600',
  lineClass: 'text-sm text-green-600',
  noButtonClass: 'bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none',
  yesButtonClass: 'bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 focus:outline-none',
  overrideClass: '',
  contentClass: MyConfirmDialog_contentClass,
  buttonRowClass: MyConfirmDialog_buttonRowClass,
}

//----------------------------------------------------------------------------------
//  MyConfirmDialogTab — interactive demo of MyConfirmDialog: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyConfirmDialogTab() {
  const [draft, setDraft] = useState<DialogControlProps>(dialogDefaults)
  const [applied, setApplied] = useState<DialogControlProps>(dialogDefaults)
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogInt>({ ...dialogDefaults, isOpen: false, onConfirm: () => {} })
  const [lastAction, setLastAction] = useState('—')
  const prevOpenRef = useRef(false)

  //
  //  Detect cancel: dialog closed without onConfirm firing
  //
  useEffect(() => {
    if (prevOpenRef.current && !confirmDialog.isOpen) {
      setLastAction(prev => {
        const result = prev === 'opened' ? 'cancelled at ' + new Date().toLocaleTimeString() : prev
        return result
      })
    }
    prevOpenRef.current = confirmDialog.isOpen
  }, [confirmDialog.isOpen])

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='title'>
            <MyInput value={draft.title} onChange={e => setDraft(d => ({ ...d, title: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='subTitle'>
            <MyInput value={draft.subTitle} onChange={e => setDraft(d => ({ ...d, subTitle: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='line1'>
            <MyInput value={draft.line1} onChange={e => setDraft(d => ({ ...d, line1: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='line2'>
            <MyInput value={draft.line2} onChange={e => setDraft(d => ({ ...d, line2: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='line3'>
            <MyInput value={draft.line3} onChange={e => setDraft(d => ({ ...d, line3: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='line4'>
            <MyInput value={draft.line4} onChange={e => setDraft(d => ({ ...d, line4: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='line5'>
            <MyInput value={draft.line5} onChange={e => setDraft(d => ({ ...d, line5: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='line6'>
            <MyInput value={draft.line6} onChange={e => setDraft(d => ({ ...d, line6: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='iconContainerClass'>
            <MyTextarea value={draft.iconContainerClass} onChange={e => setDraft(d => ({ ...d, iconContainerClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='iconClass'>
            <MyTextarea value={draft.iconClass} onChange={e => setDraft(d => ({ ...d, iconClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='titleClass'>
            <MyInput value={draft.titleClass} onChange={e => setDraft(d => ({ ...d, titleClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='subTitleClass'>
            <MyInput value={draft.subTitleClass} onChange={e => setDraft(d => ({ ...d, subTitleClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='lineClass'>
            <MyInput value={draft.lineClass} onChange={e => setDraft(d => ({ ...d, lineClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='noButtonClass'>
            <MyTextarea value={draft.noButtonClass} onChange={e => setDraft(d => ({ ...d, noButtonClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='yesButtonClass'>
            <MyTextarea value={draft.yesButtonClass} onChange={e => setDraft(d => ({ ...d, yesButtonClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea value={draft.overrideClass} onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='contentClass'>
            <MyTextarea value={draft.contentClass} onChange={e => setDraft(d => ({ ...d, contentClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='buttonRowClass'>
            <MyTextarea value={draft.buttonRowClass} onChange={e => setDraft(d => ({ ...d, buttonRowClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <div className='flex flex-col gap-2'>
          <MyButton onClick={openDialog}>Open Dialog</MyButton>
          <MyConfirmDialog
            overrideClass={applied.overrideClass || undefined}
            contentClass={applied.contentClass || undefined}
            buttonRowClass={applied.buttonRowClass || undefined}
            confirmDialog={confirmDialog}
            setConfirmDialog={setConfirmDialog}
            iconContainerClass={applied.iconContainerClass}
            iconClass={applied.iconClass}
            titleClass={applied.titleClass}
            subTitleClass={applied.subTitleClass}
            lineClass={applied.lineClass}
            noButtonClass={applied.noButtonClass}
            yesButtonClass={applied.yesButtonClass}
          />
        </div>
      }
      returns={
        <>
          <ReturnRow label='isOpen' value={String(confirmDialog.isOpen)} />
          <ReturnRow label='last action' value={lastAction} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }

  //----------------------------------------------------------------------------------------------
  //  openDialog — opens the demo confirm dialog using the current applied props
  //----------------------------------------------------------------------------------------------
  function openDialog() {
    setLastAction('opened')
    setConfirmDialog({
      isOpen: true,
      title: applied.title,
      subTitle: applied.subTitle,
      line1: applied.line1 || undefined,
      line2: applied.line2 || undefined,
      line3: applied.line3 || undefined,
      line4: applied.line4 || undefined,
      line5: applied.line5 || undefined,
      line6: applied.line6 || undefined,
      onConfirm: () => {
        setLastAction('confirmed at ' + new Date().toLocaleTimeString())
        setConfirmDialog(d => ({ ...d, isOpen: false }))
      },
    })
  }
}

type LinkControlProps = { label: string; pathname: string; query: string; overrideClass: string; caller: string; restProps: string }
const linkDefaults: LinkControlProps = {
  label: 'Go to page',
  pathname: '/owner',
  query: '',
  overrideClass: '',
  caller: '',
  restProps: 'aria-disabled="true"',
}

//----------------------------------------------------------------------------------
//  MyLinkTab — interactive demo of MyLink: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyLinkTab() {
  const [draft, setDraft] = useState<LinkControlProps>(linkDefaults)
  const [applied, setApplied] = useState<LinkControlProps>(linkDefaults)
  const query = applied.query !== '' ? Object.fromEntries(new URLSearchParams(applied.query)) : undefined

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='label (children)'>
            <MyInput value={draft.label} onChange={e => setDraft(d => ({ ...d, label: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='pathname'>
            <MyInput value={draft.pathname} onChange={e => setDraft(d => ({ ...d, pathname: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='query (e.g. page=2&sort=name)'>
            <MyInput value={draft.query} onChange={e => setDraft(d => ({ ...d, query: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea value={draft.overrideClass} onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))} overrideClass='w-full h-48' />
          </ControlRow>
          <ControlRow label='caller'>
            <MyInput value={draft.caller} onChange={e => setDraft(d => ({ ...d, caller: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='rest props'>
            <MyTextarea
              value={draft.restProps}
              onChange={e => setDraft(d => ({ ...d, restProps: e.target.value }))}
              overrideClass='w-full h-16'
            />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <MyLink
          href={{ reference: 'test', pathname: applied.pathname || '#', query }}
          overrideClass={applied.overrideClass}
          caller={applied.caller}
          {...parseRestProps(applied.restProps)}
        >
          {applied.label || ' '}
        </MyLink>
      }
      returns={
        <>
          <ClassInfo constants={[{ name: 'MyLink_dftClass', value: MyLink_dftClass }]} overrideClass={applied.overrideClass} />
          <ReturnRow label='query' value={query ? JSON.stringify(query) : '(none)'} />
          <ReturnRow label='caller' value={applied.caller || '(none)'} />
          {Object.entries(parseRestProps(applied.restProps)).map(([k, v]) => (
            <ReturnRow key={k} label={k} value={v} />
          ))}
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

type SelectControlProps = {
  label: string
  optionsMode: 'flat' | 'labelValue' | 'children'
  options: string
  labelValueOptions: string
  overrideClass: string
  labelClass: string
  containerClass: string
  searchEnabled: boolean
  includeBlank: boolean
  searchClass: string
  disabled: boolean
  controlClass: string
}
const selectDefaults: SelectControlProps = {
  label: 'Pick one',
  optionsMode: 'flat',
  options: 'Apple,Banana,Cherry',
  labelValueOptions: 'United States,US\nUnited Kingdom,UK\nFrance,FR',
  overrideClass: '',
  labelClass: 'font-bold text-xs whitespace-nowrap',
  containerClass: 'flex items-center gap-2',
  searchEnabled: false,
  includeBlank: false,
  searchClass: '',
  disabled: false,
  controlClass: MySelect_controlClass,
}

//----------------------------------------------------------------------------------
//  MySelectTab — interactive demo of MySelect: props, live preview, and returns
//----------------------------------------------------------------------------------
function MySelectTab() {
  const [draft, setDraft] = useState<SelectControlProps>(selectDefaults)
  const [applied, setApplied] = useState<SelectControlProps>(selectDefaults)
  const [selected, setSelected] = useState('')
  const [simulatingDelayedLoad, setSimulatingDelayedLoad] = useState(false)

  const parsedOptions: MySelectOption[] =
    applied.optionsMode === 'labelValue'
      ? parseLabelValueOptions(applied.labelValueOptions)
      : applied.options.split(',').map(o => o.trim()).filter(Boolean)
  const optionsModeFlatChecked = draft.optionsMode === 'flat'
  const optionsModeLabelValueChecked = draft.optionsMode === 'labelValue'
  const optionsModeChildrenChecked = draft.optionsMode === 'children'
  const isChildrenMode = applied.optionsMode === 'children'
  const demoOptions = simulatingDelayedLoad || isChildrenMode ? [] : parsedOptions
  const delayedLoadStatus = simulatingDelayedLoad
    ? 'options withheld — selected should NOT clear'
    : '(idle — click the demo button, with searchEnabled on)'

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='label'>
            <MyInput value={draft.label} onChange={e => setDraft(d => ({ ...d, label: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='optionsMode'>
            <div className='flex items-center gap-3'>
              <label className='flex items-center gap-1 text-xs'>
                <input
                  type='radio'
                  name='optionsMode'
                  checked={optionsModeFlatChecked}
                  onChange={() => setDraft(d => ({ ...d, optionsMode: 'flat' }))}
                />
                flat
              </label>
              <label className='flex items-center gap-1 text-xs'>
                <input
                  type='radio'
                  name='optionsMode'
                  checked={optionsModeLabelValueChecked}
                  onChange={() => setDraft(d => ({ ...d, optionsMode: 'labelValue' }))}
                />
                labelValue
              </label>
              <label className='flex items-center gap-1 text-xs'>
                <input
                  type='radio'
                  name='optionsMode'
                  checked={optionsModeChildrenChecked}
                  onChange={() => setDraft(d => ({ ...d, optionsMode: 'children' }))}
                />
                children (two groups)
              </label>
            </div>
          </ControlRow>
          <ControlRow label='options (comma-sep)'>
            <MyInput value={draft.options} onChange={e => setDraft(d => ({ ...d, options: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='labelValue options (Label,Value per line)'>
            <MyTextarea value={draft.labelValueOptions} onChange={e => setDraft(d => ({ ...d, labelValueOptions: e.target.value }))} overrideClass='w-full h-24' />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea value={draft.overrideClass} onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))} overrideClass='w-full h-48' />
          </ControlRow>
          <ControlRow label='labelClass'>
            <MyInput value={draft.labelClass} onChange={e => setDraft(d => ({ ...d, labelClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='containerClass'>
            <MyInput value={draft.containerClass} onChange={e => setDraft(d => ({ ...d, containerClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='searchEnabled'>
            <input type='checkbox' checked={draft.searchEnabled} onChange={e => setDraft(d => ({ ...d, searchEnabled: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='includeBlank'>
            <input type='checkbox' checked={draft.includeBlank} onChange={e => setDraft(d => ({ ...d, includeBlank: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='searchClass'>
            <MyTextarea value={draft.searchClass} onChange={e => setDraft(d => ({ ...d, searchClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='disabled'>
            <MyToggle inputName='demo-select-disabled' inputValue={draft.disabled} onChange={e => setDraft(d => ({ ...d, disabled: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='controlClass'>
            <MyTextarea value={draft.controlClass} onChange={e => setDraft(d => ({ ...d, controlClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <div className='mt-3 flex items-center gap-2'>
            <MyButton type='submit'>Apply</MyButton>
            <MyButton type='button' onClick={simulateDelayedLoad}>
              Simulate delayed load (pre-selected value)
            </MyButton>
          </div>
        </form>
      }
      preview={
        <MySelect
          controlClass={applied.controlClass || undefined}
          label={applied.label}
          disabled={applied.disabled}
          options={demoOptions}
          overrideClass={applied.overrideClass}
          labelClass={applied.labelClass || undefined}
          containerClass={applied.containerClass || undefined}
          searchEnabled={applied.searchEnabled}
          includeBlank={applied.includeBlank}
          searchClass={applied.searchClass || undefined}
          value={selected}
          onChange={e => setSelected(e.target.value)}
        >
          {isChildrenMode && (
            <>
              <optgroup label='Fruit'>
                <option value='apple'>Apple</option>
                <option value='banana'>Banana</option>
              </optgroup>
              <optgroup label='Vegetables'>
                <option value='carrot'>Carrot</option>
                <option value='leek'>Leek</option>
              </optgroup>
            </>
          )}
        </MySelect>
      }
      returns={
        <>
          <ClassInfo constants={[{ name: 'MySelect_dftClass', value: MySelect_dftClass }]} overrideClass={applied.overrideClass} />
          <ReturnRow label='selected' value={selected || '(none)'} />
          <ReturnRow label='searchClassName' value={myMergeClasses(MyInput_dftClass, applied.searchClass || MySelect_searchDftClass)} />
          <ReturnRow
            label='delayed-load demo'
            value={delayedLoadStatus}
          />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
    setSelected('')
  }

  //----------------------------------------------------------------------------------------------
  //  simulateDelayedLoad — reproduces the searchEnabled auto-select race: pre-selects a real
  //  option, then withholds `options` for a moment (as if an async fetch hadn't resolved yet),
  //  restoring it after a delay. Demonstrates that `selected` survives the gap instead of being
  //  silently cleared while the option list is momentarily empty.
  //----------------------------------------------------------------------------------------------
  function simulateDelayedLoad() {
    const demoDelayMs = 1200
    const firstOption = parsedOptions[0]
    if (!firstOption) return
    setSelected(typeof firstOption === 'string' ? firstOption : firstOption.value)
    setSimulatingDelayedLoad(true)
    setTimeout(() => setSimulatingDelayedLoad(false), demoDelayMs)
  }
}

type SelectTableControlProps = {
  label: string
  table: string
  optionLabel: string
  optionValue: string
  name: string
  overrideClass_Dropdown: string
  includeBlank: boolean
  searchEnabled: boolean
  whereColumn1: string
  whereValue1: string
  whereColumn2: string
  whereValue2: string
  orderBy: string
  defaultClass_Label: string
  defaultClass_Search: string
  overrideClass_Label: string
  overrideClass_Search: string
  overrideClass: string
}
const selectTableDefaults: SelectTableControlProps = {
  label: 'Function name',
  table: 'xlg_logging',
  optionLabel: 'lg_functionname',
  optionValue: 'lg_functionname',
  name: 'lg_functionname',
  overrideClass_Dropdown: 'w-72',
  includeBlank: true,
  searchEnabled: true,
  whereColumn1: '',
  whereValue1: '',
  whereColumn2: '',
  whereValue2: '',
  orderBy: '',
  defaultClass_Label: MyDropdown_labelDftClass,
  defaultClass_Search: MyDropdown_searchDftClass,
  overrideClass_Label: '',
  overrideClass_Search: '',
  overrideClass: '',
}

//----------------------------------------------------------------------------------
//  MySelectTableTab — interactive demo of MySelectTable: props, live preview, and returns
//----------------------------------------------------------------------------------
function MySelectTableTab() {
  const [draft, setDraft] = useState<SelectTableControlProps>(selectTableDefaults)
  const [applied, setApplied] = useState<SelectTableControlProps>(selectTableDefaults)
  const [selectedOption, setSelectedOption] = useState<string | number>('')
  const [demoRunId, setDemoRunId] = useState(0)

  const whereColumnValuePairs = useMemo(() => {
    const pairs = [
      { column: applied.whereColumn1, value: applied.whereValue1 },
      { column: applied.whereColumn2, value: applied.whereValue2 }
    ].filter(pair => pair.column && pair.value)
    return pairs.length > 0 ? pairs : undefined
  }, [applied.whereColumn1, applied.whereValue1, applied.whereColumn2, applied.whereValue2])

  const selectedOptionText = selectedOption !== '' ? String(selectedOption) : '(none)'
  const selectedOptionType = selectedOption !== '' ? typeof selectedOption : '—'

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='label'>
            <MyInput value={draft.label} onChange={e => setDraft(d => ({ ...d, label: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='table'>
            <MyInput value={draft.table} onChange={e => setDraft(d => ({ ...d, table: e.target.value }))} overrideClass='w-full' placeholder='e.g. xlg_logging' />
          </ControlRow>
          <ControlRow label='optionLabel'>
            <MyInput value={draft.optionLabel} onChange={e => setDraft(d => ({ ...d, optionLabel: e.target.value }))} overrideClass='w-full' placeholder='e.g. lg_functionname' />
          </ControlRow>
          <ControlRow label='optionValue'>
            <MyInput value={draft.optionValue} onChange={e => setDraft(d => ({ ...d, optionValue: e.target.value }))} overrideClass='w-full' placeholder='e.g. lg_functionname' />
          </ControlRow>
          <ControlRow label='name'>
            <MyInput value={draft.name} onChange={e => setDraft(d => ({ ...d, name: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='overrideClass_Dropdown'>
            <MyTextarea
              value={draft.overrideClass_Dropdown}
              onChange={e => setDraft(d => ({ ...d, overrideClass_Dropdown: e.target.value }))}
              overrideClass='w-full h-48'
            />
          </ControlRow>
          <ControlRow label='includeBlank'>
            <input type='checkbox' checked={draft.includeBlank} onChange={e => setDraft(d => ({ ...d, includeBlank: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='searchEnabled'>
            <input type='checkbox' checked={draft.searchEnabled} onChange={e => setDraft(d => ({ ...d, searchEnabled: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='whereColumn 1'>
            <MyInput value={draft.whereColumn1} onChange={e => setDraft(d => ({ ...d, whereColumn1: e.target.value }))} overrideClass='w-full' placeholder='e.g. lg_severity' />
          </ControlRow>
          <ControlRow label='whereValue 1'>
            <MyInput value={draft.whereValue1} onChange={e => setDraft(d => ({ ...d, whereValue1: e.target.value }))} overrideClass='w-full' placeholder='e.g. E' />
          </ControlRow>
          <ControlRow label='whereColumn 2'>
            <MyInput value={draft.whereColumn2} onChange={e => setDraft(d => ({ ...d, whereColumn2: e.target.value }))} overrideClass='w-full' placeholder='e.g. lg_caller' />
          </ControlRow>
          <ControlRow label='whereValue 2'>
            <MyInput value={draft.whereValue2} onChange={e => setDraft(d => ({ ...d, whereValue2: e.target.value }))} overrideClass='w-full' placeholder='e.g. test-app' />
          </ControlRow>
          <ControlRow label='orderBy'>
            <MyInput value={draft.orderBy} onChange={e => setDraft(d => ({ ...d, orderBy: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='defaultClass_Label'>
            <MyTextarea
              value={draft.defaultClass_Label}
              onChange={e => setDraft(d => ({ ...d, defaultClass_Label: e.target.value }))}
              overrideClass='w-full h-16'
            />
          </ControlRow>
          <ControlRow label='defaultClass_Search'>
            <MyTextarea
              value={draft.defaultClass_Search}
              onChange={e => setDraft(d => ({ ...d, defaultClass_Search: e.target.value }))}
              overrideClass='w-full h-16'
            />
          </ControlRow>
          <ControlRow label='overrideClass_Label'>
            <MyTextarea
              value={draft.overrideClass_Label}
              onChange={e => setDraft(d => ({ ...d, overrideClass_Label: e.target.value }))}
              overrideClass='w-full h-16'
            />
          </ControlRow>
          <ControlRow label='overrideClass_Search'>
            <MyTextarea
              value={draft.overrideClass_Search}
              onChange={e => setDraft(d => ({ ...d, overrideClass_Search: e.target.value }))}
              overrideClass='w-full h-16'
            />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea value={draft.overrideClass} onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <div className='mt-3 flex items-center gap-2'>
            <MyButton type='submit'>Apply</MyButton>
            <MyButton type='button' onClick={() => setDemoRunId(id => id + 1)}>
              Simulate reload (keep current selection)
            </MyButton>
            <MyButton type='button' onClick={() => setSelectedOption('')}>
              Clear selection (set to &apos;&apos;)
            </MyButton>
          </div>
        </form>
      }
      preview={
        <MySelectTable
          overrideClass={applied.overrideClass || undefined}
          key={demoRunId}
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
          table={applied.table}
          optionLabel={applied.optionLabel}
          optionValue={applied.optionValue}
          label={applied.label}
          name={applied.name}
          includeBlank={applied.includeBlank}
          searchEnabled={applied.searchEnabled}
          overrideClass_Dropdown={applied.overrideClass_Dropdown}
          whereColumnValuePairs={whereColumnValuePairs}
          orderBy={applied.orderBy}
          defaultClass_Label={applied.defaultClass_Label}
          defaultClass_Search={applied.defaultClass_Search}
          overrideClass_Label={applied.overrideClass_Label}
          overrideClass_Search={applied.overrideClass_Search}
        />
      }
      returns={
        <>
          <ClassInfo constants={[{ name: 'MyDropdown_dftClass', value: MyDropdown_dftClass }]} overrideClass={`${applied.overrideClass} ${applied.overrideClass_Dropdown}`} />
          <ReturnRow label='selectedOption' value={selectedOptionText} />
          <ReturnRow label='type' value={selectedOptionType} />
          <ReturnRow
            label='reload demo'
            value='select a value above, then click "Simulate reload" — it should still be selected once the table re-fetches'
          />
          <ReturnRow
            label='no-match demo'
            value='untick includeBlank and Apply (or click "Clear selection") — selectedOption should show the first option, not "(none)"; with searchEnabled, type a filter that hides the selection — selectedOption should follow the first match'
          />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
    setSelectedOption('')
  }
}

//
//  Static option sets for MySelectMulti — 6 fruits and 20 fruits, so the demo panel's
//  max-height/scroll behavior can be exercised with both a short and a long list
//
const selectMultiFruitOptions6 = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig']
const selectMultiFruitOptions20 = [
  'Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape', 'Honeydew', 'Kiwi', 'Lemon',
  'Mango', 'Nectarine', 'Orange', 'Papaya', 'Quince', 'Raspberry', 'Strawberry', 'Tangerine',
  'Ugli Fruit', 'Watermelon',
]

//
//  Options whose stored value differs from the text shown
//
const selectMultiCountryOptions = [
  { value: 'US', label: 'United States' },
  { value: 'UK', label: 'United Kingdom' },
  { value: 'FR', label: 'France' },
]

type SelectMultiControlProps = {
  //
  //  Data / behavior
  //
  label: string
  optionSet: '6 fruits' | '20 fruits' | 'value and label'
  id: string
  selectAllLabel: string
  minSelected: string
  maxSelected: string
  untickFromAll: boolean
  //
  //  Style
  //
  overrideClass: string
  labelClass: string
  containerClass: string
  panelClass: string
  mergePanelWidthClass: string
  mergePanelMaxHeightClass: string
  mergeRowClass: string
  mergeSelectAllRowClass: string
  mergeCheckboxClass: string
  selectedDividerClass: string
}
const selectMultiDefaults: SelectMultiControlProps = {
  label: 'Fruits',
  optionSet: '6 fruits',
  id: '',
  selectAllLabel: 'All',
  minSelected: '',
  maxSelected: '',
  untickFromAll: false,
  overrideClass: '',
  labelClass: MySelectMulti_labelDftClass,
  containerClass: MySelectMulti_containerDftClass,
  panelClass: MySelectMulti_panelDftClass,
  mergePanelWidthClass: '',
  mergePanelMaxHeightClass: '',
  mergeRowClass: '',
  mergeSelectAllRowClass: '',
  mergeCheckboxClass: '',
  selectedDividerClass: MySelectMulti_selectedDividerClass,
}

//----------------------------------------------------------------------------------
//  MySelectMultiTab — interactive demo of MySelectMulti: props, live preview, and returns
//----------------------------------------------------------------------------------
function MySelectMultiTab() {
  const [draft, setDraft] = useState<SelectMultiControlProps>(selectMultiDefaults)
  const [applied, setApplied] = useState<SelectMultiControlProps>(selectMultiDefaults)
  const [selected, setSelected] = useState<string[]>([])

  const fruitOptions = applied.optionSet === '20 fruits' ? selectMultiFruitOptions20 : selectMultiFruitOptions6
  const appliedOptions = applied.optionSet === 'value and label' ? selectMultiCountryOptions : fruitOptions
  const computedPanelClass = myMergeClasses(
    myMergeClasses(applied.panelClass, applied.mergePanelWidthClass !== '' ? applied.mergePanelWidthClass : MySelectMulti_panelWidthDftClass),
    applied.mergePanelMaxHeightClass !== '' ? applied.mergePanelMaxHeightClass : MySelectMulti_panelMaxHeightDftClass
  )
  const computedRowClass = myMergeClasses(MySelectMulti_rowDftClass, applied.mergeRowClass)
  const computedSelectAllRowClass = myMergeClasses(MySelectMulti_selectAllRowDftClass, applied.mergeSelectAllRowClass)
  const computedCheckboxClass = myMergeClasses(MySelectMulti_checkboxDftClass, applied.mergeCheckboxClass)
  const minSelectedNum = applied.minSelected !== '' ? Number(applied.minSelected) : undefined
  const maxSelectedNum = applied.maxSelected !== '' ? Number(applied.maxSelected) : undefined
  const mergePanelWidthClassProp = applied.mergePanelWidthClass !== '' ? applied.mergePanelWidthClass : undefined
  const mergePanelMaxHeightClassProp = applied.mergePanelMaxHeightClass !== '' ? applied.mergePanelMaxHeightClass : undefined
  const selectedText = selected.length > 0 ? selected.join(', ') : '(none)'

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='label'>
            <MyInput value={draft.label} onChange={e => setDraft(d => ({ ...d, label: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='optionSet'>
            <MySelect
              options={['6 fruits', '20 fruits', 'value and label']}
              value={draft.optionSet}
              onChange={e => setDraft(d => ({ ...d, optionSet: e.target.value as '6 fruits' | '20 fruits' | 'value and label' }))}
            />
          </ControlRow>
          <ControlRow label='id'>
            <MyInput value={draft.id} onChange={e => setDraft(d => ({ ...d, id: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='selectAllLabel'>
            <MyInput value={draft.selectAllLabel} onChange={e => setDraft(d => ({ ...d, selectAllLabel: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='minSelected'>
            <MyInput type='number' value={draft.minSelected} onChange={e => setDraft(d => ({ ...d, minSelected: e.target.value }))} overrideClass='w-20' />
          </ControlRow>
          <ControlRow label='maxSelected'>
            <MyInput type='number' value={draft.maxSelected} onChange={e => setDraft(d => ({ ...d, maxSelected: e.target.value }))} overrideClass='w-20' />
          </ControlRow>
          <ControlRow label='untickFromAll'>
            <MyToggle inputName='demo-selectmulti-untickfromall' inputValue={draft.untickFromAll} onChange={e => setDraft(d => ({ ...d, untickFromAll: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea
              value={draft.overrideClass}
              onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))}
              overrideClass='w-full h-48'
            />
          </ControlRow>
          <ControlRow label='labelClass'>
            <MyTextarea value={draft.labelClass} onChange={e => setDraft(d => ({ ...d, labelClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='containerClass'>
            <MyTextarea value={draft.containerClass} onChange={e => setDraft(d => ({ ...d, containerClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='panelClass'>
            <MyTextarea value={draft.panelClass} onChange={e => setDraft(d => ({ ...d, panelClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='mergePanelWidthClass'>
            <MyInput value={draft.mergePanelWidthClass} onChange={e => setDraft(d => ({ ...d, mergePanelWidthClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='mergePanelMaxHeightClass'>
            <MyInput value={draft.mergePanelMaxHeightClass} onChange={e => setDraft(d => ({ ...d, mergePanelMaxHeightClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='mergeRowClass'>
            <MyInput value={draft.mergeRowClass} onChange={e => setDraft(d => ({ ...d, mergeRowClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='mergeSelectAllRowClass'>
            <MyInput value={draft.mergeSelectAllRowClass} onChange={e => setDraft(d => ({ ...d, mergeSelectAllRowClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='mergeCheckboxClass'>
            <MyInput value={draft.mergeCheckboxClass} onChange={e => setDraft(d => ({ ...d, mergeCheckboxClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='selectedDividerClass'>
            <MyTextarea value={draft.selectedDividerClass} onChange={e => setDraft(d => ({ ...d, selectedDividerClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <MySelectMulti
          selectedDividerClass={applied.selectedDividerClass || undefined}
          label={applied.label}
          options={appliedOptions}
          selected={selected}
          onChange={setSelected}
          id={applied.id || undefined}
          selectAllLabel={applied.selectAllLabel}
          minSelected={minSelectedNum}
          maxSelected={maxSelectedNum}
          untickFromAll={applied.untickFromAll}
          overrideClass={applied.overrideClass}
          labelClass={applied.labelClass || undefined}
          containerClass={applied.containerClass || undefined}
          panelClass={applied.panelClass || undefined}
          mergePanelWidthClass={mergePanelWidthClassProp}
          mergePanelMaxHeightClass={mergePanelMaxHeightClassProp}
          mergeRowClass={applied.mergeRowClass}
          mergeSelectAllRowClass={applied.mergeSelectAllRowClass}
          mergeCheckboxClass={applied.mergeCheckboxClass}
        />
      }
      returns={
        <>
          <ClassInfo constants={[{ name: 'MySelectMulti_dftClass', value: MySelectMulti_dftClass }]} overrideClass={applied.overrideClass} />
          <ReturnRow label='count' value={String(selected.length)} />
          <ReturnRow label='selected' value={selectedText} />
          <ReturnRow label='id (auto)' value={applied.id || '(generated, unique)'} />
          <ReturnRow label='labelClass' value={applied.labelClass} />
          <ReturnRow label='containerClass' value={applied.containerClass} />
          <ReturnRow label='panelClassName' value={computedPanelClass} />
          <ReturnRow label='rowClass' value={computedRowClass} />
          <ReturnRow label='selectAllRowClass' value={computedSelectAllRowClass} />
          <ReturnRow label='checkboxClass' value={computedCheckboxClass} />
          <ReturnRow label='isSelectionFiltering' value={String(isSelectionFiltering(selected, appliedOptions.length))} />
          <ReturnRow label='serializeSelection' value={JSON.stringify(serializeSelection(selected, appliedOptions.length))} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
    setSelected([])
  }
}

type SelectRowsControlProps = {
  label: string
  options: string
  id: string
  overrideClass: string
  labelClass: string
  containerClass: string
}
const selectRowsDefaults: SelectRowsControlProps = {
  label: 'Rows',
  options: '10,20,50,100',
  id: '',
  overrideClass: '',
  labelClass: MySelect_labelDftClass,
  containerClass: MySelect_containerDftClass,
}

//----------------------------------------------------------------------------------
//  MySelectRowsTab — interactive demo of MySelectRows: props, live preview, and returns
//----------------------------------------------------------------------------------
function MySelectRowsTab() {
  const [draft, setDraft] = useState<SelectRowsControlProps>(selectRowsDefaults)
  const [applied, setApplied] = useState<SelectRowsControlProps>(selectRowsDefaults)
  const [value, setValue] = useState(20)

  const parsedOptions = parseNumberList(applied.options)
  const narrowedOverrideClass = myMergeClasses(MySelectRows_widthClass, applied.overrideClass)
  const computedClass = myMergeClasses(MySelect_dftClass, narrowedOverrideClass)

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='label'>
            <MyInput value={draft.label} onChange={e => setDraft(d => ({ ...d, label: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='options (comma-sep)'>
            <MyInput value={draft.options} onChange={e => setDraft(d => ({ ...d, options: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='id'>
            <MyInput value={draft.id} onChange={e => setDraft(d => ({ ...d, id: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea value={draft.overrideClass} onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))} overrideClass='w-full h-48' />
          </ControlRow>
          <ControlRow label='labelClass'>
            <MyTextarea value={draft.labelClass} onChange={e => setDraft(d => ({ ...d, labelClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='containerClass'>
            <MyTextarea value={draft.containerClass} onChange={e => setDraft(d => ({ ...d, containerClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <MySelectRows
          label={applied.label}
          options={parsedOptions}
          value={value}
          onChange={setValue}
          id={applied.id || undefined}
          overrideClass={applied.overrideClass}
          labelClass={applied.labelClass || undefined}
          containerClass={applied.containerClass || undefined}
        />
      }
      returns={
        <>
          <ClassInfo
            constants={[
              { name: 'MySelect_dftClass', value: MySelect_dftClass },
              { name: 'MySelectRows_widthClass', value: MySelectRows_widthClass },
            ]}
            overrideClass={applied.overrideClass}
            computedMerged={computedClass}
          />
          <ReturnRow label='value' value={String(value)} />
          <ReturnRow label='options' value={parsedOptions.join(', ') || '(none)'} />
          <ReturnRow label='id (auto)' value={applied.id || '(generated, unique)'} />
          <ReturnRow label='labelClass' value={applied.labelClass} />
          <ReturnRow label='containerClass' value={applied.containerClass} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

type ToggleControlProps = { inputName: string; inputValue: boolean; disabled: boolean; overrideClass: string; labelClass: string }
const toggleDefaults: ToggleControlProps = {
  inputName: 'my-toggle',
  inputValue: false,
  disabled: false,
  overrideClass: '',
  labelClass: 'inline-flex items-center cursor-pointer',
}

//----------------------------------------------------------------------------------
//  MyToggleTab — interactive demo of MyToggle: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyToggleTab() {
  const [draft, setDraft] = useState<ToggleControlProps>(toggleDefaults)
  const [applied, setApplied] = useState<ToggleControlProps>(toggleDefaults)
  const [value, setValue] = useState(false)

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='inputName'>
            <MyInput value={draft.inputName} onChange={e => setDraft(d => ({ ...d, inputName: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='inputValue (start)'>
            <input type='checkbox' checked={draft.inputValue} onChange={e => setDraft(d => ({ ...d, inputValue: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea value={draft.overrideClass} onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))} overrideClass='w-full h-48' />
          </ControlRow>
          <ControlRow label='labelClass'>
            <MyInput value={draft.labelClass} onChange={e => setDraft(d => ({ ...d, labelClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='disabled'>
            <MyToggle inputName='demo-toggle-disabled' inputValue={draft.disabled} onChange={e => setDraft(d => ({ ...d, disabled: e.target.checked }))} />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <MyToggle
          inputName={applied.inputName}
          inputValue={value}
          disabled={applied.disabled}
          overrideClass={applied.overrideClass}
          labelClass={applied.labelClass || undefined}
          onChange={e => setValue(e.target.checked)}
        />
      }
      returns={
        <>
          <ClassInfo constants={[{ name: 'MyToggle_dftClass', value: MyToggle_dftClass }]} overrideClass={applied.overrideClass} />
          <ReturnRow label='value' value={String(value)} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
    setValue(draft.inputValue)
  }
}

type LoadingMessageControlProps = { message1: string; message2: string; containerClass: string; messageClass: string; hourGlassOverrideClass: string }
const loadingMessageDefaults: LoadingMessageControlProps = {
  message1: 'Please wait...',
  message2: '',
  containerClass: MyLoadingMessage_containerDftClass,
  messageClass: MyLoadingMessage_messageDftClass,
  hourGlassOverrideClass: '',
}

//----------------------------------------------------------------------------------
//  MyLoadingMessageTab — interactive demo of MyLoadingMessage: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyLoadingMessageTab() {
  const [draft, setDraft] = useState<LoadingMessageControlProps>(loadingMessageDefaults)
  const [applied, setApplied] = useState<LoadingMessageControlProps>(loadingMessageDefaults)

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='message1'>
            <MyInput value={draft.message1} onChange={e => setDraft(d => ({ ...d, message1: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='message2'>
            <MyInput value={draft.message2} onChange={e => setDraft(d => ({ ...d, message2: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='containerClass'>
            <MyInput value={draft.containerClass} onChange={e => setDraft(d => ({ ...d, containerClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='messageClass'>
            <MyTextarea value={draft.messageClass} onChange={e => setDraft(d => ({ ...d, messageClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='hourGlassOverrideClass'>
            <MyTextarea value={draft.hourGlassOverrideClass} onChange={e => setDraft(d => ({ ...d, hourGlassOverrideClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <MyLoadingMessage
          hourGlassOverrideClass={applied.hourGlassOverrideClass || undefined}
          message1={applied.message1}
          message2={applied.message2}
          containerClass={applied.containerClass}
          messageClass={applied.messageClass}
        />
      }
      returns={
        <>
          <ReturnRow label='message1' value={applied.message1} />
          <ReturnRow label='message2' value={applied.message2 || '(empty)'} />
          <ReturnRow label='containerClass' value={applied.containerClass} />
          <ReturnRow label='messageClass' value={applied.messageClass} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

type PopupControlProps = { overrideClass: string; overlayClass: string; closeButtonClass: string; closeIconClass: string; closeOnBackdropClick: boolean; contentClass: string }
const popupDefaults: PopupControlProps = {
  overrideClass: '',
  overlayClass: 'fixed inset-0 flex justify-center items-center z-50',
  closeButtonClass: 'absolute top-3 right-3 text-2xl font-bold text-gray-500 hover:text-gray-800',
  closeIconClass: MyPopup_closeIconDftClass,
  closeOnBackdropClick: false,
  contentClass: MyPopup_contentClass,
}

//----------------------------------------------------------------------------------
//  MyPopupTab — interactive demo of MyPopup: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyPopupTab() {
  const [draft, setDraft] = useState<PopupControlProps>(popupDefaults)
  const [applied, setApplied] = useState<PopupControlProps>(popupDefaults)
  const [isOpen, setIsOpen] = useState(false)

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='overrideClass (panel)'>
            <MyTextarea value={draft.overrideClass} onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))} overrideClass='w-full h-48' />
          </ControlRow>
          <ControlRow label='overlayClass'>
            <MyTextarea value={draft.overlayClass} onChange={e => setDraft(d => ({ ...d, overlayClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='closeButtonClass'>
            <MyTextarea value={draft.closeButtonClass} onChange={e => setDraft(d => ({ ...d, closeButtonClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='closeIconClass'>
            <MyTextarea value={draft.closeIconClass} onChange={e => setDraft(d => ({ ...d, closeIconClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='closeOnBackdropClick'>
            <input type='checkbox' checked={draft.closeOnBackdropClick} onChange={e => setDraft(d => ({ ...d, closeOnBackdropClick: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='contentClass'>
            <MyTextarea value={draft.contentClass} onChange={e => setDraft(d => ({ ...d, contentClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <div className='flex flex-col gap-2'>
          <MyButton onClick={() => setIsOpen(true)}>Open Popup</MyButton>
          <MyPopup
            contentClass={applied.contentClass || undefined}
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            overrideClass={applied.overrideClass}
            overlayClass={applied.overlayClass || undefined}
            closeButtonClass={applied.closeButtonClass || undefined}
            closeIconClass={applied.closeIconClass || undefined}
            closeOnBackdropClick={applied.closeOnBackdropClick}
          >
            <p className='text-sm text-gray-700'>Popup content goes here.</p>
          </MyPopup>
        </div>
      }
      returns={
        <>
          <ClassInfo constants={[{ name: 'MyPopup_dftClass', value: MyPopup_dftClass }]} overrideClass={applied.overrideClass} />
          <ReturnRow label='isOpen' value={String(isOpen)} />
          <ReturnRow label='closeOnBackdropClick' value={String(applied.closeOnBackdropClick)} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

type HourGlassControlProps = { overrideClass: string }
const hourGlassDefaults: HourGlassControlProps = { overrideClass: '' }

//----------------------------------------------------------------------------------
//  MyHourGlassTab — interactive demo of MyHourGlass: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyHourGlassTab() {
  const [draft, setDraft] = useState<HourGlassControlProps>(hourGlassDefaults)
  const [applied, setApplied] = useState<HourGlassControlProps>(hourGlassDefaults)

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='overrideClass'>
            <MyTextarea value={draft.overrideClass} onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))} overrideClass='w-full h-48' />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={<MyHourGlass overrideClass={applied.overrideClass} />}
      returns={<ClassInfo constants={[{ name: 'MyHourGlass_dftClass', value: MyHourGlass_dftClass }]} overrideClass={applied.overrideClass} />}
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

type HelpControlProps = {
  label: string
  title: string
  mode: 'text' | 'items'
  text: string
  itemsText: string
  showCloseButton: boolean
  closeOnOutsideClick: boolean
  buttonClass: string
  panelClass: string
  closeButtonClass: string
}
const helpDefaults: HelpControlProps = {
  label: '?',
  title: 'Help title',
  mode: 'text',
  showCloseButton: true,
  closeOnOutsideClick: true,
  text: 'This is the help text explaining the field.',
  itemsText: 'First item: Details about the first item.\nSecond item: Details about the second item.',
  buttonClass: 'text-xs text-blue-600 hover:text-blue-800 border border-blue-300 rounded px-1.5 py-0.5 leading-none',
  panelClass: 'absolute z-10 mt-1 p-3 bg-blue-50 border border-blue-200 rounded-md text-xs space-y-2 max-w-md shadow-md',
  closeButtonClass: MyHelp_closeButtonDftClass,
}

//----------------------------------------------------------------------------------
//  MyHelpTab — interactive demo of MyHelp: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyHelpTab() {
  const [draft, setDraft] = useState<HelpControlProps>(helpDefaults)
  const [applied, setApplied] = useState<HelpControlProps>(helpDefaults)

  const helpModeTextChecked = draft.mode === 'text'
  const helpModeItemsChecked = draft.mode === 'items'
  const helpText = applied.mode === 'text' ? applied.text : undefined
  const helpItems = applied.mode === 'items' ? parseHelpItems(applied.itemsText) : undefined
  const helpItemsText = applied.mode === 'items' ? JSON.stringify(parseHelpItems(applied.itemsText)) : '(unused)'

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='label'>
            <MyInput value={draft.label} onChange={e => setDraft(d => ({ ...d, label: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='title'>
            <MyInput value={draft.title} onChange={e => setDraft(d => ({ ...d, title: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='mode'>
            <label className='mr-3 text-xs'>
              <input type='radio' name='help-mode' checked={helpModeTextChecked} onChange={() => setDraft(d => ({ ...d, mode: 'text' }))} /> text
            </label>
            <label className='text-xs'>
              <input type='radio' name='help-mode' checked={helpModeItemsChecked} onChange={() => setDraft(d => ({ ...d, mode: 'items' }))} /> items
            </label>
          </ControlRow>
          <ControlRow label='text (mode=text)'>
            <MyTextarea value={draft.text} onChange={e => setDraft(d => ({ ...d, text: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='items (mode=items, "Heading: Body" per line)'>
            <MyTextarea value={draft.itemsText} onChange={e => setDraft(d => ({ ...d, itemsText: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='showCloseButton'>
            <input type='checkbox' checked={draft.showCloseButton} onChange={e => setDraft(d => ({ ...d, showCloseButton: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='closeOnOutsideClick'>
            <input type='checkbox' checked={draft.closeOnOutsideClick} onChange={e => setDraft(d => ({ ...d, closeOnOutsideClick: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='buttonClass'>
            <MyTextarea value={draft.buttonClass} onChange={e => setDraft(d => ({ ...d, buttonClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='panelClass'>
            <MyTextarea value={draft.panelClass} onChange={e => setDraft(d => ({ ...d, panelClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='closeButtonClass'>
            <MyTextarea value={draft.closeButtonClass} onChange={e => setDraft(d => ({ ...d, closeButtonClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <div className='relative'>
          <MyHelp
            label={applied.label}
            title={applied.title}
            text={helpText}
            items={helpItems}
            showCloseButton={applied.showCloseButton}
            closeOnOutsideClick={applied.closeOnOutsideClick}
            buttonClass={applied.buttonClass}
            panelClass={applied.panelClass}
            closeButtonClass={applied.closeButtonClass}
          />
          <span className='ml-2 text-xs text-gray-500'>click to toggle</span>
        </div>
      }
      returns={
        <>
          <ReturnRow label='label' value={applied.label} />
          <ReturnRow label='title' value={applied.title} />
          <ReturnRow label='mode' value={applied.mode} />
          <ReturnRow
            label='items'
            value={helpItemsText}
          />
          <ReturnRow label='showCloseButton' value={String(applied.showCloseButton)} />
          <ReturnRow label='closeOnOutsideClick' value={String(applied.closeOnOutsideClick)} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

type HelpFieldControlProps = { text: string; className: string; triggerClass: string; tooltipClass: string }
const helpFieldDefaults: HelpFieldControlProps = {
  text: 'Tooltip help text shown on hover.',
  className: '',
  triggerClass: 'rounded-full w-4 h-4 text-xs font-bold border border-gray-300 text-gray-400 hover:text-blue-600 hover:border-blue-400 flex items-center justify-center flex-shrink-0 cursor-default select-none',
  tooltipClass: 'absolute left-0 top-full mt-1 z-50 w-64 bg-blue-50 border border-blue-200 text-gray-700 text-xs rounded px-2 py-1.5 shadow-md pointer-events-none whitespace-normal',
}

//----------------------------------------------------------------------------------
//  MyHelpFieldTab — interactive demo of MyHelpField: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyHelpFieldTab() {
  const [draft, setDraft] = useState<HelpFieldControlProps>(helpFieldDefaults)
  const [applied, setApplied] = useState<HelpFieldControlProps>(helpFieldDefaults)

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='text'>
            <MyTextarea value={draft.text} onChange={e => setDraft(d => ({ ...d, text: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='className (wrapper)'>
            <MyTextarea value={draft.className} onChange={e => setDraft(d => ({ ...d, className: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='triggerClass'>
            <MyTextarea value={draft.triggerClass} onChange={e => setDraft(d => ({ ...d, triggerClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='tooltipClass'>
            <MyTextarea value={draft.tooltipClass} onChange={e => setDraft(d => ({ ...d, tooltipClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <div className='relative flex items-center gap-2'>
          <span className='text-xs text-gray-500'>Hover the ?</span>
          <MyHelpField text={applied.text} className={applied.className} triggerClass={applied.triggerClass} tooltipClass={applied.tooltipClass} />
        </div>
      }
      returns={
        <>
          <ReturnRow label='text' value={applied.text} />
          <ReturnRow label='className' value={applied.className || '(none)'} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

type HelpStepControlProps = {
  title: string
  input: string
  processing: string
  output: string
  consumers: string
  label: string
  showCloseButton: boolean
  closeOnOutsideClick: boolean
  buttonClass: string
  panelClass: string
  closeButtonClass: string
  labelColumnClass: string
  headerClass: string
  tableContainerClass: string
  labelCellClass: string
  valueCellClass: string
  rowBorderClass: string
}
const helpStepDefaults: HelpStepControlProps = {
  title: 'Process name',
  input: 'Input A,Input B',
  processing: 'Describe what happens here.',
  output: 'Output A,Output B',
  consumers: '',
  label: 'Help',
  showCloseButton: true,
  closeOnOutsideClick: true,
  buttonClass: 'text-xs text-blue-600 hover:text-blue-800 border border-blue-300 rounded px-1.5 py-0.5 leading-none',
  panelClass: 'absolute z-20 mt-1 p-4 bg-blue-50 border border-blue-200 rounded-md shadow-xl text-xs max-w-xl',
  closeButtonClass: MyHelpStep_closeButtonDftClass,
  labelColumnClass: MyHelpStep_labelColumnDftClass,
  headerClass: MyHelpStep_headerClass,
  tableContainerClass: MyHelpStep_tableContainerClass,
  labelCellClass: MyHelpStep_labelCellClass,
  valueCellClass: MyHelpStep_valueCellClass,
  rowBorderClass: MyHelpStep_rowBorderClass,
}

//----------------------------------------------------------------------------------
//  MyHelpStepTab — interactive demo of MyHelpStep: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyHelpStepTab() {
  const [draft, setDraft] = useState<HelpStepControlProps>(helpStepDefaults)
  const [applied, setApplied] = useState<HelpStepControlProps>(helpStepDefaults)

  const consumersParsed = parseList(applied.consumers)
  const consumersProp = consumersParsed.length > 0 ? consumersParsed : undefined
  const consumersText = consumersParsed.length > 0 ? consumersParsed.join(', ') : '(none)'

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='title'>
            <MyInput value={draft.title} onChange={e => setDraft(d => ({ ...d, title: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='input (comma-sep)'>
            <MyInput value={draft.input} onChange={e => setDraft(d => ({ ...d, input: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='processing'>
            <MyInput value={draft.processing} onChange={e => setDraft(d => ({ ...d, processing: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='output (comma-sep)'>
            <MyInput value={draft.output} onChange={e => setDraft(d => ({ ...d, output: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='consumers (comma-sep)'>
            <MyInput value={draft.consumers} onChange={e => setDraft(d => ({ ...d, consumers: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='label'>
            <MyInput value={draft.label} onChange={e => setDraft(d => ({ ...d, label: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='showCloseButton'>
            <input type='checkbox' checked={draft.showCloseButton} onChange={e => setDraft(d => ({ ...d, showCloseButton: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='closeOnOutsideClick'>
            <input type='checkbox' checked={draft.closeOnOutsideClick} onChange={e => setDraft(d => ({ ...d, closeOnOutsideClick: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='buttonClass'>
            <MyTextarea value={draft.buttonClass} onChange={e => setDraft(d => ({ ...d, buttonClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='panelClass'>
            <MyTextarea value={draft.panelClass} onChange={e => setDraft(d => ({ ...d, panelClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='closeButtonClass'>
            <MyTextarea value={draft.closeButtonClass} onChange={e => setDraft(d => ({ ...d, closeButtonClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='labelColumnClass'>
            <MyInput value={draft.labelColumnClass} onChange={e => setDraft(d => ({ ...d, labelColumnClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='headerClass'>
            <MyTextarea value={draft.headerClass} onChange={e => setDraft(d => ({ ...d, headerClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='tableContainerClass'>
            <MyTextarea value={draft.tableContainerClass} onChange={e => setDraft(d => ({ ...d, tableContainerClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='labelCellClass'>
            <MyTextarea value={draft.labelCellClass} onChange={e => setDraft(d => ({ ...d, labelCellClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='valueCellClass'>
            <MyTextarea value={draft.valueCellClass} onChange={e => setDraft(d => ({ ...d, valueCellClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='rowBorderClass'>
            <MyTextarea value={draft.rowBorderClass} onChange={e => setDraft(d => ({ ...d, rowBorderClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <div className='relative'>
          <MyHelpStep
            headerClass={applied.headerClass || undefined}
            tableContainerClass={applied.tableContainerClass || undefined}
            labelCellClass={applied.labelCellClass || undefined}
            valueCellClass={applied.valueCellClass || undefined}
            rowBorderClass={applied.rowBorderClass || undefined}
            title={applied.title}
            input={parseList(applied.input)}
            processing={applied.processing}
            output={parseList(applied.output)}
            consumers={consumersProp}
            label={applied.label}
            showCloseButton={applied.showCloseButton}
            closeOnOutsideClick={applied.closeOnOutsideClick}
            buttonClass={applied.buttonClass}
            panelClass={applied.panelClass}
            closeButtonClass={applied.closeButtonClass}
            labelColumnClass={applied.labelColumnClass}
          />
          <span className='ml-2 text-xs text-gray-500'>click to toggle</span>
        </div>
      }
      returns={
        <>
          <ReturnRow label='title' value={applied.title} />
          <ReturnRow label='input' value={parseList(applied.input).join(', ')} />
          <ReturnRow label='processing' value={applied.processing} />
          <ReturnRow label='output' value={parseList(applied.output).join(', ')} />
          <ReturnRow label='consumers' value={consumersText} />
          <ReturnRow label='showCloseButton' value={String(applied.showCloseButton)} />
          <ReturnRow label='closeOnOutsideClick' value={String(applied.closeOnOutsideClick)} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }

  //----------------------------------------------------------------------------------------------
  //  parseList — splits a comma-separated string into trimmed, non-empty items
  //
  //  Params:
  //    s — comma-separated text
  //
  //  Returns:
  //    the trimmed, non-blank items
  //----------------------------------------------------------------------------------------------
  function parseList(s: string): string[] {
    const result = s.split(',').map(x => x.trim()).filter(Boolean)
    return result
  }
}

type TabControlProps = {
  label: string
  variant: 'underline' | 'pill'
  underlineActiveClass: string
  underlineInactiveClass: string
  pillActiveClass: string
  pillInactiveClass: string
  overrideClass: string
  disabled: boolean
  restProps: string
}
const tabDefaults: TabControlProps = {
  label: 'Tab A',
  variant: 'underline',
  underlineActiveClass: MyTab_underlineActiveClass,
  underlineInactiveClass: MyTab_underlineInactiveClass,
  pillActiveClass: MyTab_pillActiveClass,
  pillInactiveClass: MyTab_pillInactiveClass,
  overrideClass: '',
  disabled: false,
  restProps: '',
}

//----------------------------------------------------------------------------------
//  MyTabTab — interactive demo of MyTab: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyTabTab() {
  const [draft, setDraft] = useState<TabControlProps>(tabDefaults)
  const [applied, setApplied] = useState<TabControlProps>(tabDefaults)
  const [active, setActive] = useState(false)

  const dftClass = applied.variant === 'pill'
    ? (active ? applied.pillActiveClass : applied.pillInactiveClass)
    : (active ? applied.underlineActiveClass : applied.underlineInactiveClass)
  const computedClass = myMergeClasses(dftClass, applied.overrideClass)

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='label'>
            <MyInput value={draft.label} onChange={e => setDraft(d => ({ ...d, label: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='variant'>
            <MySelect
              options={['underline', 'pill']}
              value={draft.variant}
              onChange={e => setDraft(d => ({ ...d, variant: e.target.value as 'underline' | 'pill' }))}
            />
          </ControlRow>
          <ControlRow label='underlineActiveClass'>
            <MyTextarea value={draft.underlineActiveClass} onChange={e => setDraft(d => ({ ...d, underlineActiveClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='underlineInactiveClass'>
            <MyTextarea value={draft.underlineInactiveClass} onChange={e => setDraft(d => ({ ...d, underlineInactiveClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='pillActiveClass'>
            <MyTextarea value={draft.pillActiveClass} onChange={e => setDraft(d => ({ ...d, pillActiveClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='pillInactiveClass'>
            <MyTextarea value={draft.pillInactiveClass} onChange={e => setDraft(d => ({ ...d, pillInactiveClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea
              value={draft.overrideClass}
              onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))}
              overrideClass='w-full h-48'
            />
          </ControlRow>
          <ControlRow label='disabled'>
            <MyToggle inputName='demo-tab-disabled' inputValue={draft.disabled} onChange={e => setDraft(d => ({ ...d, disabled: e.target.checked }))} />
          </ControlRow>
          <ControlRow label='rest props'>
            <MyTextarea
              value={draft.restProps}
              onChange={e => setDraft(d => ({ ...d, restProps: e.target.value }))}
              overrideClass='w-full h-16'
            />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <div className='flex items-center gap-2'>
          <MyTab
            variant={applied.variant}
            active={active}
            disabled={applied.disabled}
            underlineActiveClass={applied.underlineActiveClass}
            underlineInactiveClass={applied.underlineInactiveClass}
            pillActiveClass={applied.pillActiveClass}
            pillInactiveClass={applied.pillInactiveClass}
            overrideClass={applied.overrideClass}
            {...parseRestProps(applied.restProps)}
            onClick={() => setActive(a => !a)}
          >
            {applied.label}
          </MyTab>
          <span className='text-xs text-gray-500'>click to toggle active</span>
        </div>
      }
      returns={
        <>
          <ReturnRow label='active' value={String(active)} />
          <ReturnRow label='variant' value={applied.variant} />
          <ReturnRow label='className' value={computedClass} />
          {Object.entries(parseRestProps(applied.restProps)).map(([k, v]) => (
            <ReturnRow key={k} label={k} value={v} />
          ))}
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

type PaginationFooterControlProps = {
  totalPages: string
  rowsOptions: string
  totalRows: string
  overrideClass: string
  paginationOverrideClass: string
  selectRowsOverrideClass: string
  totalRowsClass: string
  paginationContainerClass: string
}
const paginationFooterDefaults: PaginationFooterControlProps = {
  totalPages: '10',
  rowsOptions: '10,20,50,100',
  totalRows: '',
  overrideClass: '',
  paginationOverrideClass: '',
  selectRowsOverrideClass: '',
  totalRowsClass: MyPaginationFooter_totalRowsClass,
  paginationContainerClass: MyPaginationFooter_paginationContainerClass,
}

//----------------------------------------------------------------------------------
//  MyPaginationFooterTab — interactive demo of MyPaginationFooter: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyPaginationFooterTab() {
  const [draft, setDraft] = useState<PaginationFooterControlProps>(paginationFooterDefaults)
  const [applied, setApplied] = useState<PaginationFooterControlProps>(paginationFooterDefaults)
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(20)

  const parsedRowsOptions = parseNumberList(applied.rowsOptions)
  const displayRows = applied.totalRows !== '' ? Number(applied.totalRows) : (applied.totalPages !== '' ? Number(applied.totalPages) : 1) * rowsPerPage
  const totalPagesNum = applied.totalPages !== '' ? Number(applied.totalPages) : 1
  const totalRowsNum = applied.totalRows !== '' ? Number(applied.totalRows) : undefined

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='totalPages'>
            <MyInput
              type='number'
              value={draft.totalPages}
              onChange={e => setDraft(d => ({ ...d, totalPages: e.target.value }))}
              overrideClass='w-20'
            />
          </ControlRow>
          <ControlRow label='rowsOptions (comma-sep)'>
            <MyInput value={draft.rowsOptions} onChange={e => setDraft(d => ({ ...d, rowsOptions: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='totalRows'>
            <MyInput type='number' value={draft.totalRows} onChange={e => setDraft(d => ({ ...d, totalRows: e.target.value }))} overrideClass='w-20' />
          </ControlRow>
          <ControlRow label='overrideClass'>
            <MyTextarea
              value={draft.overrideClass}
              onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))}
              overrideClass='w-full h-48'
            />
          </ControlRow>
          <ControlRow label='paginationOverrideClass'>
            <MyTextarea value={draft.paginationOverrideClass} onChange={e => setDraft(d => ({ ...d, paginationOverrideClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='selectRowsOverrideClass'>
            <MyTextarea value={draft.selectRowsOverrideClass} onChange={e => setDraft(d => ({ ...d, selectRowsOverrideClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='totalRowsClass'>
            <MyTextarea value={draft.totalRowsClass} onChange={e => setDraft(d => ({ ...d, totalRowsClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='paginationContainerClass'>
            <MyTextarea value={draft.paginationContainerClass} onChange={e => setDraft(d => ({ ...d, paginationContainerClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <MyPaginationFooter
          paginationContainerClass={applied.paginationContainerClass || undefined}
          totalPages={totalPagesNum}
          statecurrentPage={currentPage}
          setStateCurrentPage={setCurrentPage}
          rowsPerPage={rowsPerPage}
          setRowsPerPage={setRowsPerPage}
          rowsOptions={parsedRowsOptions}
          totalRows={totalRowsNum}
          overrideClass={applied.overrideClass}
          paginationOverrideClass={applied.paginationOverrideClass}
          selectRowsOverrideClass={applied.selectRowsOverrideClass}
          totalRowsClass={applied.totalRowsClass || undefined}
        />
      }
      returns={
        <>
          <ClassInfo constants={[{ name: 'MyPaginationFooter_dftClass', value: MyPaginationFooter_dftClass }]} overrideClass={applied.overrideClass} />
          <ReturnRow label='currentPage' value={String(currentPage)} />
          <ReturnRow label='rowsPerPage' value={String(rowsPerPage)} />
          <ReturnRow label='displayRows' value={String(displayRows)} />
          <ReturnRow label='totalRowsClass' value={applied.totalRowsClass} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
    setCurrentPage(1)
  }
}

//
//  MyColumnPicker demo data — the 40-column set is there to check that a long popup scrolls
//
type DemoColumn = { key: string; label: string }
type DemoRow = Record<string, string>
const columnPickerStorageKey = `${SessionStorageKeyPrefixShared}columns_demo`
const columnPickerColumns4: DemoColumn[] = [
  { key: 'fruit', label: 'Fruit' },
  { key: 'colour', label: 'Colour' },
  { key: 'season', label: 'Season' },
  { key: 'taste', label: 'Taste' },
]
const columnPickerColumns40: DemoColumn[] = [
  ...columnPickerColumns4,
  ...Array.from({ length: 36 }, (_, i) => ({ key: `extra${i + 5}`, label: `Extra ${i + 5}` })),
]
const columnPickerRows: DemoRow[] = [
  { fruit: 'Apple', colour: 'Red', season: 'Autumn', taste: 'Sweet' },
  { fruit: 'Banana', colour: 'Yellow', season: 'All year', taste: 'Sweet' },
  { fruit: 'Lemon', colour: 'Yellow', season: 'Winter', taste: 'Sour' },
  { fruit: 'Cherry', colour: 'Red', season: 'Summer', taste: 'Sweet' },
]

type ColumnPickerControlProps = {
  columnSet: '4 columns' | '40 columns'
  overrideClass: string
  mergePopupClass: string
  mergeShowAllClass: string
  rowClass: string
  labelClass: string
  filterOnClass: string
  highlightClass: string
}
const columnPickerDefaults: ColumnPickerControlProps = {
  columnSet: '4 columns',
  overrideClass: '',
  mergePopupClass: '',
  mergeShowAllClass: '',
  rowClass: MyColumnPicker_rowDftClass,
  labelClass: MyColumnPicker_labelDftClass,
  filterOnClass: MyColumnPicker_filterOnDftClass,
  highlightClass: MyColumnPicker_highlightDftClass,
}

//----------------------------------------------------------------------------------
//  MyColumnPickerTab — interactive demo of MyColumnPicker and useHiddenColumns: props,
//  live preview with a filtered table, and returns
//----------------------------------------------------------------------------------
function MyColumnPickerTab() {
  const [draft, setDraft] = useState<ColumnPickerControlProps>(columnPickerDefaults)
  const [applied, setApplied] = useState<ColumnPickerControlProps>(columnPickerDefaults)
  const [filters, setFilters] = useState<DemoRow>({})
  const { hiddenKeys, setHiddenKeys, loaded } = useHiddenColumns(columnPickerStorageKey)

  const columns = applied.columnSet === '40 columns' ? columnPickerColumns40 : columnPickerColumns4
  const pickerColumns = columns.map(column => ({ ...column, isFiltering: Boolean(filters[column.key]) }))
  const visibleColumns = columns.filter(column => !hiddenKeys.includes(column.key))
  const hiddenKeysText = hiddenKeys.length > 0 ? hiddenKeys.join(', ') : '(none)'
  const computedPopupClass = myMergeClasses(MyPopup_dftClass, myMergeClasses(MyColumnPicker_popupDftClass, applied.mergePopupClass))

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='columnSet (demo only)'>
            <MySelect
              options={['4 columns', '40 columns']}
              value={draft.columnSet}
              onChange={e => setDraft(d => ({ ...d, columnSet: e.target.value as '4 columns' | '40 columns' }))}
            />
          </ControlRow>
          <ControlRow label='overrideClass (button)'>
            <MyInput value={draft.overrideClass} onChange={e => setDraft(d => ({ ...d, overrideClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='mergePopupClass'>
            <MyInput value={draft.mergePopupClass} onChange={e => setDraft(d => ({ ...d, mergePopupClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='mergeShowAllClass'>
            <MyInput value={draft.mergeShowAllClass} onChange={e => setDraft(d => ({ ...d, mergeShowAllClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='rowClass'>
            <MyTextarea value={draft.rowClass} onChange={e => setDraft(d => ({ ...d, rowClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='labelClass'>
            <MyTextarea value={draft.labelClass} onChange={e => setDraft(d => ({ ...d, labelClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='filterOnClass'>
            <MyTextarea value={draft.filterOnClass} onChange={e => setDraft(d => ({ ...d, filterOnClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='highlightClass'>
            <MyInput value={draft.highlightClass} onChange={e => setDraft(d => ({ ...d, highlightClass: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        loaded && (
          <div className='flex flex-col items-start gap-2'>
            <MyColumnPicker
              columns={pickerColumns}
              hiddenKeys={hiddenKeys}
              onChange={setHiddenKeys}
              overrideClass={applied.overrideClass}
              mergePopupClass={applied.mergePopupClass}
              mergeShowAllClass={applied.mergeShowAllClass}
              rowClass={applied.rowClass || undefined}
              labelClass={applied.labelClass || undefined}
              filterOnClass={applied.filterOnClass || undefined}
              highlightClass={applied.highlightClass || undefined}
            />
            <ColumnPickerDemoTable columns={visibleColumns} filters={filters} onFilterChange={handleFilterChange} />
          </div>
        )
      }
      returns={
        <>
          <ClassInfo constants={[{ name: 'MyColumnPicker_dftClass', value: MyColumnPicker_dftClass }]} overrideClass={applied.overrideClass} />
          <ReturnRow label='popupClass' value={computedPopupClass} />
          <ReturnRow label='storageKey' value={columnPickerStorageKey} />
          <ReturnRow label='loaded' value={String(loaded)} />
          <ReturnRow label='hiddenKeys' value={hiddenKeysText} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleFilterChange — sets one column's filter text
  //
  //  Params:
  //    key   — the column being filtered
  //    value — its new filter text
  //----------------------------------------------------------------------------------------------
  function handleFilterChange(key: string, value: string): void {
    setFilters(f => ({ ...f, [key]: value }))
  }

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

type ColumnPickerDemoTableProps = {
  columns: DemoColumn[]
  filters: DemoRow
  onFilterChange: (key: string, value: string) => void
}

//----------------------------------------------------------------------------------
//  ColumnPickerDemoTable — small table drawn from a column list, with a filter above each
//  heading; every filter applies, including those of columns not in the list
//
//  Params:
//    columns        — the visible columns, used for the filters, headings and cells
//    filters        — filter text per column key, hidden columns included
//    onFilterChange — called with a column key and its new filter text
//----------------------------------------------------------------------------------
function ColumnPickerDemoTable({ columns, filters, onFilterChange }: ColumnPickerDemoTableProps) {
  const filteredRows = columnPickerRows.filter(row =>
    Object.entries(filters).every(([key, value]) => (row[key] ?? '').toLowerCase().includes(value.toLowerCase()))
  )

  return (
    <div className='w-full overflow-x-auto'>
      <table className='text-xs text-left'>
        <thead>
          <tr>
            {columns.map(column => (
              <th key={column.key} className='p-1'>
                <MyInput
                  aria-label={`Filter ${column.label}`}
                  value={filters[column.key] ?? ''}
                  onChange={e => onFilterChange(column.key, e.target.value)}
                  overrideClass={filters[column.key] ? `w-20 ${MyColumnPicker_highlightDftClass}` : 'w-20'}
                />
              </th>
            ))}
          </tr>
          <tr>
            {columns.map(column => (
              <th key={column.key} className='p-1 whitespace-nowrap'>{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredRows.map(row => (
            <tr key={row.fruit} className='border-t border-gray-200'>
              {columns.map(column => (
                <td key={column.key} className='p-1'>{row[column.key] ?? '-'}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

type BackHomeNavControlProps = { backPath: string; backLabel: string; homePath: string; containerClass: string; linkClass: string }
const backHomeNavDefaults: BackHomeNavControlProps = {
  backPath: '/owner?tab=Components',
  backLabel: 'Back',
  homePath: '/owner',
  containerClass: MyBackHomeNav_containerDftClass,
  linkClass: MyBackHomeNav_linkDftClass,
}

//----------------------------------------------------------------------------------
//  MyBackHomeNavTab — interactive demo of MyBackHomeNav: props, live preview, and returns
//----------------------------------------------------------------------------------
function MyBackHomeNavTab() {
  const [draft, setDraft] = useState<BackHomeNavControlProps>(backHomeNavDefaults)
  const [applied, setApplied] = useState<BackHomeNavControlProps>(backHomeNavDefaults)

  const backLinkShown = String(Boolean(applied.backPath) && applied.backPath !== applied.homePath)

  return (
    <ThreeSection
      controls={
        <form onSubmit={handleApply} className='flex flex-col gap-2'>
          <ControlRow label='backPath'>
            <MyInput value={draft.backPath} onChange={e => setDraft(d => ({ ...d, backPath: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='backLabel'>
            <MyInput value={draft.backLabel} onChange={e => setDraft(d => ({ ...d, backLabel: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='homePath'>
            <MyInput value={draft.homePath} onChange={e => setDraft(d => ({ ...d, homePath: e.target.value }))} overrideClass='w-full' />
          </ControlRow>
          <ControlRow label='containerClass'>
            <MyTextarea value={draft.containerClass} onChange={e => setDraft(d => ({ ...d, containerClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <ControlRow label='linkClass'>
            <MyTextarea value={draft.linkClass} onChange={e => setDraft(d => ({ ...d, linkClass: e.target.value }))} overrideClass='w-full h-16' />
          </ControlRow>
          <div className='mt-3'>
            <MyButton type='submit'>Apply</MyButton>
          </div>
        </form>
      }
      preview={
        <MyBackHomeNav
          backPath={applied.backPath || null}
          backLabel={applied.backLabel}
          homePath={applied.homePath}
          containerClass={applied.containerClass}
          linkClass={applied.linkClass}
        />
      }
      returns={
        <>
          <ReturnRow label='backPath' value={applied.backPath || '(none)'} />
          <ReturnRow label='backLabel' value={applied.backLabel || '(default: Back)'} />
          <ReturnRow label='homePath' value={applied.homePath} />
          <ReturnRow
            label='backLinkShown'
            value={backLinkShown}
          />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleApply — commits the draft props to applied on form submit
  //
  //  Params:
  //    e — the form's submit event; only used to call preventDefault
  //----------------------------------------------------------------------------------------------
  function handleApply(e: React.FormEvent) {
    e.preventDefault()
    setApplied({ ...draft })
  }
}

//
//  useLazyFetch demo — a pretend fetch, so no database or network is needed
//
const lazyFetchDemoDelayMs = 1000

//----------------------------------------------------------------------------------
//  UseLazyFetchTab — demo of useLazyFetch: changing topic re-fetches, load() fetches on demand
//----------------------------------------------------------------------------------
function UseLazyFetchTab() {
  const [topic, setTopic] = useState('Apples')
  const [autoFetch, setAutoFetch] = useState(true)
  const [shouldFail, setShouldFail] = useState(false)
  const { data, loaded, loading, error, load } = useLazyFetch(fetchDemo, [topic], { autoFetch })
  const errorText = error ? (error as Error).message : '(none)'

  return (
    <ThreeSection
      controls={
        <div className='flex flex-col gap-2'>
          <ControlRow label='deps (topic)'>
            <MySelect options={['Apples', 'Bananas', 'Cherries']} value={topic} onChange={e => setTopic(e.target.value)} overrideClass='w-40' />
          </ControlRow>
          <ControlRow label='options.autoFetch'>
            <MyToggle inputName='demo-lazyfetch-autofetch' inputValue={autoFetch} onChange={e => setAutoFetch(e.target.checked)} />
          </ControlRow>
          <ControlRow label='make the fetch fail'>
            <MyToggle inputName='demo-lazyfetch-fail' inputValue={shouldFail} onChange={e => setShouldFail(e.target.checked)} />
          </ControlRow>
        </div>
      }
      preview={
        <div className='flex flex-col gap-2 items-start'>
          <MyButton onClick={load}>load()</MyButton>
          <p className='text-xs text-gray-700'>{data ?? 'No data'}</p>
        </div>
      }
      returns={
        <>
          <ReturnRow label='data' value={data ?? 'null'} />
          <ReturnRow label='loaded' value={String(loaded)} />
          <ReturnRow label='loading' value={String(loading)} />
          <ReturnRow label='error' value={errorText} />
        </>
      }
    />
  )

  //----------------------------------------------------------------------------------------------
  //  fetchDemo — waits, then returns a line of text naming the topic, or fails when asked to
  //
  //  Returns:
  //    the text shown as `data`
  //----------------------------------------------------------------------------------------------
  async function fetchDemo(): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, lazyFetchDemoDelayMs))
    if (shouldFail) throw new Error(`Demo failure fetching ${topic}`)
    const result = `${topic} fetched at ${new Date().toLocaleTimeString()}`
    return result
  }
}

const tabQueryDemoParam = 'demotab'
const tabQueryDemoTabs = ['First', 'Second', 'Third']

//----------------------------------------------------------------------------------
//  UseTabQueryStateTab — wraps the demo in the NuqsAdapter the hook needs (a consuming project
//  puts it once in its root layout)
//----------------------------------------------------------------------------------
function UseTabQueryStateTab() {
  return (
    <NuqsAdapter>
      <TabQueryStateDemo />
    </NuqsAdapter>
  )
}

//----------------------------------------------------------------------------------
//  TabQueryStateDemo — demo of useTabQueryState: the active tab is kept in the page address
//----------------------------------------------------------------------------------
function TabQueryStateDemo() {
  const [activeTab, setActiveTab] = useTabQueryState(tabQueryDemoParam, tabQueryDemoTabs[0])

  return (
    <ThreeSection
      controls={
        <>
          <ReturnRow label='paramName' value={tabQueryDemoParam} />
          <ReturnRow label='defaultValue' value={tabQueryDemoTabs[0]} />
        </>
      }
      preview={
        <div className='flex gap-2'>
          {tabQueryDemoTabs.map(tab => (
            <MyTab key={tab} active={activeTab === tab} onClick={() => setActiveTab(tab)}>
              {tab}
            </MyTab>
          ))}
        </div>
      }
      returns={
        <>
          <ReturnRow label='value' value={activeTab} />
          <ReturnRow label='page address' value='?demotab=… is added for Second and Third, and removed for First' />
        </>
      }
    />
  )
}
