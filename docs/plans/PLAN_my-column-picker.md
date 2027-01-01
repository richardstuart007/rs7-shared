# PLAN_my-column-picker — rs7-shared

## Title
MyColumnPicker + useHiddenColumns — let the user choose which columns a table shows

Agreed (2027-01-01):
- Names are fixed: component `MyColumnPicker`, hook `useHiddenColumns`. rs7-shared-native uses the
  same names and behaviour.
- The choice is saved in localStorage (per browser), not a database table.
- Highlight colour is a new constant, `MyColumnPicker_highlightDftClass = 'bg-[#BFDBFE]'`, matching
  the native app exactly.
- Button text:
  - nothing hidden: `Columns`
  - columns hidden, none of them with a filter on: `Columns · 3 hidden`
  - hidden columns with a filter on: `Columns · 1 hidden filter on`, `Columns · 2 hidden filters on`.
    The number counts hidden columns whose filter is on; this text replaces the plain hidden count.
- The hook returns `{ hiddenKeys, setHiddenKeys, loaded }`.
- No existing component changes; `MySelectMulti` stays as it is.

## Plan
- [x] 1. `src/constants.ts` — add a MyColumnPicker section: `MyColumnPicker_highlightDftClass` and
      the other `MyColumnPicker_*DftClass` defaults (popup, row, label, "filter on" text,
      "Show all" button)
- [x] 2. `src/components/useHiddenColumns.ts` (new) — `useHiddenColumns(storageKey)`, following
      MyBox's localStorage pattern (read in a useEffect, try/catch):
      - saves the hidden keys as a JSON list of strings, under the exact key given (no prefix added)
      - first render always has nothing hidden and `loaded` false, so there is no hydration error
      - missing, unreadable or invalid data: every column shows, `loaded` still becomes true
      - if saving fails, the choice still works until the page reloads
      - if `storageKey` changes, `loaded` is false until the new key has been read
- [x] 3. `src/components/MyColumnPicker.tsx` (new) — props `columns: { key, label, isFiltering? }[]`,
      `hiddenKeys`, `onChange(hiddenKeys)` and style overrides (button, popup, row, label,
      highlight, "Show all" button); holds only its own open/closed state:
      - built from MyButton, MyPopup (`closeOnBackdropClick` on) and one MyToggle per column, in the
        order given; clicking the label also flips the switch; ids unique per picker (`useId`)
      - each click calls onChange straight away; every column can be hidden
      - "Show all" calls onChange with an empty list
      - a column with its filter on has the highlight row and the words "filter on"
      - button text as agreed above
      - saved keys matching no current column don't count towards the button text; they are kept
        when a column is clicked and cleared by "Show all"
      - its own buttons are `type='button'`, so they can't submit a surrounding form
- [x] 4. `package.json` exports — add `./MyColumnPicker` and `./useHiddenColumns` (no dependency
      changes)
- [x] 5. `src/UI/OwnerComponentTest.tsx` — add a MyColumnPicker demo tab: controls for the style
      overrides, a small table drawn from a column list with a filter, and the choice remembered by
      `useHiddenColumns` under a `SessionStorageKeyPrefixShared` key
- [x] 6. `CONSUMING_PROJECTS.md` — add both to the import table and MyColumnPicker to the component
      table, plus a short section with:
      - an example of an app connecting them to its own table: one visible-column list used for the
        headings, filter row, body cells and colSpan
      - the table must be drawn from a column list first
      - the app passes the full key (`SessionStorageKeyPrefix` + project code + table name, e.g.
        `rs7_br_columns_players`), one key per table even when two tables share a component
      - use `loaded` to avoid showing columns that then disappear
      - hiding is display only: hidden columns stay in the SQL, and their filters stay on
      - use `MyColumnPicker_highlightDftClass` behind a set filter in the table, so both match
      - when to use this rather than MySelectMulti with `untickFromAll`
- [x] 7. Run `npx tsc --noEmit`

Afterwards, outside this plan: each app needs a `#reinstall`, then its own plan to connect the
picker to its tables.

## Changes
### src/constants.ts
- New MyColumnPicker section: default classes for the button, popup, "Show all" button, row, label
  and "filter on" text, plus `MyColumnPicker_highlightDftClass`.
### src/components/useHiddenColumns.ts
- New hook: saves one table's hidden column keys in localStorage and returns
  `{ hiddenKeys, setHiddenKeys, loaded }`. Missing or invalid data shows every column.
### src/components/MyColumnPicker.tsx
- New component: "Columns" button and popup with one MyToggle per column and a "Show all" button.
  The button text shows the hidden count, or the count of hidden columns with a filter on.
### package.json
- Added the `./MyColumnPicker` and `./useHiddenColumns` exports; dependencies unchanged.
### src/UI/OwnerComponentTest.tsx
- New MyColumnPicker demo tab with a filtered table (`ColumnPickerDemoTable`), the choice remembered
  under `rs7_shr_columns_demo`, and a 40-column set to check scrolling.
### CONSUMING_PROJECTS.md
- Both added to the import table and MyColumnPicker to the component table, plus a usage section with
  an example. It also says to keep the picker outside any form: MyPopup's close button would submit it.

## Testing
On /owner > Components > MyColumnPicker:
- [ ] At first every column shows and the button says "Columns"
- [ ] Open the popup and hide Colour: the table changes straight away and the button says "Columns · 1 hidden"
- [ ] Click a column's name instead of its switch: it also hides or shows the column
- [ ] Click outside the popup: it closes
- [ ] Reload the page, then close and reopen the browser: the hidden column is still hidden
- [ ] Type "red" in the Colour filter, then hide Colour: only Apple and Cherry stay listed, the popup
      row is pale blue with "filter on", and the button says "Columns · 1 hidden filter on"
- [ ] Set a filter on Taste and hide it too: the button says "Columns · 2 hidden filters on"
- [ ] Hide every column: the button is still there, and "Show all" brings them all back
- [ ] Choose "40 columns" and press Apply: the popup scrolls. Hide Extra 40, go back to "4 columns"
      and press Apply: Extra 40 is not counted in the button text
- [ ] In the browser's dev tools, set the localStorage key rs7_shr_columns_demo to "abc" and reload:
      every column shows and nothing breaks
- [ ] The browser console shows no hydration error
